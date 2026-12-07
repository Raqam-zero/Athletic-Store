"use client";

import React, { useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import { Classic } from "@theme-toggles/react";
import "@theme-toggles/react/styles/classic.css";
import { useThemeStore } from "@/store/useThemeStore";

interface ThemeToggleProps {
  className?: string;
  duration?: number;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
  };
};

export function ThemeToggle({ className, duration = 450 }: ThemeToggleProps) {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const isDark = theme === "dark";

  const handleToggle = useCallback(async () => {
    const nextTheme = isDark ? "light" : "dark";
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as DocumentWithViewTransition;

    if (!doc.startViewTransition || prefersReduced || !wrapRef.current) {
      setTheme(nextTheme);
      return;
    }

    const { top, left, width, height } =
      wrapRef.current.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    try {
      await transition.ready;
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch {
      // Fallback safely if transition is interrupted
    }
  }, [duration, isDark, setTheme]);

  return (
    <span
      ref={wrapRef}
      style={{ display: "inline-flex", alignItems: "center" }}
    >
      <Classic
        toggled={isDark}
        duration={duration}
        onClick={handleToggle}
        className={className}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      />
    </span>
  );
}
