import {
   BillIcon,
   Circle1Icon,
   Circle2Icon,
   Circle3Icon,
   CryptoDebitCardIcon,
   EthereumIcon,
   GlobalIcon,
   TelegramIcon,
   TradeUpIcon,
   TransferIcon,
   TwitterIcon,
   WalletIcon,
} from "@/components/icons";
import { HowToBuyItem, KeyFeature, NavLink, SocialLink, PriceStep } from "@/types";

export const NAV_LINKS: NavLink[] = [
   { title: "Home", href: "/#hero", sectionName: "hero" },
   { title: "About", href: "/#about", sectionName: "about" },
   { title: "Features", href: "/#features", sectionName: "features" },
   { title: "Roadmap", href: "/#roadmap", sectionName: "roadmap" },
   { title: "Bonuses", href: "/#bonuses", sectionName: "bonuses" },
   { title: "Contact", href: "/#contact", sectionName: "contact" },
];

export const FOOTER_NAV_LINKS: NavLink[] = [...NAV_LINKS, { title: "Our Team", href: "/our-team" }];

export const KEY_FEATURES: KeyFeature[] = [
   {
      title: "Ethereum",
      icon: EthereumIcon,
      description: "Open, secure, widely supported across wallets and exchanges.",
   },
   {
      title: "Global Account",
      icon: GlobalIcon,
      description: "Smart, AI-assisted money management and insights.",
   },
   {
      title: "SWIFT Transfers",
      icon: TransferIcon,
      description: "Send and receive international payments alongside crypto rails.",
   },
   {
      title: "Crypto Debit Card",
      icon: CryptoDebitCardIcon,
      description: "Spend your coins anywhere major cards are accepted (virtual & physical).",
   },
   {
      title: "Pay Bills & Loans",
      icon: BillIcon,
      description:
         "Settle household bills, subscriptions, and loan installments from one dashboard.",
   },
   {
      title: "Multi-Asset Wallet",
      icon: WalletIcon,
      description: "Use SwiftAicoin and other leading cryptocurrencies.",
   },
   {
      title: "Automated Trading",
      subTitle: "(Step 10)",
      icon: TradeUpIcon,
      description: "AI bot trades on your behalf 24/7 when enabled.",
   },
];

export const HOW_TO_BUY_ITEMS: HowToBuyItem[] = [
   {
      title: "Buy Coins",
      description: "Connect with MetaMask",
      icon: Circle1Icon,
   },
   {
      title: "Choose Amount",
      description: "Enter your amount in USDT",
      icon: Circle2Icon,
   },
   {
      title: "Confirm",
      description: "Approve the transaction in MetaMask",
      icon: Circle3Icon,
   },
];

export const SOCIAL_LINKS: SocialLink[] = [
   { name: "X", link: "https://x.com/swiftaicoin?s=21", icon: TwitterIcon },
   { name: "Telegram", link: "https://t.me/swift_aicoin", icon: TelegramIcon },
];

export const STEPS: PriceStep[] = [
   {
      label: "Step 1",
      price: 0.05,
      discription: "Community Launch & Website Wallet Integration",
      startDate: "2025-12-01",
      endDate: "2026-01-31",
   },
   {
      label: "Step 2",
      price: 0.07,
      discription: "AI Dashboard — Portfolio Insights & Alerts",
      startDate: "2026-02-01",
      endDate: "2026-03-31",
   },
   {
      label: "Step 3",
      price: 0.09,
      discription: "Mobile Wallet App",
      startDate: "2026-04-01",
      endDate: "2026-05-31",
   },
   {
      label: "Step 4",
      price: 0.12,
      discription: "SWIFT Banking Connectivity Testing",
      startDate: "2026-06-01",
      endDate: "2026-07-31",
   },
   {
      label: "Step 5",
      price: 0.16,
      discription: "Crypto Debit Card (Beta)",
      startDate: "2026-08-01",
      endDate: "2026-09-30",
   },
   {
      label: "Step 6",
      price: 0.21,
      discription: "Global Bank Account Rollout",
      startDate: "2026-10-01",
      endDate: "2026-11-30",
   },
   {
      label: "Step 7",
      price: 0.27,
      discription: "Bill & Loan Payment Features",
      startDate: "2026-12-01",
      endDate: "2027-01-31",
   },
   {
      label: "Step 8",
      price: 0.35,
      discription: "Merchant Partnerships & Integrations",
      startDate: "2027-02-01",
      endDate: "2027-03-31",
   },
   {
      label: "Step 9",
      price: 0.43,
      discription: "Exchange Listings & Global Marketing",
      startDate: "2027-04-01",
      endDate: "2027-05-31",
   },
   {
      label: "Step 10",
      price: 0.5,
      discription:
         "Limited-edition NFT collection on OpenSea. Premium AI tools access, founder perks, and exclusive benefits for early backers",
      startDate: "2027-06-01",
      endDate: "2027-07-31",
   },
];

export function getCurrentStep(): PriceStep {
   const today = new Date();

   return (
      STEPS.find((step) => {
         const startDate = new Date(step.startDate);
         const endDate = new Date(step.endDate);
         return today >= startDate && today <= endDate;
      }) || STEPS[0]
   );
}

export function getSwiftPrice(): PriceStep["price"] {
   const today = new Date();

   const currentStep =
      STEPS.find((step) => {
         const startDate = new Date(step.startDate);
         const endDate = new Date(step.endDate);
         return today >= startDate && today <= endDate;
      }) || STEPS[0];

   return currentStep.price;
}
