"use client";
import { BuyCoinsButton } from "@/components/buy-coins";
import { BankIcon, SecureIcon } from "@/components/icons";
import Container from "@/components/ui/container";
import SectionWrapper from "@/components/ui/section-wrapper";
import { motion } from "motion/react";
import Image from "next/image";

export const Hero = () => {
   return (
      <SectionWrapper
         style={{
            backgroundImage: "url('/images/gradient-bg.svg')",
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
         }}
         sectionName="hero"
         className="lg:min-h-page-height mt-(--header-height) center"
      >
         <Container className="flex flex-col-reverse md:flex-row items-center justify-between">
            {/* text */}
            <div className="stack gap-4 lg:gap-8">
               {/* title */}
               <div className="max-md:order-1 space-y-1.5">
                  <motion.h1
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5 }}
                     className="text-xl md:text-2xl xl:text-6xl max-md:text-center"
                  >
                     The Future of Money
                  </motion.h1>
                  <motion.h2
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5, delay: 0.2 }}
                     className="text-xl md:text-2xl lg:text-6xl max-md:text-center"
                  >
                     <span className="text-primary-200">AI</span> Banking on Ethereum
                  </motion.h2>
               </div>
               {/* description */}
               <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="max-md:order-1 text-subtitle text-lg lg:text-2xl max-md:text-center"
               >
                  Buy early and get exclusive bonuses!
               </motion.p>
               {/* badges */}
               <div className="max-md:order-1 flex flex-col md:flex-row flex-wrap gap-3">
                  <div className="center rounded-xl px-3 py-1 bg-foreground/10 backdrop-blur-lg max-sm:text-sm">
                     +100% Growth Potential
                  </div>
                  <div className="center rounded-xl px-3 py-1 bg-foreground/10 backdrop-blur-lg max-sm:text-sm">
                     <BankIcon /> International banking
                  </div>
                  <div className="center rounded-xl px-3 py-1 bg-foreground/10 backdrop-blur-lg max-sm:text-sm">
                     <SecureIcon /> Secure & widely supported
                  </div>
               </div>

               <BuyCoinsButton containerClassName="max-md:mb-10 max-md:mt-10 md:mt-20 " />
            </div>
            {/* image */}
            <HeroImage />
         </Container>
      </SectionWrapper>
   );
};

const HeroImage = () => {
   return (
      <motion.div
         animate={{ y: 20, scale: 1.05 }}
         transition={{
            duration: 2,
            delay: 0.6,
            type: "tween",
            repeat: Infinity,
            repeatType: "reverse",
         }}
         className="relative w-full max-w-[340px] lg:max-w-[582px] grid gap-2"
      >
         <Image
            width={582}
            height={582}
            alt="Swift Ai Coin"
            src="/images/logo-coin.svg"
            className="size-full max-w-full object-cover"
            priority
         />
      </motion.div>
   );
};
