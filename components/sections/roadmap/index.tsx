"use client";
import Container from "@/components/ui/container";
import SectionWrapper from "@/components/ui/section-wrapper";
import { motion } from "motion/react";
import StepsLadder from "./price-ladder";

export const Roadmap = () => {
   return (
      <SectionWrapper
         sectionName="roadmap"
         style={{
            backgroundImage: "url('/images/10-step-bg.svg')",
            backgroundSize: "contain",
            backgroundPosition: "center center", // y x
            backgroundRepeat: "no-repeat",
         }}
      >
         <Container className="center-col gap-12 md:gap-32">
            <div className="center-col gap-4 text-center">
               <motion.h1
                  className="text-2xl md:text-[40px] font-semibold text-center"
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: "all", once: true }}
                  transition={{ duration: 0.5 }}
               >
                  <span className="bg-primary">10-Step</span> Price Ladder
               </motion.h1>
               <motion.p
                  className="text-center max-w-4xl text-base text-pretty md:text-lg lg:text-xl font-medium px-4"
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: "all", once: true }}
                  transition={{ duration: 0.5 }}
               >
                  We&apos;re launching with an early-access sale that rewards the earliest
                  supporters. Price increases every <br />
                  ~2 months until the final launch price.
               </motion.p>
            </div>

            <StepsLadder />
         </Container>
      </SectionWrapper>
   );
};
