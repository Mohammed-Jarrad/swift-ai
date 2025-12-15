"use client";
import { STEPS } from "@/constants/data";
import { AnimatePresence, motion } from "motion/react";
import { Step } from "./step";
import { useRoadmapSteps } from "./useSteps";
import { memo } from "react";

function StepsLadder() {
   const { hoveredStep, handleStepHover, handleStepLeave, isStepCurrent } = useRoadmapSteps();

   return (
      <div className="w-full max-w-screen-lg flex flex-col justify-center gap-12">
         <div
            className="
               w-full grid justify-center gap-2 relative
               grid-cols-10 grid-rows-[repeat(10,_48px)]
               max-md:grid-cols-1
               [&>div]:max-md:col-span-full! [&>div]:max-md:row-span-1!
            "
         >
            {STEPS.map((step, index) => (
               <Step
                  key={step.label}
                  step={step}
                  index={index}
                  onMouseEnter={() => handleStepHover(step)}
                  onMouseLeave={handleStepLeave}
                  isCurrentStep={isStepCurrent(step)}
                  style={{ gridColumn: index + 1, gridRow: `${10 - index} / -1` }}
               />
            ))}
         </div>
         {/* Hovered Step Description */}
         <AnimatePresence mode="wait" initial={false}>
            <motion.div
               key={hoveredStep.price.toString()}
               initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
               animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
               exit={{ opacity: 0, y: 10, filter: "blur(10px)" }}
               transition={{ duration: 0.25 }}
               layoutId="hovered-step-description"
               className="z-40 min-h-40 w-full p-6 rounded-2xl"
            >
               <p className="text-xl font-medium text-center text-muted">
                  {hoveredStep.discription}
               </p>
            </motion.div>
         </AnimatePresence>
      </div>
   );
}

StepsLadder.displayName = "StepsLadder";
export default memo(StepsLadder);
