"use client";
import { CopyButton } from "@/components/ui/copy-button";
import {
   Drawer,
   DrawerContent,
   DrawerDescription,
   DrawerHeader,
   DrawerTitle,
   DrawerTrigger,
} from "@/components/ui/drawer";
import { MovingButton } from "@/components/ui/moving-border-button";
import { BuyProvider, useBuy } from "@/context/BuyProvider";
import { useSwiftPrice } from "@/hooks/use-swift-price";
import { cn, getNumberOfCoins } from "@/lib/utils";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ArrowUpDown, CreditCard, ExternalLink, Loader, TriangleAlert } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { CoinStackIcon, MetamaskIcon, MetamaskOutlineIcon, SwiftAiIcon, USDTIcon } from "../icons";
import { Button } from "../ui/button";

export const BuyCoinsButton = ({ containerClassName }: { containerClassName?: string }) => {
   return (
      <BuyProvider>
         <Drawer
            direction="bottom"
            activeSnapPoint={0.5}
            closeThreshold={0.5}
            shouldScaleBackground
         >
            <DrawerTrigger asChild>
               <MovingButton
                  containerClassName={cn("max-md:mx-auto", containerClassName)}
                  className="py-4 px-8 w-55 text-xl bg-primary-900/70 group-hover/container:bg-primary-900"
                  movingColor="var(--color-primary-200)"
                  borderRadius="50px"
               >
                  <MetamaskOutlineIcon className="size-6 text-primary" /> Buy Coins
               </MovingButton>
            </DrawerTrigger>
            <DrawerContent className="!select-auto p-6 md:rounded-t-[100px]! inset-x-0! md:!inset-x-20">
               <VisuallyHidden asChild>
                  <DrawerHeader>
                     <DrawerTitle>Buy Coins</DrawerTitle>
                     <DrawerDescription>Buy Coins</DrawerDescription>
                  </DrawerHeader>
               </VisuallyHidden>

               <div className="flex-1 overflow-auto p-6 grid gap-6">
                  <Content />
               </div>
            </DrawerContent>
         </Drawer>
      </BuyProvider>
   );
};

const Content = () => {
   const checkMetaMaskConnection = useBuy((s) => s?.checkMetaMaskConnection);
   const isConnecting = useBuy((s) => !!s?.loading?.connecting);
   const connectingError = useBuy((s) => s?.error?.connecting);

   useEffect(() => {
      checkMetaMaskConnection?.();
   }, []);

   if (isConnecting) return <Loading />;
   if (connectingError) return <ErrorSection />;
   if (!isConnecting && !connectingError) return <BuyingSection />;
};

const Loading = () => {
   return (
      <div className="center flex-col">
         <h1 className="text-2xl font-semibold row gap-2 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary">
            <Loader className="size-8 text-muted animate-spin" />
            Checking...
         </h1>
      </div>
   );
};

const ErrorSection = () => {
   const connectingError = useBuy((s) => s?.error?.connecting);
   const handleConnectToMetaMask = useBuy((s) => s?.handleConnectToMetaMask!);

   return (
      <div className="center-col gap-4 relative">
         <div className="row">
            <TriangleAlert className="size-70 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-destructive/20 opacity-15 pointer-events-none" />
            <p className="text-lg font-medium text-destructive/80">
               {connectingError === "META_MASK_NOT_DOWNLOADED"
                  ? "MetaMask extension not found. Please install it."
                  : connectingError === "WALLET_NOT_CONNECTED"
                  ? "Please connect to MetaMask wallet first."
                  : "Unknown error"}
            </p>
         </div>

         {connectingError === "META_MASK_NOT_DOWNLOADED" ? (
            <a href="https://metamask.io/download/" target="_blank">
               <Button variant="outline">
                  <ExternalLink className="size-5" />
                  Install MetaMask Extension
               </Button>
            </a>
         ) : connectingError === "WALLET_NOT_CONNECTED" ? (
            <Button variant="outline" size="lg" onClick={handleConnectToMetaMask}>
               <MetamaskIcon className="size-5" />
               Connect to MetaMask
            </Button>
         ) : null}
      </div>
   );
};

const BuyingSection = () => {
   const isConnecting = useBuy((s) => !!s?.loading?.connecting);
   const connectingError = useBuy((s) => s?.error?.connecting);
   const amount = useBuy((s) => s?.amount);
   const buyingLoading = useBuy((s) => s?.loading?.buying);
   const buyingError = useBuy((s) => s?.error?.buying);
   const handleChangeAmount = useBuy((s) => s?.handleChangeAmount);
   const step = useBuy((s) => s?.step);
   const handleBuy = useBuy((s) => s?.handleBuy);

   const PRICE = useSwiftPrice();

   if (isConnecting || connectingError) {
      return null;
   }

   return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
         <div className="center max-lg:hidden">
            <Image
               src="/images/usdt-to-swift.svg"
               alt="usdt-to-swift-ai"
               width={500}
               height={500}
               className="object-cover"
            />
         </div>
         <form className="center-col" onSubmit={handleBuy}>
            <div className="center-col gap-6">
               {/* Amount Input */}
               <div className="grid gap-4">
                  <p className="text-sm font-medium text-subtitle">Enter amount in USDT</p>
                  <div className="w-[min(400px,100%)] relative p-0 border rounded-3xl grid grid-cols-[auto_1fr] overflow-hidden focus-within:border-primary transition-all">
                     <div className="size-16 center border-r">
                        <USDTIcon className="text-primary-500 size-8" />
                     </div>
                     <input
                        required
                        type="number"
                        min={PRICE}
                        placeholder={`Minimum ${PRICE} USDT`}
                        className="p-4 flex-1 text-lg appearance-none bg-muted/5
                placeholder:text-muted placeholder:text-xs outline-none transition-all"
                        step={PRICE}
                        value={amount}
                        onChange={handleChangeAmount}
                     />
                  </div>

                  <ArrowUpDown className="size-7 text-muted mx-auto" />

                  <div className="w-[min(400px,100%)] relative p-0 border rounded-3xl grid grid-cols-[auto_1fr] overflow-hidden focus-within:border-primary transition-all">
                     <div className="w-16 h-16 center border-r">
                        <SwiftAiIcon className="text-primary-500 size-8" />
                     </div>
                     <input
                        readOnly
                        disabled
                        required
                        className="p-4 flex-1 text-lg appearance-none bg-muted/5
                placeholder:text-muted placeholder:text-xs outline-none transition-all
                read-only:opacity-50"
                        value={getNumberOfCoins(amount || "0")}
                     />
                  </div>
               </div>
               {/* You will receive */}
               {amount && parseFloat(amount) >= PRICE && !buyingLoading && (
                  <div className="row py-3 px-6 rounded-3xl bg-primary-800/20 w-fit text-lg font-bold">
                     <span>1</span>
                     <SwiftAiIcon className="size-6 text-primary-500" />
                     <span className="text-primary">===</span>
                     <span>{PRICE}</span>
                     <USDTIcon className="size-6 text-primary-500" />
                  </div>
               )}
            </div>

            <div className={cn("center-col gap-4", step !== "success" && "mt-20")}>
               {/* error */}
               {buyingError && (
                  <div className="py-2 px-4 rounded-2xl bg-destructive/5 border border-destructive/20 text-sm text-destructive text-center first-letter:uppercase w-fit min-w-60">
                     {buyingError}
                  </div>
               )}

               {/* Buy Button */}
               {step !== "success" && (
                  <Button
                     disabled={buyingLoading || !amount}
                     type="submit"
                     className="capitalize w-60 center bg-primary-700"
                     size="lg"
                     variant="primary"
                  >
                     {buyingLoading ? <Loader className="animate-spin" /> : <CreditCard />}
                     {step !== null ? step : "Buy Now"}
                  </Button>
               )}

               {/* Success State with Transaction Link */}
               <TransitionScanLink />
            </div>
         </form>
      </div>
   );
};

const TransitionScanLink = () => {
   const etherscanLink = useBuy((s) => s?.etherscanLink);
   const step = useBuy((s) => s?.step);
   const link = etherscanLink?.split("/").pop() || "";

   if (step !== "success" || !etherscanLink) return null;

   return (
      <div className="w-fit mt-6 p-6 rounded-3xl bg-primary-500/5 border border-primary-500/20">
         <div className="center gap-2 mb-2">
            <CoinStackIcon className="size-5 text-primary-400" />
            <h3 className="text-primary-400 font-semibold">Transaction Successful!</h3>
         </div>

         <p className="text-sm text-smoke-400 text-center mb-4">
            Your Swift AI Coins have been purchased successfully.
         </p>

         <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 bg-smoke-800/50 p-3 rounded-3xl">
            <code className="text-xs text-smoke-200 font-mono truncate">
               {link.slice(0, 10) + "..." + link.slice(-4)}
            </code>
            <CopyButton textToCopy={link} />
            <a
               href={etherscanLink}
               target="_blank"
               rel="noopener noreferrer"
               className="size-10 center rounded-[41%] bg-primary-600/20 hover:bg-primary-600/30 border border-primary-500/30 text-primary-400 transition-colors"
            >
               <ExternalLink className="size-4" />
            </a>
         </div>
      </div>
   );
};
