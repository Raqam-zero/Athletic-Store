"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePageTransition } from "./PageTransitionProvider";

type IntroStage = "reveal" | "fly" | "handoff" | "done";

const LETTERS = ["c", "h", "a", "l", "k", "."] as const;

const REVEAL_HOLD_MS = 680;
const FLY_DURATION_MS = 820;
const HANDOFF_FADE_MS = 160;
const INITIAL_LOAD_SAFETY_MS = 10000;

interface FlyTargetStyle {
  transform: string;
  color: string;
}

interface BrandIntroSessionProps {
  isLocaleSwitch: boolean;
  isLocaleDataPending: boolean;
  onFlyStart: (wasLocaleSwitch: boolean) => void;
}

function BrandIntroSession({
  isLocaleSwitch,
  isLocaleDataPending,
  onFlyStart,
}: BrandIntroSessionProps) {
  const [stage, setStage] = useState<IntroStage>("reveal");
  const [minRevealDone, setMinRevealDone] = useState(false);
  const [initialResourcesReady, setInitialResourcesReady] =
    useState(isLocaleSwitch);
  const [flyStyle, setFlyStyle] = useState<FlyTargetStyle | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const hasStartedFlyRef = useRef(false);

  const isDone = stage === "done";

  // Keep real header logo hidden while the centered logo reveals & glides to its slot
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove(
        "chalk-intro-active",
        "chalk-intro-handoff"
      );
      return;
    }

    document.documentElement.classList.add("chalk-intro-active");
    return () => {
      document.documentElement.classList.remove(
        "chalk-intro-active",
        "chalk-intro-handoff"
      );
    };
  }, []);

  // Keep body overflow stable until intro finishes so the 10px scrollbar never shifts viewport width mid-flight
  useEffect(() => {
    if (isDone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isDone]);

  // Gate 1: Minimum letter-by-letter reveal time (or immediate skip on reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const immediate = window.setTimeout(() => {
        document.documentElement.classList.remove("chalk-intro-active");
        setStage("done");
        onFlyStart(isLocaleSwitch);
      }, 0);
      return () => window.clearTimeout(immediate);
    }

    const timer = window.setTimeout(() => {
      setMinRevealDone(true);
    }, REVEAL_HOLD_MS);

    return () => window.clearTimeout(timer);
  }, [isLocaleSwitch, onFlyStart]);

  // Gate 2 (initial load / full refresh): Wait until page/DB data & fonts are loaded
  useEffect(() => {
    if (isLocaleSwitch) return;

    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setInitialResourcesReady(true);
    };

    const waitForFontsAndPaint = () => {
      const fontsPromise =
        document.fonts && "ready" in document.fonts
          ? Promise.race([
              document.fonts.ready,
              new Promise<void>((res) => window.setTimeout(res, 1200)),
            ])
          : Promise.resolve();

      void fontsPromise.then(() => {
        if (cancelled) return;
        const waitForDom = () => {
          if (cancelled) return;
          const mainHasContent =
            (document.querySelector("main")?.childElementCount ?? 0) > 0;
          const logoReady = Boolean(
            document.querySelector("[data-header-logo]")
          );
          if (mainHasContent && logoReady) {
            markReady();
          } else {
            window.requestAnimationFrame(waitForDom);
          }
        };
        window.requestAnimationFrame(waitForDom);
      });
    };

    const safety = window.setTimeout(markReady, INITIAL_LOAD_SAFETY_MS);

    if (document.readyState === "complete") {
      waitForFontsAndPaint();
    } else {
      window.addEventListener("load", waitForFontsAndPaint, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
      window.removeEventListener("load", waitForFontsAndPaint);
    };
  }, [isLocaleSwitch]);

  // Ready to fly ONLY when minimum reveal finished AND all DB/page data has committed
  const canFly =
    stage === "reveal" &&
    minRevealDone &&
    initialResourcesReady &&
    !isLocaleDataPending;

  useEffect(() => {
    if (!canFly || hasStartedFlyRef.current) return;
    hasStartedFlyRef.current = true;

    let raf1 = 0;
    let raf2 = 0;

    // Wait 2 frames after DB/locale commit so target header logo has its final LTR/RTL rect
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const flyingEl = logoRef.current;
        const targetEl =
          document.querySelector<HTMLElement>("[data-header-logo]");

        if (flyingEl && targetEl) {
          const fromRect = flyingEl.getBoundingClientRect();
          const toRect = targetEl.getBoundingClientRect();

          if (fromRect.width > 0 && toRect.width > 0) {
            const scale = toRect.width / fromRect.width;
            const dx =
              toRect.left +
              toRect.width / 2 -
              (fromRect.left + fromRect.width / 2);
            const dy =
              toRect.top +
              toRect.height / 2 -
              (fromRect.top + fromRect.height / 2);
            const targetColor = window.getComputedStyle(targetEl).color;

            setFlyStyle({
              transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
              color: targetColor,
            });
          }
        }

        // Trigger locale text reveals now while backdrop begins dissolving (never after landing!)
        onFlyStart(isLocaleSwitch);
        setStage("fly");
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [canFly, isLocaleSwitch, onFlyStart]);

  // Stage 2 -> Stage 3: snap real header logo to opacity 1 instantly underneath, then dissolve flying copy
  useEffect(() => {
    if (stage !== "fly") return;

    let handoffTimer: number | null = null;
    let rafId = 0;

    handoffTimer = window.setTimeout(() => {
      document.documentElement.classList.add("chalk-intro-handoff");
      document.documentElement.classList.remove("chalk-intro-active");
      rafId = window.requestAnimationFrame(() => {
        setStage("handoff");
      });
    }, FLY_DURATION_MS);

    return () => {
      if (handoffTimer) window.clearTimeout(handoffTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [stage]);

  // Stage 3 -> Stage 4: remove overlay & handoff class cleanly after flying copy dissolves out
  useEffect(() => {
    if (stage !== "handoff") return;

    const doneTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("chalk-intro-handoff");
      setStage("done");
    }, HANDOFF_FADE_MS + 20);

    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [stage]);

  if (stage === "done") return null;

  const isFlyingOrHandoff = stage === "fly" || stage === "handoff";
  const isHandoff = stage === "handoff";
  const isWaitingForData =
    stage === "reveal" &&
    minRevealDone &&
    (!initialResourcesReady || isLocaleDataPending);

  return (
    <div
      aria-hidden="true"
      data-intro-stage={stage}
      data-intro-waiting={isWaitingForData ? "true" : "false"}
      className={`chalk-intro-overlay fixed inset-0 z-[200] flex items-center justify-center ${
        isFlyingOrHandoff ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Solid canvas backdrop that dissolves gradually as the logo flies home */}
      <div
        className={`chalk-intro-backdrop absolute inset-0 bg-canvas transition-opacity duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFlyingOrHandoff ? "opacity-0 delay-[50ms]" : "opacity-100"
        }`}
      />

      {/* Exact header wordmark starting large & centered, gliding smoothly to exact header position & scale */}
      <div
        ref={logoRef}
        dir="ltr"
        className="chalk-intro-logo relative z-[2] inline-flex items-baseline text-[clamp(56px,8.5vw,108px)] font-bold leading-none text-fg select-none will-change-transform origin-center"
        style={
          isFlyingOrHandoff && flyStyle
            ? {
                transform: flyStyle.transform,
                color: flyStyle.color,
                opacity: isHandoff ? 0 : 1,
                transition: isHandoff
                  ? `opacity ${HANDOFF_FADE_MS}ms ease-out`
                  : `transform ${FLY_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1), color ${Math.round(
                      FLY_DURATION_MS * 0.72
                    )}ms ease`,
              }
            : {
                transform: "translate3d(0, 0, 0) scale(1)",
                opacity: 1,
              }
        }
      >
        {LETTERS.map((char, idx) => {
          const isDot = char === ".";
          return (
            <span
              key={`${char}-${idx}`}
              className={`inline-block overflow-hidden align-baseline ${
                idx < LETTERS.length - 1 ? "mr-[-0.06em]" : ""
              }`}
            >
              <span
                className={`chalk-intro-char inline-block will-change-transform ${
                  isDot && isWaitingForData ? "chalk-intro-waiting-dot" : ""
                }`}
                style={
                  {
                    "--char-index": idx,
                  } as React.CSSProperties
                }
              >
                {char}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Shows on initial page load / full refresh AND whenever the user switches language,
 * staying smoothly on screen until the DB data finishes loading before flying `chalk.`
 * directly into its exact header slot with a zero-flicker crossfade handoff.
 */
export function BrandIntroPreloader() {
  const { introRunId, isLocaleDataPending, notifyIntroFlyStart } =
    usePageTransition();

  return (
    <BrandIntroSession
      key={introRunId}
      isLocaleSwitch={introRunId > 0}
      isLocaleDataPending={isLocaleDataPending}
      onFlyStart={notifyIntroFlyStart}
    />
  );
}
