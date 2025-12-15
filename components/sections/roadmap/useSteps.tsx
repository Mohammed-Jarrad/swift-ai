import { useCurrentStep } from "@/hooks/use-swift-price";
import { PriceStep } from "@/types";
import { useCallback, useState } from "react";

function useRoadmapSteps() {
   const CURRENT_STEP = useCurrentStep();
   const [hoveredStep, setHoveredStep] = useState<PriceStep>(CURRENT_STEP);

   const handleStepHover = useCallback((step: PriceStep) => {
      setHoveredStep(step);
   }, []);

   const handleStepLeave = useCallback(() => {
      setHoveredStep(CURRENT_STEP);
   }, [CURRENT_STEP]);

   const isStepCurrent = useCallback(
      (step: PriceStep): boolean => {
         return step.label === CURRENT_STEP.label;
      },
      [CURRENT_STEP]
   );

   return {
      hoveredStep,
      handleStepHover,
      handleStepLeave,
      isStepCurrent,
   };
}

export { useRoadmapSteps };
