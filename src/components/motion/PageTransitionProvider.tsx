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

export type TransitionPhase = "idle" | "exiting" | "covered" | "entering";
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

const STRIP_COUNT = 5;
const STRIPS = Array.from({ length: STRIP_COUNT }, (_, i) => i);

// Cover (solid in): 45ms stagger × 4 + 380ms duration = 560ms total
// Commit route/locale at 440ms so Next.js swaps right as the screen hits 100% solid
const COVER_COMMIT_DELAY_MS = 440;
const COVER_COMPLETE_MS = 560;
// Reveal (solid out, one-by-one left -> right with rotate): 65ms stagger × 4 + 540ms = 800ms
const REVEAL_TOTAL_MS = 840;
const SAFETY_TIMEOUT_MS = 2600;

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
  const phaseRef = useRef<TransitionPhase>("idle");
  const coverReadyAtRef = useRef<number>(0);
  const commitTimerRef = useRef<number | null>(null);
  const coveredTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);
  const waitRevealTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const updatePhase = useCallback((next: TransitionPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (commitTimerRef.current) {
      window.clearTimeout(commitTimerRef.current);
      commitTimerRef.current = null;
    }
    if (coveredTimerRef.current) {
      window.clearTimeout(coveredTimerRef.current);
      coveredTimerRef.current = null;
    }
    if (enterTimerRef.current) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    if (waitRevealTimerRef.current) {
      window.clearTimeout(waitRevealTimerRef.current);
      waitRevealTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const startRevealPhase = useCallback(
    (nextScope: TransitionScope) => {
      clearTimers();
      setScope(nextScope);
      updatePhase("entering");
      setReplayKey((k) => k + 1);

      enterTimerRef.current = window.setTimeout(() => {
        updatePhase("idle");
      }, REVEAL_TOTAL_MS);
    },
    [clearTimers, updatePhase]
  );

  /**
   * Ensures the solid cover has finished closing before starting the left-to-right
   * rotating strip reveal so the user always sees a crisp solid-to-reveal transition.
   */
  const scheduleRevealAfterCover = useCallback(
    (nextScope: TransitionScope) => {
      const remainingMs = Math.max(0, coverReadyAtRef.current - performance.now());
      if (remainingMs <= 16) {
        window.requestAnimationFrame(() => startRevealPhase(nextScope));
        return;
      }
      if (waitRevealTimerRef.current) {
        window.clearTimeout(waitRevealTimerRef.current);
      }
      waitRevealTimerRef.current = window.setTimeout(() => {
        startRevealPhase(nextScope);
      }, remainingMs);
    },
    [startRevealPhase]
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
      updatePhase("exiting");
      coverReadyAtRef.current = performance.now() + COVER_COMPLETE_MS;

      commitTimerRef.current = window.setTimeout(() => {
        router.push(href);
      }, COVER_COMMIT_DELAY_MS);

      coveredTimerRef.current = window.setTimeout(() => {
        if (phaseRef.current === "exiting") {
          updatePhase("covered");
        }
      }, COVER_COMPLETE_MS);

      safetyTimerRef.current = window.setTimeout(() => {
        startRevealPhase("route");
      }, SAFETY_TIMEOUT_MS);
    },
    [router, clearTimers, updatePhase, startRevealPhase]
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
      setScope("locale");
      updatePhase("exiting");
      coverReadyAtRef.current = performance.now() + COVER_COMPLETE_MS;

      commitTimerRef.current = window.setTimeout(() => {
        void commitLocale();
      }, COVER_COMMIT_DELAY_MS);

      coveredTimerRef.current = window.setTimeout(() => {
        if (phaseRef.current === "exiting") {
          updatePhase("covered");
        }
      }, COVER_COMPLETE_MS);

      safetyTimerRef.current = window.setTimeout(() => {
        startRevealPhase("locale");
      }, SAFETY_TIMEOUT_MS);
    },
    [locale, clearTimers, updatePhase, startRevealPhase]
  );

  // Trigger left-to-right rotating solid-to-reveal whenever pathname updates
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    if (phaseRef.current === "exiting" || phaseRef.current === "covered") {
      scheduleRevealAfterCover("route");
    } else {
      // Browser back/forward navigation without prior click exit
      const frame = window.requestAnimationFrame(() => {
        startRevealPhase("route");
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [pathname, scheduleRevealAfterCover, startRevealPhase]);

  // Trigger left-to-right rotating solid-to-reveal once new locale commits
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;

    if (phaseRef.current === "exiting" || phaseRef.current === "covered") {
      scheduleRevealAfterCover("locale");
    } else {
      const frame = window.requestAnimationFrame(() => {
        startRevealPhase("locale");
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [locale, scheduleRevealAfterCover, startRevealPhase]);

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
      {children}

      {/* Solid-to-reveal 5-column staggered left-to-right rotating curtain */}
      {phase !== "idle" && (
        <div
          dir="ltr"
          aria-hidden="true"
          data-curtain-phase={phase}
          className="orra-curtain-overlay"
        >
          {STRIPS.map((index) => (
            <div key={index} className="orra-curtain-col">
              <div
                className="orra-curtain-strip"
                style={
                  {
                    "--strip-index": index,
                  } as React.CSSProperties
                }
              />
            </div>
          ))}
        </div>
      )}
    </PageTransitionContext.Provider>
  );
}
