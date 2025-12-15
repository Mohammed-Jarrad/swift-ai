"use client";
import SectionWrapper from "@/components/ui/section-wrapper";
import Container from "@/components/ui/container";
import { motion } from "motion/react";
import { KEY_FEATURES } from "@/constants/data";
import { FeatureCard } from "./feature-card";

export const Features = () => {
   return (
      <SectionWrapper
         sectionName="features"
         className="relative overflow-hidden"
         style={{
            backgroundImage: "url('/images/gradient-bg.svg')",
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
         }}
      >
         <Container className="center-col gap-16">
            <motion.h1
               className="text-2xl md:text-[40px] font-semibold text-center"
               initial={{ opacity: 0, y: 60 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ amount: "all", once: true }}
               transition={{ duration: 0.5 }}
            >
               Key Features
            </motion.h1>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-10 md:gap-x-12 md:gap-y-16 px-4">
               {KEY_FEATURES.map((feature, index) => (
                  <FeatureCard key={feature.title} feature={feature} index={index} />
               ))}
            </div>
         </Container>
      </SectionWrapper>
   );
};
