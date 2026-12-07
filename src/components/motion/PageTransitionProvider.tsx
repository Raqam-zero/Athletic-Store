"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/config";
import { restoreAllTextAnimations } from "./textRevealEngine";

export type TransitionPhase = "idle" | "exiting" | "entering";
export type TransitionScope = "route" | "locale";

interface PageTransitionContextValue {
  phase: TransitionPhase;
  scope: TransitionScope;
  replayKey: number;
  navigateWithTransition: (href: string) => void;
  switchLocaleWithTransition: (
    nextLocale: Locale,
    commitLocale: () => Promise<void>
  ) => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  phase: "idle",
  scope: "route",
  replayKey: 0,
  navigateWithTransition: () => {},
  switchLocaleWithTransition: () => {},
});

const EXIT_DURATION_MS = 210;
const ENTER_DURATION_MS = 520;
const SAFETY_TIMEOUT_MS = 1800;

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale() as Locale;

  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [scope, setScope] = useState<TransitionScope>("route");
  const [replayKey, setReplayKey] = useState(0);

  const prevPathnameRef = useRef(pathname);
  const prevLocaleRef = useRef(locale);
  const pendingLocaleRef = useRef<Locale | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterTimerRef.current) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const beginEnterPhase = useCallback(
    (nextScope: TransitionScope) => {
      clearTimers();
      setScope(nextScope);
      setPhase("entering");
      setReplayKey((k) => k + 1);

      enterTimerRef.current = window.setTimeout(() => {
        setPhase("idle");
      }, ENTER_DURATION_MS);
    },
    [clearTimers]
  );

  const navigateWithTransition = useCallback(
    (href: string) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) {
        router.push(href);
        return;
      }

      clearTimers();
      restoreAllTextAnimations();
      setScope("route");
      setPhase("exiting");

      exitTimerRef.current = window.setTimeout(() => {
        router.push(href);
      }, EXIT_DURATION_MS);

      // Failsafe so the page can never remain hidden if navigation is cancelled
      safetyTimerRef.current = window.setTimeout(() => {
        beginEnterPhase("route");
      }, SAFETY_TIMEOUT_MS);
    },
    [router, clearTimers, beginEnterPhase]
  );

  const switchLocaleWithTransition = useCallback(
    (nextLocale: Locale, commitLocale: () => Promise<void>) => {
      if (nextLocale === locale) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) {
        void commitLocale();
        return;
      }

      clearTimers();
      restoreAllTextAnimations();
      pendingLocaleRef.current = nextLocale;
      setScope("locale");
      setPhase("exiting");

      exitTimerRef.current = window.setTimeout(() => {
        void commitLocale();
      }, EXIT_DURATION_MS);

      // Failsafe in case locale refresh takes longer or fails
      safetyTimerRef.current = window.setTimeout(() => {
        pendingLocaleRef.current = null;
        beginEnterPhase("locale");
      }, SAFETY_TIMEOUT_MS);
    },
    [locale, clearTimers, beginEnterPhase]
  );

  // Trigger entering phase whenever route pathname updates (clicks + browser back/forward)
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const frame = window.requestAnimationFrame(() => {
      beginEnterPhase("route");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, beginEnterPhase]);

  // Trigger entering phase once the new locale's messages are committed by Next.js
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    pendingLocaleRef.current = null;

    const frame = window.requestAnimationFrame(() => {
      beginEnterPhase("locale");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [locale, beginEnterPhase]);

  // Intercept internal <a> clicks globally so every Next.js <Link> plays the transition
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.closest("[data-no-page-transition]")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      // Ignore clicking the exact same page (or same page with only a hash jump)
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      e.preventDefault();
      navigateWithTransition(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
    };
  }, [navigateWithTransition]);

  // Clean up timers on unmount
  useEffect(() => clearTimers, [clearTimers]);

  const value = useMemo<PageTransitionContextValue>(
    () => ({
      phase,
      scope,
      replayKey,
      navigateWithTransition,
      switchLocaleWithTransition,
    }),
    [phase, scope, replayKey, navigateWithTransition, switchLocaleWithTransition]
  );

  return (
    <PageTransitionContext.Provider value={value}>
      {/* Sleek editorial hairline indicator during page or language transitions */}
      <div
        aria-hidden="true"
        className={`orra-progress-bar ${
          phase === "exiting"
            ? "orra-progress-exiting"
            : phase === "entering"
              ? "orra-progress-entering"
              : ""
        }`}
      />
      {children}
    </PageTransitionContext.Provider>
  );
}
