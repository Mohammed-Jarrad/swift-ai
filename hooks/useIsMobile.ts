import { useState, useEffect } from "react";

export function useIsMobile() {
   const [isMobile, setIsMobile] = useState(false);

   useEffect(() => {
      if (typeof window === "undefined") return;

      const query = window.matchMedia("(max-width: 768px)");
      const handleChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);

      // first time set the state
      setIsMobile(query.matches);
      // add event listener to the query
      query.addEventListener("change", handleChange);
      // remove event listener when the component unmounts
      return () => query.removeEventListener("change", handleChange);
   }, []);

   return isMobile;
}

export function useIsTablet({ onChange }: { onChange?: (isTablet: boolean) => void } = {}) {
   const [isTablet, setIsTablet] = useState(false);

   useEffect(() => {
      if (typeof window === "undefined") return;

      const query = window.matchMedia("(max-width: 1024px)");
      const handleChange = (event: MediaQueryListEvent) => {
         setIsTablet(event.matches);
         onChange?.(event.matches);
      };

      // first time set the state
      setIsTablet(query.matches);
      // add event listener to the query
      query.addEventListener("change", handleChange);
   }, []);

   return isTablet;
}

export function useIsDesktop() {
   const [isDesktop, setIsDesktop] = useState(false);
   useEffect(() => {
      if (typeof window === "undefined") return;

      const query = window.matchMedia("(min-width: 1025px)");
      const handleChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);

      // first time set the state
      setIsDesktop(query.matches);
      // add event listener to the query
      query.addEventListener("change", handleChange);
   }, []);
   return isDesktop;
}
