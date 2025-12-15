"use client";
import { useSectionInView } from "@/hooks/use-section-in-view";
import { cn } from "@/lib/utils";
import { Section } from "@/types";
import React, { ComponentProps } from "react";

interface Props extends ComponentProps<"div"> {
   sectionName: Section;
}

const SectionWrapper = ({
   sectionName,
   className,
   children,
   id = sectionName,
   ...props
}: Props) => {
   const { ref } = useSectionInView({ sectionName });

   return (
      <div ref={ref} className={cn("scroll-mt-(--header-height) py-12 md:py-24", className)} id={id} {...props}>
         {children}
      </div>
   );
};

export default SectionWrapper;
