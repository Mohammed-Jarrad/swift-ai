"use client";
import { useRef, useEffect, useState } from "react";

interface UseStickyOptions {
   threshold?: number; // Distance from top to trigger sticky state
   rootMargin?: string; // Extra margin around viewport for observer
}

interface UseStickyReturn {
   ref: React.RefObject<HTMLElement | null>;
   isSticky: boolean;
   isAtTop: boolean;
   scrollY: number;
}

export const useSticky = (options: UseStickyOptions = {}): UseStickyReturn => {
   const { threshold = 0, rootMargin = `-${threshold}px 0px 0px 0px` } = options;

   const ref = useRef<HTMLElement>(null);
   const [isSticky, setIsSticky] = useState(false);
   const [isAtTop, setIsAtTop] = useState(false);
   const [scrollY, setScrollY] = useState(0);

   useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const observer = new IntersectionObserver(
         ([entry]) => {
            // entry.boundingClientRect.top is relative to viewport
            const atTop = entry.boundingClientRect.top <= threshold;
            setIsAtTop(atTop);

            // "isSticky" when the element has crossed the threshold
            setIsSticky(!entry.isIntersecting && atTop);

            // Track scroll position (not provided by IntersectionObserver)
            setScrollY(window.scrollY);
         },
         {
            root: null, // viewport
            rootMargin,
            threshold: [0, 1], // fire when fully out or fully in
         }
      );

      observer.observe(el);

      return () => {
         observer.disconnect();
      };
   }, [threshold, rootMargin]);

   return {
      ref,
      isSticky,
      isAtTop,
      scrollY,
   };
};
