"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";

interface MaskedTextProps {
  text: string;
  direction?: "down" | "up";
  replayKey: string | number;
  /**
   * When true, skip animating on initial mount so above-the-fold Hero LCP
   * stays instant on cold page load, and animate on subsequent replayKey changes.
   */
  skipInitial?: boolean;
  delayMs?: number;
}

const EASE_OUT_EXPO = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Declarative React version of the Orra Street masked word-by-word slide animation.
 * Ideal for stateful text (such as HeroSlider headlines/subtitles) so React owns
 * the spans directly with zero DOM mutation conflicts.
 */
export function MaskedText({
  text,
  direction = "down",
  replayKey,
  skipInitial = false,
  delayMs = 0,
}: MaskedTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const hasMountedRef = useRef(false);

  const tokens = useMemo(() => text.split(/(\s+)/).filter(Boolean), [text]);

  useLayoutEffect(() => {
    const isInitial = !hasMountedRef.current;
    hasMountedRef.current = true;

    if (isInitial && skipInitial) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    const words = Array.from(
      container.querySelectorAll<HTMLElement>("[data-masked-word]")
    );
    if (words.length === 0) return;

    const isDown = direction === "down";
    const fromY = isDown ? "-112%" : "112%";
    const duration = isDown ? 640 : 560;
    const maxStagger = isDown ? 320 : 240;
    const step =
      words.length > 1
        ? Math.min(isDown ? 42 : 20, maxStagger / (words.length - 1))
        : 0;

    const anims = words.map((word, idx) =>
      word.animate(
        [
          { transform: `translateY(${fromY})` },
          { transform: "translateY(0%)" },
        ],
        {
          duration,
          delay: delayMs + Math.round(idx * step),
          easing: EASE_OUT_EXPO,
          fill: "both",
        }
      )
    );

    return () => {
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // ignore
        }
      });
    };
  }, [replayKey, text, direction, skipInitial, delayMs]);

  return (
    <span ref={containerRef} className="inline">
      {tokens.map((token, idx) =>
        /^\s+$/.test(token) ? (
          <React.Fragment key={`sp-${idx}`}>{token}</React.Fragment>
        ) : (
          <span
            key={`w-${idx}`}
            className="inline-block overflow-hidden align-top pb-[0.14em] -mb-[0.14em] pt-[0.04em] -mt-[0.04em] pe-[0.04em] -me-[0.04em]"
          >
            <span
              data-masked-word
              className="inline-block will-change-transform origin-bottom-left rtl:origin-bottom-right"
            >
              {token}
            </span>
          </span>
        )
      )}
    </span>
  );
}
