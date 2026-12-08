"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Scrolls the page through the active Lenis instance when available,
 * falling back to native `window.scrollTo` when reduced motion or pre-init.
 */
export function scrollWithLenis(top: number, immediate = false) {
  if (activeLenis) {
    activeLenis.scrollTo(top, { immediate });
  } else if (typeof window !== "undefined") {
    window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
  }
}

export function SmoothScroll() {
  const pathname = usePathname();
  const locale = useLocale();
  const lenisRef = useRef<Lenis | null>(null);
  const prevLocaleRef = useRef(locale);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    let rafId = 0;

    const init = async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;

      const lenis = new LenisCtor({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        anchors: true,
        autoRaf: false,
      });

      lenisRef.current = lenis;
      activeLenis = lenis;

      const tick = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const timer = window.setTimeout(() => {
      void init();
    }, 600);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (activeLenis === lenisRef.current) activeLenis = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset residual scroll momentum cleanly on route changes (unless navigating to a #hash)
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (window.location.hash) {
      const target = document.querySelector<HTMLElement>(window.location.hash);
      if (target) {
        lenis.scrollTo(target, { offset: -96 });
        return;
      }
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  // Reset scroll to top immediately when switching language from the footer
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [locale]);

  return null;
}
