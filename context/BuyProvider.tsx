"use client";
import { SWIFT_AI_INFO, USDT_CONTRACT } from "@/constants/base";
import { useSwiftPrice } from "@/hooks/use-swift-price";
import { useIsMobile } from "@/hooks/useIsMobile";
import {
   connectMetaMaskWallet,
   getConnectedAccount,
   getDeepLinkUrl,
   getEtherscanLink,
   getMetaMaskProvider,
   getNumberOfCoins,
   isMobile,
} from "@/lib/utils";
import { ethers } from "ethers";
import React, { useRef, useState } from "react";
import { createContext, useContextSelector } from "use-context-selector";

type ConnectingError = "META_MASK_NOT_DOWNLOADED" | "WALLET_NOT_CONNECTED" | "UNKNOWN_ERROR" | null;
type Loading = { connecting: boolean; buying: boolean };
type Error = { buying: string | null; connecting: ConnectingError };
type Step = "checking" | "processing" | "success" | null;
type EtherscanLink = string | null;

declare global {
   interface Window {
      ethereum?: any;
   }
}

type BuyContextType = {
   amount: string;
   handleChangeAmount: (e: React.ChangeEvent<HTMLInputElement>) => void;
   error: Error;
   setError: (error: Error) => void;
   loading: Loading;
   setLoading: (loading: Loading) => void;
   usdtBalance: string | null;
   step: Step;
   etherscanLink: EtherscanLink;
   handleBuy: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
   handleConnectToMetaMask: () => Promise<void>;
   checkMetaMaskConnection: () => Promise<void>;
   connectedAccount: string | null;
   metamaskProviderRef: React.RefObject<any>;
} | null;

const BuyContext = createContext<BuyContextType>(null);

const BuyProvider = ({ children }: { children: React.ReactNode }) => {
   const metamaskProviderRef = useRef<any | null>(null);
   const [connectedAccount, setConnectedAccount] = useState<string | null>(null);

   const PRICE = useSwiftPrice();

   const [amount, setAmount] = useState<string>(PRICE.toString());
   const [error, setError] = useState<Error>({ buying: null, connecting: null });
   const [loading, setLoading] = useState<Loading>({ connecting: true, buying: false });
   const [usdtBalance, setUsdtBalance] = useState<string | null>(null);
   const [step, setStep] = useState<Step>(null);
   const [etherscanLink, setEtherscanLink] = useState<string | null>(null);

   const openMetaMaskOrRedirect = () => {
      window.location.href = getDeepLinkUrl(amount);
   };

   const handleChangeAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (error) setError((pre) => ({ ...pre, buying: null }));
      if (step !== null) setStep(null);
      setEtherscanLink(null);
      setUsdtBalance(null);
      const value = e.target.value;
      setAmount(value);

      if (value && parseFloat(value) < PRICE) {
         setError((pre) => ({ ...pre, buying: `Minimum amount is $${PRICE}` }));
      }
   };

   async function handleConnectToMetaMask() {
      try {
         await connectMetaMaskWallet(metamaskProviderRef.current);
         setError((pre) => ({ ...pre, connecting: null }));
      } catch (error: any) {
         console.log("ERROR:", JSON.parse(JSON.stringify(error)));
         setError((pre) => ({ ...pre, connecting: error.message }));
      }
   }

   async function handleBuy(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault();

      if (isMobile()) {
         openMetaMaskOrRedirect();
         return;
      }

      if (loading.buying) return; // prevent multiple clicks
      setLoading((pre) => ({ ...pre, buying: true }));
      setError((pre) => ({ ...pre, buying: null }));
      setStep("checking");

      try {
         // 1. check if MetaMask is connected
         const injectedMetaMask = metamaskProviderRef.current;
         if (!injectedMetaMask) {
            throw new Error("MetaMask not found. Please install it.");
         }

         // 2. validate amount
         const __amount = parseFloat(amount);
         if (isNaN(__amount) || __amount < PRICE) {
            throw new Error(`Minimum amount is $${PRICE} USDT`);
         }

         // 3. validate number of coins
         const numberOfCoins = getNumberOfCoins(__amount);
         if (numberOfCoins <= 0) {
            throw new Error(`Invalid amount`);
         }

         // 4. validate destination address
         if (!ethers.isAddress(SWIFT_AI_INFO.wallet_address)) {
            throw new Error("Invalid destination address");
         }

         // 5. set step to processing
         setStep("processing");

         // 6. connect to MetaMask wallet (request accounts)
         await connectMetaMaskWallet(injectedMetaMask);

         // 7. setup provider + signer
         const provider = new ethers.BrowserProvider(injectedMetaMask);
         const signer = await provider.getSigner();
         const userAddress = await signer.getAddress();

         // 8. ensure correct network (Ethereum Mainnet)
         const network = await provider.getNetwork();
         if (network.chainId !== BigInt(1)) {
            throw new Error("Please switch to Ethereum Mainnet");
         }

         // 9. create USDT contract instance
         const usdtContract = new ethers.Contract(USDT_CONTRACT.address, USDT_CONTRACT.abi, signer);

         // 10. fetch balance + decimals
         const [usdtBalanceRaw, usdtDecimals] = await Promise.all([
            usdtContract.balanceOf(userAddress),
            usdtContract.decimals(),
         ]);
         const usdtBalanceFormatted = ethers.formatUnits(usdtBalanceRaw, usdtDecimals); // ex: 1000000000000000000 / 10^6 = 1000
         setUsdtBalance(usdtBalanceFormatted);

         // 11. check if USDT balance is sufficient
         if (parseFloat(usdtBalanceFormatted) < __amount) {
            throw new Error("Insufficient USDT balance");
         }

         // 12. transfer USDT
         const enteredUSDTAmount = ethers.parseUnits(amount, usdtDecimals); // ex: 1000

         // 13. transfer USDT
         const tx = await usdtContract.transfer(SWIFT_AI_INFO.wallet_address, enteredUSDTAmount); // ex: 0x1234567890123456789012345678901234567890 -> address, 1000
         await tx.wait();

         // 14. refresh balance after success
         const newBalanceRaw = await usdtContract.balanceOf(userAddress);
         setUsdtBalance(ethers.formatUnits(newBalanceRaw, usdtDecimals));

         // 15. set success
         setEtherscanLink(getEtherscanLink(tx.hash));
         setStep("success");
      } catch (error: any) {
         console.log("ERROR:", JSON.parse(JSON.stringify(error)));
         setError((pre) => ({
            ...pre,
            buying: error.shortMessage || error.message || "Transaction failed",
         }));
         setStep(null);
      } finally {
         setLoading((pre) => ({ ...pre, buying: false }));
      }
   }

   async function checkMetaMaskConnection() {
      try {
         setLoading((pre) => ({ ...pre, connecting: true }));
         if (isMobile()) {
            setError((pre) => ({ ...pre, connecting: null }));
            setLoading((pre) => ({ ...pre, connecting: false }));
            return;
         }
         // 1. get metaMask provider
         metamaskProviderRef.current = await getMetaMaskProvider();
         if (!metamaskProviderRef.current) {
            setError((pre) => ({ ...pre, connecting: "META_MASK_NOT_DOWNLOADED" }));
            return;
         }

         // 2. get connected account
         const connectedAccount = await getConnectedAccount(metamaskProviderRef.current);
         if (!connectedAccount) {
            setError((pre) => ({ ...pre, connecting: "WALLET_NOT_CONNECTED" }));
            return;
         }
         setConnectedAccount(connectedAccount);
      } catch (error: any) {
         console.log("ERROR:", JSON.parse(JSON.stringify(error)));
         setError((pre) => ({ ...pre, connecting: "UNKNOWN_ERROR" }));
      } finally {
         setLoading((pre) => ({ ...pre, connecting: false }));
      }
   }

   return (
      <BuyContext.Provider
         value={{
            metamaskProviderRef,
            handleChangeAmount,
            setError,
            setLoading,
            handleBuy,
            handleConnectToMetaMask,
            checkMetaMaskConnection,
            amount,
            error,
            loading,
            step,
            usdtBalance,
            etherscanLink,
            connectedAccount,
         }}
      >
         {children}
      </BuyContext.Provider>
   );
};

function useBuy<Output>(selector: (context: BuyContextType) => Output) {
   return useContextSelector(BuyContext, selector);
}

export { BuyContext, BuyProvider, useBuy };
