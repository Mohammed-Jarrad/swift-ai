"use client";
import { Section, SetState } from "@/types";
import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";
import { createContext, useContextSelector } from "use-context-selector";

type activeSectionProviderProps = {
  children: ReactNode;
};

type activeSectionContextType = {
  activeSection: Section | null;
  setActiveSection: SetState<Section | null>;
  timeOfLastClick: number;
  setTimeOfLastClick: SetState<number>;
} | null;

const ActiveSectionContext = createContext<activeSectionContextType>(null);

const ActiveSectionProvider = ({ children }: activeSectionProviderProps) => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<Section | null>(null);
  const [timeOfLastClick, setTimeOfLastClick] = useState<number>(0);

  return (
    <ActiveSectionContext.Provider
      value={{
        activeSection,
        setActiveSection,
        setTimeOfLastClick,
        timeOfLastClick,
      }}
    >
      {children}
    </ActiveSectionContext.Provider>
  );
};

export function useActiveSection<Output>(selector: (value: activeSectionContextType) => Output) {
  return useContextSelector(ActiveSectionContext, selector);
}

export default ActiveSectionProvider;
