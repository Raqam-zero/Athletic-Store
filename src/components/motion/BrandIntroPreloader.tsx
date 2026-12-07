"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

type IntroStage = "reveal" | "fly" | "done";

const LETTERS = ["c", "h", "a", "l", "k", "."] as const;

const REVEAL_HOLD_MS = 680;
const FLY_DURATION_MS = 820;

interface FlyTargetStyle {
  transform: string;
  color: string;
}

/**
 * Full-refresh / first-visit intro preloader:
 * 1. Reveals the exact `chalk.` brand wordmark centered on screen with masked letter-by-letter text animation.
 * 2. Gradually fades out the solid canvas backdrop while gliding & scaling `chalk.` smoothly into
 *    the exact pixel position, size, and color of `[data-header-logo]` (top-left in LTR, top-right in RTL).
 * 3. Hands off seamlessly to the real header logo with zero jump, and never replays on SPA route/locale changes.
 */
export function BrandIntroPreloader() {
  const [stage, setStage] = useState<IntroStage>("reveal");
  const [flyStyle, setFlyStyle] = useState<FlyTargetStyle | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);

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

  // Stage 1 -> Stage 2: reveal centered chalk. then measure target & fly to header logo
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const immediate = window.setTimeout(() => setStage("done"), 0);
      return () => window.clearTimeout(immediate);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const flyTimer = window.setTimeout(() => {
      const flyingEl = logoRef.current;
      const targetEl = document.querySelector<HTMLElement>("[data-header-logo]");

      // Release scroll as soon as the backdrop begins dissolving
      document.body.style.overflow = prevOverflow;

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
    }, REVEAL_HOLD_MS);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(flyTimer);
    };
  }, []);

  // Stage 2 -> Stage 3: hand off seamlessly to real header logo once flight completes
  useEffect(() => {
    if (stage !== "fly") return;

    const doneTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("chalk-intro-active");
      setStage("done");
    }, FLY_DURATION_MS + 25);

    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [stage]);

  if (stage === "done") return null;

  const isFlying = stage === "fly";

  return (
    <div
      aria-hidden="true"
      data-intro-stage={stage}
      className={`chalk-intro-overlay fixed inset-0 z-[200] flex items-center justify-center ${
        isFlying ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Solid canvas backdrop that dissolves gradually as the logo flies home */}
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
        {LETTERS.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className={`inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em] pt-[0.04em] -mt-[0.04em] ${
              idx < LETTERS.length - 1 ? "mr-[-0.06em]" : ""
            }`}
          >
            <span
              className="chalk-intro-char inline-block will-change-transform"
              style={
                {
                  "--char-index": idx,
                } as React.CSSProperties
              }
            >
              {char}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
