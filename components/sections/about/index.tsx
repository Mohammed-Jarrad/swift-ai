"use client";
import Container from "@/components/ui/container";
import SectionWrapper from "@/components/ui/section-wrapper";
import { motion } from "motion/react";

export const About = () => {
   return (
      <SectionWrapper
         sectionName="about"
         style={{
            backgroundImage: "url('/images/about-bg.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat !important",
         }}
      >
         <Container className="center-col gap-8 md:gap-12 lg:gap-16">
            <motion.h1
               className="text-2xl md:text-[40px] font-semibold text-center"
               initial={{ opacity: 0, y: 60 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ amount: "all", once: true }}
               transition={{ duration: 0.5 }}
            >
               What is Swift AI Coin?
            </motion.h1>
            <motion.p
               className="text-center max-w-4xl text-base text-pretty md:text-lg lg:text-xl font-medium px-4"
               initial={{ opacity: 0, y: 60 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ amount: "all", once: true }}
               transition={{ duration: 0.5 }}
            >
               <span className="text-primary">Swiftaicoin</span> merges AI, crypto, and global
               banking into one seamless account. Manage your money smarter: hold, spend, transfer
               via SWIFT, pay bills, and trade securely all powered by Ethereum.
            </motion.p>
         </Container>
      </SectionWrapper>
   );
};
