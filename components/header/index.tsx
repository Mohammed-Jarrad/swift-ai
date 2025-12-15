"use client";
import { NAV_LINKS } from "@/constants/data";
import Link from "next/link";
import { FullLogoIcon } from "../icons";
import Container from "../ui/container";
import { NavLinkItem } from "./nav-link-item";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useIsTablet } from "@/hooks/useIsMobile";
import { Menu, X } from "lucide-react";

export const Header = () => {
   const isTablet = useIsTablet({
      onChange(isTablet) {
         if (isTablet) {
            closeMenu();
         }
      },
   });
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   const toggleMenu = () => {
      setIsMenuOpen((p) => !p);
   };

   const closeMenu = () => {
      setIsMenuOpen(false);
   };

   useEffect(() => {
      if (isMenuOpen) {
         document.body.style.overflow = "hidden";
      } else {
         document.body.style.overflow = "auto";
      }
   }, [isMenuOpen]);

   return (
      <>
         <header className="fixed z-50 h-(--header-height) top-0 left-0 w-full">
            <div className="absolute inset-0 bg-background/60 backdrop-blur-2xl pointer-events-none"></div>

            <Container className="relative z-50 h-full between">
               <div className="h-full row gap-4 lg:gap-32">
                  <Link href="/" onClick={closeMenu}>
                     <FullLogoIcon className="h-[50px] lg:h-[73px]" />
                  </Link>

                  {/* Desktop Navigation */}
                  {!isTablet && (
                     <nav className="row gap-8 max-lg:hidden">
                        {NAV_LINKS.map((link, i) => {
                           return <NavLinkItem key={link.sectionName} link={link} index={i} />;
                        })}
                     </nav>
                  )}
               </div>

               {/* Desktop Whitepaper link */}
               {!isTablet && (
                  <NavLinkItem
                     link={{
                        href: "/whitepaper",
                        sectionName: "whitepaper",
                        title: "Whitepaper",
                     }}
                     index={NAV_LINKS.length}
                  />
               )}

               {/* Tablet/Mobile Menu Toggle Button */}
               {isTablet && (
                  <button
                     onClick={toggleMenu}
                     className="flex flex-col gap-1.5 p-2 text-foreground"
                     aria-label="Toggle menu"
                     aria-expanded={isMenuOpen}
                  >
                     <Menu className="size-6" />
                  </button>
               )}
            </Container>
         </header>

         {/* Full Screen Modal for Tablet/Mobile */}
         <AnimatePresence>
            {isTablet && isMenuOpen && (
               <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="fixed w-full h-dvh top-0 left-0 z-50 flex flex-col bg-background/60 backdrop-blur-2xl"
                  onClick={closeMenu}
               >
                  {/* Close Button */}
                  <div className="flex justify-end p-6">
                     <button
                        onClick={closeMenu}
                        className="p-2 rounded-lg hover:bg-foreground/10 transition-colors"
                        aria-label="Close menu"
                     >
                        <X className="size-6 text-foreground" />
                     </button>
                  </div>

                  {/* Navigation Items */}
                  <nav
                     onClick={(e) => e.stopPropagation()}
                     className="w-fit mx-auto flex-1 flex flex-col items-center justify-center gap-6 px-6"
                  >
                     {NAV_LINKS.map((link, i) => (
                        <NavLinkItem
                           key={link.sectionName}
                           link={link}
                           index={i}
                           className="py-2 px-4 rounded-lg hover:bg-foreground/5 transition-colors text-xl md:text-base"
                           onClick={closeMenu}
                        />
                     ))}
                     <hr className="w-full border-border my-4" />
                     <NavLinkItem
                        link={{
                           href: "/whitepaper",
                           sectionName: "whitepaper",
                           title: "Whitepaper",
                        }}
                        index={NAV_LINKS.length}
                        className="py-2 px-4 rounded-lg hover:bg-foreground/5 transition-colors text-xl md:text-base"
                        onClick={closeMenu}
                     />
                  </nav>
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
};
