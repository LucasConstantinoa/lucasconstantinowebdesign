"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * useLenisScroll
 * Initializes Lenis smooth scroll and syncs it with GSAP ScrollTrigger.
 * Must be called once at the top-level client component.
 */
export function useLenisScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    const syncScrollTrigger = async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      lenis.on("scroll", ScrollTrigger.update);

      // Also add GSAP ticker integration for smoother sync
      const { default: gsap } = await import("gsap");
      gsap.ticker.add((time: number) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    };

    syncScrollTrigger();

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
