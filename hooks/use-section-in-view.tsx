"use client";
import { useActiveSection } from "@/context/ActiveSectionProvider";
import { Section } from "@/types";
import { useInView } from "react-intersection-observer";

type useSectionInViewProps = {
   sectionName: Section;
   threshold?: number;
};

export function useSectionInView({ sectionName, threshold = 0.3 }: useSectionInViewProps) {
   const setActiveSection = useActiveSection((s) => s?.setActiveSection);
   const timeOfLastClick = useActiveSection((s) => s?.timeOfLastClick ?? 0);

   const { ref, inView } = useInView({
      triggerOnce: false,
      threshold,
      onChange(inView) {
         if (inView && Date.now() - timeOfLastClick > 800) {
            setActiveSection?.(sectionName);
         }
      },
   });

   return {
      ref,
      inView,
   };
}
