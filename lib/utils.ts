import { META_MASK_WALLET_INFO, SWIFT_AI_INFO, USDT_CONTRACT } from "@/constants/base";
import { getSwiftPrice } from "@/constants/data";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
   return twMerge(clsx(inputs));
}

export const copyToClipboard = async (text: string) => {
   await navigator.clipboard.writeText(text);
};

export const getEtherscanLink = (txHash: string) => {
   return `https://etherscan.io/tx/${txHash}`;
};

export async function connectMetaMaskWallet(metamaskProvider: any) {
   try {
      await metamaskProvider.request({ method: "eth_requestAccounts" });
   } catch (error) {
      throw error;
   }
}

export async function getConnectedAccount(metamaskProvider: any) {
   try {
      const accounts = await metamaskProvider.request({ method: "eth_accounts" });
      if (!accounts || accounts.length === 0) {
         return null;
      }
      return accounts[0];
   } catch {
      return null;
   }
}

export async function getMetaMaskProvider(): Promise<any | null> {
   if (typeof window === "undefined" || !("ethereum" in window)) {
      return null;
   }

   return new Promise((resolve) => {
      const providers: any[] = [];

      const handler = (event: any) => {
         const walletDetail = event.detail;
         providers.push(walletDetail);
         // if found MetaMask, stop and return it
         if (
            walletDetail.info.rdns === META_MASK_WALLET_INFO.rdns &&
            walletDetail.info.name === META_MASK_WALLET_INFO.name
         ) {
            window.removeEventListener("eip6963:announceProvider", handler);
            resolve(walletDetail.provider);
         }
      };

      window.addEventListener("eip6963:announceProvider", handler);

      // request all providers
      window.dispatchEvent(new Event("eip6963:requestProvider"));

      // fallback: after 500ms if we don't find MetaMask
      setTimeout(() => {
         if (providers.length === 0) {
            resolve(null);
         } else {
            const metamask = providers.find(
               (p) =>
                  p.info.rdns === META_MASK_WALLET_INFO.rdns &&
                  p.info.name === META_MASK_WALLET_INFO.name
            );
            resolve(metamask ? metamask.provider : null);
         }
      }, 500);
   });
}

export const getAmountInUSD = (numberOfCoins: number | string) => {
   numberOfCoins = typeof numberOfCoins === "string" ? parseFloat(numberOfCoins) : numberOfCoins;
   return numberOfCoins * getSwiftPrice();
};

export const getNumberOfCoins = (amountInUSD: number | string) => {
   amountInUSD = typeof amountInUSD === "string" ? parseFloat(amountInUSD) : amountInUSD;
   return Math.floor(amountInUSD / getSwiftPrice());
};

export const isMobile = () => {
   const toMatch = [
      /Android/i,
      /webOS/i,
      /iPhone/i,
      /iPad/i,
      /iPod/i,
      /BlackBerry/i,
      /Windows Phone/i,
   ];

   return toMatch.some((toMatchItem) => {
      return navigator.userAgent.match(toMatchItem);
   });
};

function toSmallestUnit(amountDecimalStr: string, decimals: number) {
   // نستخدم BigInt عبر تحويل كسور إلى string بدقة لتجنّب أخطاء الفاصلة العشرية
   // مثال: "10.25" مع decimals=6 -> "10250000"
   const [whole, frac = ""] = amountDecimalStr.split(".");
   const fracFixed = (frac + "0".repeat(decimals)).slice(0, decimals);
   const combined = whole + fracFixed;
   // إزالة أصفار بادئة
   return BigInt(combined.replace(/^0+/, "") || "0").toString();
}

export function getDeepLinkUrl(amountStr: string) {
   const decimals = 6; // USDT decimals
   const amountInUnits = toSmallestUnit(amountStr, decimals);
   const contract = USDT_CONTRACT.address; // من constants
   const recipient = SWIFT_AI_INFO.wallet_address;
   const chainId = 1; // Ethereum mainnet

   return `https://link.metamask.io/send/${contract}@${chainId}/transfer?address=${recipient}&uint256=${amountInUnits}`;
}
