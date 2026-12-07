"use client";

import React, { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { usePageTransition } from "@/components/motion/PageTransitionProvider";
import { setupOrraTextReveal } from "@/components/motion/textRevealEngine";

const BARE_ROUTES = ["/login"];

interface StorefrontChromeProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export function StorefrontChrome({
  header,
  footer,
  children,
}: StorefrontChromeProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const { phase, scope, replayKey } = usePageTransition();
  const mainRef = useRef<HTMLElement | null>(null);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  const isBare = BARE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // Trigger Orra Street masked word-by-word text reveals on mount, route switch, and locale change
  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    // On initial cold load (replayKey === 0), keep above-the-fold text instant for 100/100 LCP;
    // on any page navigation or language switch (replayKey > 0), replay all visible text reveals.
    const animateVisibleNow = replayKey > 0;
    let cleanupMain: (() => void) | null = null;
    let cleanupFooter: (() => void) | null = null;

    const raf = window.requestAnimationFrame(() => {
      cleanupMain = setupOrraTextReveal(mainEl, { animateVisibleNow });
      if (footerWrapRef.current && scope === "locale" && replayKey > 0) {
        cleanupFooter = setupOrraTextReveal(footerWrapRef.current, {
          animateVisibleNow: true,
        });
      }
    });

    return () => {
      window.cancelAnimationFrame(raf);
      cleanupMain?.();
      cleanupFooter?.();
    };
  }, [pathname, locale, replayKey, scope]);

  const shellPhase = scope === "locale" ? phase : "idle";
  const mainPhase = scope === "locale" ? "idle" : phase;

  if (isBare) {
    return (
      <main
        ref={mainRef}
        data-transition-phase={phase}
        className="orra-page-stage min-h-screen"
      >
        {children}
      </main>
    );
  }

  return (
    <div data-transition-phase={shellPhase} className="orra-locale-shell">
      {header}
      <main
        ref={mainRef}
        data-transition-phase={mainPhase}
        className="orra-page-stage"
      >
        {children}
      </main>
      <div ref={footerWrapRef}>{footer}</div>
    </div>
  );
}
