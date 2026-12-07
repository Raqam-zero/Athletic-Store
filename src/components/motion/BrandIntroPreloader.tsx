"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePageTransition } from "./PageTransitionProvider";

type IntroStage = "reveal" | "fly" | "done";

const LETTERS = ["c", "h", "a", "l", "k", "."] as const;

const REVEAL_HOLD_MS = 680;
const FLY_DURATION_MS = 820;
const INITIAL_LOAD_SAFETY_MS = 10000;

interface FlyTargetStyle {
  transform: string;
  color: string;
}

interface BrandIntroSessionProps {
  isLocaleSwitch: boolean;
  isLocaleDataPending: boolean;
  onComplete: (wasLocaleSwitch: boolean) => void;
}

function BrandIntroSession({
  isLocaleSwitch,
  isLocaleDataPending,
  onComplete,
}: BrandIntroSessionProps) {
  const [stage, setStage] = useState<IntroStage>("reveal");
  const [minRevealDone, setMinRevealDone] = useState(false);
  const [initialResourcesReady, setInitialResourcesReady] =
    useState(isLocaleSwitch);
  const [flyStyle, setFlyStyle] = useState<FlyTargetStyle | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const hasStartedFlyRef = useRef(false);

  // Keep real header logo hidden until the flying logo lands in its exact slot
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("chalk-intro-active");
      return;
    }

    document.documentElement.classList.add("chalk-intro-active");
    return () => {
      document.documentElement.classList.remove("chalk-intro-active");
    };
  }, []);

  // Lock body scroll while preloader covers the viewport
  useEffect(() => {
    if (stage !== "reveal") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [stage]);

  // Gate 1: Minimum letter-by-letter reveal time (or immediate skip on reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const immediate = window.setTimeout(() => {
        document.documentElement.classList.remove("chalk-intro-active");
        setStage("done");
        onComplete(isLocaleSwitch);
      }, 0);
      return () => window.clearTimeout(immediate);
    }

    const timer = window.setTimeout(() => {
      setMinRevealDone(true);
    }, REVEAL_HOLD_MS);

    return () => window.clearTimeout(timer);
  }, [isLocaleSwitch, onComplete]);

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
        // Wait for header target + main content to be mounted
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

  // Ready to fly ONLY when:
  // - Minimum reveal finished, AND
  // - On initial load: document + DB-rendered content + fonts are loaded, AND
  // - On language change: new locale DB data has loaded and committed to the DOM.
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

    // Wait 2 animation frames after DB/locale commit so target header logo has its final LTR/RTL rect
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const flyingEl = logoRef.current;
        const targetEl =
          document.querySelector<HTMLElement>("[data-header-logo]");

        if (flyingEl && targetEl) {
          const fromRect = flyingEl.getBoundingClientRect();
          const toRect = targetEl.getBoundingClientRect();

          if (fromRect.width > 0 && toRect.width > 0) {
            const fromFontSize = parseFloat(
              window.getComputedStyle(flyingEl).fontSize || "96"
            );
            const toFontSize = parseFloat(
              window.getComputedStyle(targetEl).fontSize || "28"
            );
            const scale =
              fromFontSize > 0
                ? toFontSize / fromFontSize
                : toRect.width / fromRect.width;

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

        setStage("fly");
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [canFly]);

  // Stage 2 -> Stage 3: hand off seamlessly to real header logo once flight finishes
  useEffect(() => {
    if (stage !== "fly") return;

    const doneTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("chalk-intro-active");
      setStage("done");
      onComplete(isLocaleSwitch);
    }, FLY_DURATION_MS + 25);

    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [stage, isLocaleSwitch, onComplete]);

  if (stage === "done") return null;

  const isFlying = stage === "fly";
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
        isFlying ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Solid canvas backdrop that dissolves gradually once DB data is ready and logo flies home */}
      <div
        className={`chalk-intro-backdrop absolute inset-0 bg-canvas transition-opacity duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFlying ? "opacity-0 delay-[60ms]" : "opacity-100"
        }`}
      />

      {/* Exact header wordmark starting large & centered, gliding smoothly to exact header position & scale */}
      <div
        ref={logoRef}
        dir="ltr"
        className="chalk-intro-logo relative z-[2] inline-flex items-baseline text-[clamp(56px,8.5vw,108px)] font-bold leading-none text-fg select-none will-change-transform origin-center"
        style={
          isFlying && flyStyle
            ? {
                transform: flyStyle.transform,
                color: flyStyle.color,
                transition: `transform ${FLY_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1), color ${Math.round(
                  FLY_DURATION_MS * 0.72
                )}ms ease`,
              }
            : {
                transform: "translate3d(0, 0, 0) scale(1)",
              }
        }
      >
        {LETTERS.map((char, idx) => {
          const isDot = char === ".";
          return (
            <span
              key={`${char}-${idx}`}
              className={`inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em] pt-[0.04em] -mt-[0.04em] ${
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
 * directly into its exact header slot.
 */
export function BrandIntroPreloader() {
  const { introRunId, isLocaleDataPending, notifyIntroComplete } =
    usePageTransition();

  return (
    <BrandIntroSession
      key={introRunId}
      isLocaleSwitch={introRunId > 0}
      isLocaleDataPending={isLocaleDataPending}
      onComplete={notifyIntroComplete}
    />
  );
}
