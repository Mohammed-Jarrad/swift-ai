"use client";
import Container from "@/components/ui/container";
import WhitepaperMDX from "./whitepaper.mdx";

const WhitepaperContent = () => {
   return (
      <Container className="min-h-dvh mt-(--header-height) prose-styles max-w-screen-lg">
         <WhitepaperMDX />
      </Container>
   );
};

export default WhitepaperContent;
