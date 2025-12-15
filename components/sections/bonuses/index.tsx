"use client";
import { GiftIcon } from "@/components/icons";
import Container from "@/components/ui/container";
import SectionWrapper from "@/components/ui/section-wrapper";
import { motion } from "motion/react";
import Image from "next/image";

export const Bonuses = () => {
   return (
      <SectionWrapper sectionName="bonuses">
         <Container className="grid md:grid-cols-[1fr_auto] items-center gap-8 md:gap-8 lg:gap-12">
            <div className="flex flex-col items-start gap-6 md:gap-8 w-full md:w-auto">
               <motion.h1
                  className="text-2xl lg:text-[40px] font-medium bg-gradient-to-r from-primary to-secondary px-4 py-0.5 row max-md:w-full max-md:justify-center whitespace-nowrap"
                  style={{ boxShadow: `0 0 8px 0 var(--color-primary)` }}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: "all", once: true }}
                  transition={{ duration: 0.5 }}
               >
                  <GiftIcon className="text-[#FFE500] size-6 md:size-10" /> Early Buyer Bonuses
               </motion.h1>
               <ul className="[&_li]:row text-base xl:text-2xl grid gap-3 md:gap-4 max-md:w-full">
                  <li>
                     <Dash /> Step 1: 1000 Free Coins + Exclusive NFT for purchases $1,000+.
                  </li>
                  <li>
                     <Dash /> Step 2: 500 Free Coins.
                  </li>
                  <li>
                     <Dash /> Step 3: 250 Free Coins.
                  </li>
                  {/* <li>
                     <Dash /> Founders Circle NFT: Special NFT for first 100 buyers with lifetime
                     perks.
                  </li> */}
               </ul>
            </div>

            <motion.div
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.5, type: "tween" }}
               className="flex-shrink-0"
            >
               <Image
                  width={477}
                  height={364}
                  alt="Swift Ai Coin"
                  src="/images/bonuses.svg"
                  className="size-full object-cover max-w-full"
                  priority
               />
            </motion.div>
         </Container>
      </SectionWrapper>
   );
};

const Dash = () => <span className="text-base md:text-lg text-primary font-semibold">-</span>;
