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
    // on any page navigation or language switch (replayKey > 0), replay all visible text reveals
    // right as the left-to-right solid curtain peels open.
    const animateVisibleNow = replayKey > 0;
    let cleanupMain: (() => void) | null = null;
    let cleanupFooter: (() => void) | null = null;
    let startTimer: number | null = null;

    const runReveal = () => {
      cleanupMain = setupOrraTextReveal(mainEl, { animateVisibleNow });
      if (footerWrapRef.current && scope === "locale" && replayKey > 0) {
        cleanupFooter = setupOrraTextReveal(footerWrapRef.current, {
          animateVisibleNow: true,
        });
      }
    };

    if (animateVisibleNow) {
      startTimer = window.setTimeout(runReveal, 160);
    } else {
      startTimer = window.requestAnimationFrame(runReveal);
    }

    return () => {
      if (startTimer !== null) {
        if (animateVisibleNow) window.clearTimeout(startTimer);
        else window.cancelAnimationFrame(startTimer);
      }
      cleanupMain?.();
      cleanupFooter?.();
    };
  }, [pathname, locale, replayKey, scope]);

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
    <div className="orra-locale-shell">
      {header}
      <main
        ref={mainRef}
        data-transition-phase={phase}
        className="orra-page-stage"
      >
        {children}
      </main>
      <div ref={footerWrapRef}>{footer}</div>
    </div>
  );
}
