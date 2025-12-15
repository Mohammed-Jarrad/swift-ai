"use client";
import { useActiveSection } from "@/context/ActiveSectionProvider";
import { cn } from "@/lib/utils";
import { NavLink } from "@/types";
import { motion } from "motion/react";
import Link from "next/link";

interface Props {
   link: NavLink;
   index: number;
   className?: string;
   onClick?: () => void;
}

export const NavLinkItem = ({ link, index, className, onClick }: Props) => {
   const setTimeOfLastClick = useActiveSection((s) => s?.setTimeOfLastClick);
   const setActiveSection = useActiveSection((s) => s?.setActiveSection);
   const activeSection = useActiveSection((s) => s?.activeSection);

   const isActive = activeSection === link.sectionName;

   return (
      <motion.span
         initial={{ opacity: 0, x: 50 }}
         animate={{ opacity: 1, x: 0 }}
         transition={{ duration: 0.5, delay: index * 0.1 }}
         className={className}
         onClick={onClick}
      >
         <Link
            key={link.href}
            href={link.href}
            className={cn("relative block select-none", {
               "text-subtitle": !isActive,
               "text-primary": isActive,
            })}
            onClick={() => {
               setTimeOfLastClick?.(Date.now());
               setActiveSection?.(link?.sectionName || null);
            }}
         >
            {link.title}
            {isActive && (
               <motion.span
                  className="absolute inset-y-2 inset-x-0 rounded-full bg-foreground/60 blur-lg"
                  layoutId="active-nav-link"
               />
            )}
         </Link>
      </motion.span>
   );
};
