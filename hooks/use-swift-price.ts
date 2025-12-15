"use client";
import { getCurrentStep, getSwiftPrice } from "@/constants/data";

export const useSwiftPrice = () => {
   return getSwiftPrice();
};

export const useCurrentStep = () => {
   return getCurrentStep();
};
