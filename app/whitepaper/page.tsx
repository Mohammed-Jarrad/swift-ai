import { SwiftAiIcon } from "@/components/icons";
import { Metadata } from "next";
import WhitepaperContent from "./_components/whitepaper-content";

export const metadata: Metadata = {
  title: "Swift Ai Coin | Whitepaper",
  description: "Swift Ai Coin Whitepaper",
  keywords: ["Swift Ai Coin", "Whitepaper", "Decentralized AI", "AI Development", "Peer-to-Peer Network"],
};

const WhitePaper = () => {
  return (
    <>
      <div className="fixed inset-0 center pointer-events-none blur-md">
        <SwiftAiIcon className="size-170 -rotate-45 opacity-5" />
      </div>
      <WhitepaperContent />
    </>
  );
};

export default WhitePaper;
