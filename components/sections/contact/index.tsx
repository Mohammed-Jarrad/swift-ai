"use client";
import SectionWrapper from "@/components/ui/section-wrapper";
import Container from "@/components/ui/container";
import { motion } from "motion/react";
import { HOW_TO_BUY_ITEMS } from "@/constants/data";
import { BuyCoinsButton } from "@/components/buy-coins";

export const Contact = () => {
   return (
      <SectionWrapper
         sectionName="contact"
         className=" "
         style={{
            backgroundImage: "url('/images/how-to-buy-bg.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
         }}
      >
         <Container className="center-col gap-8 md:gap-16">
            <div className="flex-col center md:flex-row gap-6">
               <motion.h1
                  className="text-2xl lg:text-[40px] font-semibold"
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: "all", once: true }}
                  transition={{ duration: 0.5 }}
               >
                  How to Buy?
               </motion.h1>
               <BuyCoinsButton containerClassName="mt-0" />
            </div>
            <div className="w-full rounded-[50px] bg-primary/10 py-8 px-12 grid grid-cols-[repeat(auto-fit,_minmax(240px,_1fr))] gap-10 gap-y-10 md:gap-x-20  backdrop-blur-2xl">
               {HOW_TO_BUY_ITEMS.map((item, index) => (
                  <motion.div
                     key={item.title}
                     className="center-col gap-2 text-center"
                     initial={{ opacity: 0 }}
                     whileInView={{ opacity: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: index * 0.2 }}
                  >
                     <item.icon />
                     <h3 className="text-lg font-semibold">{item.title}</h3>
                     <p className="max-w-xs">{item.description}</p>
                  </motion.div>
               ))}
            </div>
         </Container>
      </SectionWrapper>
   );
};
