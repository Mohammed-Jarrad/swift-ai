"use client";
import { ArrowDownIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { PriceStep } from "@/types";
import { motion } from "motion/react";
import { memo } from "react";

interface StepProps {
   step: PriceStep;
   index: number;
   onMouseEnter: () => void;
   onMouseLeave: () => void;
   isCurrentStep: boolean;
   style?: React.CSSProperties;
}

const StepComponent = ({
   step,
   index,
   onMouseEnter,
   onMouseLeave,
   isCurrentStep,
   style,
}: StepProps) => {
   return (
      <motion.div
         initial={{ x: "-100%" }}
         whileInView={{ x: "0%" }}
         viewport={{ once: true }}
         transition={{ duration: 0.3, delay: (10 - (index + 1)) * 0.1 }}
         className={cn(
            "backdrop-blur-sm relative border center font-semibold",
            "duration-500 rounded-[23px] select-none",
            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50",
            {
               "border-primary bg-primary/10 text-primary": isCurrentStep,
               "border-border text-subtitle hover:text-primary hover:!border-primary/70":
                  !isCurrentStep,
            }
         )}
         style={style}
         onMouseEnter={onMouseEnter}
         onMouseLeave={onMouseLeave}
      >
         {/* Step Price */}
         <span>${step.price}</span>

         {/* Step Label */}
         <div
            className={cn(
               "absolute max-md:left-4 md:h-10 md:w-full md:top-full md:center text-base",
               {
                  "text-primary font-semibold": isCurrentStep,
                  "text-primary/50": !isCurrentStep,
               }
            )}
         >
            {step.label}{" "}
            {isCurrentStep && <span className="md:hidden text-xs text-primary/40">(current)</span>}
         </div>

         {/* Active Indicator */}
         {isCurrentStep && (
            <motion.div className="max-md:hidden absolute bottom-[calc(100%+0.5rem)] left-0 w-full center-col gap-1">
               <span className="text-subtitle text-sm whitespace-nowrap">Current step</span>
               <ArrowDownIcon className="size-16 text-primary" />
            </motion.div>
         )}
      </motion.div>
   );
};

StepComponent.displayName = "StepComponent";

const Step = memo(StepComponent);
export { Step };
