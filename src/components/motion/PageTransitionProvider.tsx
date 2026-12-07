"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/config";
import { restoreAllTextAnimations } from "./textRevealEngine";

export type TransitionPhase = "idle" | "transitioning";
export type TransitionScope = "route" | "locale";

interface PageTransitionContextValue {
  phase: TransitionPhase;
  scope: TransitionScope;
  replayKey: number;
  introRunId: number;
  isLocaleDataPending: boolean;
  navigateWithTransition: (href: string) => void;
  switchLocaleWithTransition: (
    nextLocale: Locale,
    commitLocale: () => Promise<boolean>
  ) => void;
  notifyIntroComplete: (wasLocaleSwitch: boolean) => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  phase: "idle",
  scope: "route",
  replayKey: 0,
  introRunId: 0,
  isLocaleDataPending: false,
  navigateWithTransition: () => {},
  switchLocaleWithTransition: () => {},
  notifyIntroComplete: () => {},
});

interface ViewTransitionHandle {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
}

type DocumentWithVT = Document & {
  startViewTransition?: (
    updateCallback: () => void | Promise<void>
  ) => ViewTransitionHandle;
};

const VT_COMMIT_TIMEOUT_MS = 2500;
const FALLBACK_WIPE_MS = 620;
const LOCALE_DB_SAFETY_TIMEOUT_MS = 12000;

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
  const [introRunId, setIntroRunId] = useState(0);
  const [pendingLocale, setPendingLocale] = useState<Locale | null>(null);

  const prevPathnameRef = useRef(pathname);
  const prevLocaleRef = useRef(locale);
  const vtResolveRef = useRef<(() => void) | null>(null);
  const vtTimeoutRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const localeSafetyTimerRef = useRef<number | null>(null);

  const releasePendingViewTransition = useCallback(() => {
    if (vtTimeoutRef.current) {
      window.clearTimeout(vtTimeoutRef.current);
      vtTimeoutRef.current = null;
    }
    if (vtResolveRef.current) {
      const resolve = vtResolveRef.current;
      vtResolveRef.current = null;
      resolve();
    }
  }, []);

  const clearLocaleSafetyTimer = useCallback(() => {
    if (localeSafetyTimerRef.current) {
      window.clearTimeout(localeSafetyTimerRef.current);
      localeSafetyTimerRef.current = null;
    }
  }, []);

  const runFallbackWipe = useCallback((nextScope: TransitionScope) => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    setScope(nextScope);
    setPhase("transitioning");
    setReplayKey((k) => k + 1);
    fallbackTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
      fallbackTimerRef.current = null;
    }, FALLBACK_WIPE_MS);
  }, []);

  /**
   * Executes the exact Orra-Street 142deg View Transition wipe for route navigation.
   */
  const runViewTransition = useCallback(
    (nextScope: TransitionScope, performUpdate: () => void | Promise<void>) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      restoreAllTextAnimations();
      releasePendingViewTransition();

      if (reduced) {
        void performUpdate();
        return;
      }

      const doc = document as DocumentWithVT;
      if (typeof doc.startViewTransition !== "function") {
        setScope(nextScope);
        void performUpdate();
        return;
      }

      setScope(nextScope);
      setPhase("transitioning");
      document.documentElement.classList.add("orra-vt-active");

      const transition = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            vtResolveRef.current = resolve;
            vtTimeoutRef.current = window.setTimeout(() => {
              releasePendingViewTransition();
            }, VT_COMMIT_TIMEOUT_MS);

            void Promise.resolve(performUpdate()).catch(() => {
              releasePendingViewTransition();
            });
          })
      );

      transition.ready
        .then(() => {
          setReplayKey((k) => k + 1);
        })
        .catch(() => {
          // Ignore skipped/aborted transitions
        });

      transition.finished
        .catch(() => {
          // Ignore skipped/aborted transitions
        })
        .finally(() => {
          document.documentElement.classList.remove("orra-vt-active");
          setPhase("idle");
        });
    },
    [releasePendingViewTransition]
  );

  const navigateWithTransition = useCallback(
    (href: string) => {
      runViewTransition("route", () => {
        router.push(href);
      });
    },
    [router, runViewTransition]
  );

  /**
   * Switching language shows the centered Brand Intro Preloader and holds it
   * until the server action + router.refresh() finishes loading translated DB data.
   */
  const switchLocaleWithTransition = useCallback(
    (nextLocale: Locale, commitLocale: () => Promise<boolean>) => {
      if (nextLocale === locale) return;

      restoreAllTextAnimations();
      releasePendingViewTransition();
      clearLocaleSafetyTimer();

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) {
        void commitLocale();
        return;
      }

      setScope("locale");
      setPendingLocale(nextLocale);
      setIntroRunId((id) => id + 1);

      localeSafetyTimerRef.current = window.setTimeout(() => {
        setPendingLocale(null);
      }, LOCALE_DB_SAFETY_TIMEOUT_MS);

      void commitLocale()
        .then((ok) => {
          if (!ok) {
            clearLocaleSafetyTimer();
            setPendingLocale(null);
          }
        })
        .catch(() => {
          clearLocaleSafetyTimer();
          setPendingLocale(null);
        });
    },
    [locale, releasePendingViewTransition, clearLocaleSafetyTimer]
  );

  const notifyIntroComplete = useCallback((wasLocaleSwitch: boolean) => {
    if (wasLocaleSwitch) {
      setReplayKey((k) => k + 1);
    }
  }, []);

  // Release the View Transition snapshot synchronously right as the new route commits
  useLayoutEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    if (vtResolveRef.current) {
      releasePendingViewTransition();
    } else {
      const frame = window.requestAnimationFrame(() => {
        runFallbackWipe("route");
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [pathname, releasePendingViewTransition, runFallbackWipe]);

  // Sync html lang/dir & scroll to top as soon as the new locale's DB data commits to the DOM
  useLayoutEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;

    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    window.scrollTo({ top: 0, behavior: "instant" });
    clearLocaleSafetyTimer();

    // Release BrandIntroPreloader hold on the next microtask/frame so React doesn't complain
    const releaseTimer = window.setTimeout(() => {
      setPendingLocale((current) => (current === locale ? null : current));
    }, 0);

    return () => window.clearTimeout(releaseTimer);
  }, [locale, clearLocaleSafetyTimer]);

  // Intercept internal <a> clicks globally so every Next.js <Link> triggers the 142deg wipe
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

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove("orra-vt-active");
      releasePendingViewTransition();
      clearLocaleSafetyTimer();
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, [releasePendingViewTransition, clearLocaleSafetyTimer]);

  const isLocaleDataPending = pendingLocale !== null && pendingLocale !== locale;

  const value = useMemo<PageTransitionContextValue>(
    () => ({
      phase,
      scope,
      replayKey,
      introRunId,
      isLocaleDataPending,
      navigateWithTransition,
      switchLocaleWithTransition,
      notifyIntroComplete,
    }),
    [
      phase,
      scope,
      replayKey,
      introRunId,
      isLocaleDataPending,
      navigateWithTransition,
      switchLocaleWithTransition,
      notifyIntroComplete,
    ]
  );

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
    </PageTransitionContext.Provider>
  );
}
