"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { scrollWithLenis } from "./SmoothScroll";

// Initial static countdown (15d 04h 50m 22s) avoids SSR/CSR hydration mismatch
const INITIAL_SECONDS = 15 * 86400 + 4 * 3600 + 50 * 60 + 22;

const BAR_WIDTH = 60; // Exact Oryzo-style architectural tab width
const DESKTOP_BAR_HEIGHT = 248; // Tall enough for dot + rotated label + 4 countdown tiles
const MOBILE_BAR_HEIGHT = 100; // Exact Oryzo mobile height
const DESKTOP_PEEK_WIDTH = 14; // Visible strip when scrolled on desktop (60 - 46 = 14px)
const MOBILE_PEEK_WIDTH = 8; // Visible strip on mobile (60 - 52 = 8px)
const MOBILE_BREAKPOINT = 809; // Matches CHALK's max-[809px] mobile breakpoint
const TOP_EXPAND_THRESHOLD_PX = 8; // Expand full tab only at the top of the page
const DAMP_SPEED = 11; // Smooth exponential glide speed for horizontal retract/reveal

const BARE_ROUTES = ["/login"];

function formatParts(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [days, hours, minutes, seconds].map((n) => String(n).padStart(2, "0"));
}

function TabSaleCountdown() {
  const t = useTranslations("Announcement");
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = formatParts(remaining);

  return (
    <div
      aria-live="off"
      className="chalk-scroll-indicator__inner w-full h-full py-[14px] flex flex-col items-center justify-between pointer-events-none"
    >
      {/* Oryzo signature top dot */}
      <span
        aria-hidden="true"
        className="chalk-scroll-indicator__dot shrink-0 w-[6px] h-[6px] rounded-full"
      />

      {/* Rotated uppercase label — horizontal text rotated +/-90deg preserves Arabic ligatures cleanly */}
      <div className="relative w-full flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        <span className="chalk-scroll-indicator__label block whitespace-nowrap text-[10px] font-semibold tracking-[0.12em] rtl:tracking-normal uppercase leading-none ltr:rotate-90 rtl:-rotate-90">
          {t("saleStartsIn")}
        </span>
      </div>

      {/* Live ticking countdown tiles (centered in 60px -> 18px..42px, safely beyond the 14px retracted strip) */}
      <div className="flex flex-col items-center gap-[4px] shrink-0" dir="ltr">
        {parts.map((value, idx) => (
          <span
            key={idx}
            className="chalk-scroll-indicator__tile w-[24px] h-[19px] rounded-[3px] text-[10px] font-bold leading-none inline-flex items-center justify-center tabular-nums"
          >
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Oryzo.ai-inspired floating architectural custom scrollbar:
 *
 * - No full-height track and no rounded chrome: a single crisp rectangular tab
 *   pinned to the viewport end edge (`right: 0` in LTR, `left: 0` in RTL).
 * - During the initial BrandIntroPreloader, starts tucked off-screen and glides
 *   into view once the intro hands off to the page.
 * - At the top of the page (`scrollY <= 8` on desktop/tablet), expands fully to
 *   60px wide displaying the live CHALK sale countdown (dot + rotated label + tiles).
 * - As soon as the user scrolls down, smoothly retracts horizontally off the edge,
 *   leaving a sleek 14px solid thumb strip (8px × 100px on mobile) that tracks
 *   vertical scroll progress 1:1 from top to bottom.
 * - Supports 1:1 vertical dragging with Pointer Events synced directly to Lenis.
 */
export function CustomScrollbar() {
  const pathname = usePathname();
  const locale = useLocale();

  const barRef = useRef<HTMLDivElement | null>(null);

  const metricsRef = useRef({
    maxScroll: 0,
    usableTravel: 600,
    barHeight: DESKTOP_BAR_HEIGHT,
  });

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startY: 0,
    startScrollY: 0,
  });

  const isBare = BARE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  useEffect(() => {
    if (isBare) return;

    const bar = barRef.current;
    if (!bar) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const getDirSign = () =>
      document.documentElement.dir === "rtl" ? -1 : 1;

    const isIntroActive = () =>
      document.documentElement.classList.contains("chalk-intro-active");

    let dirSign = getDirSign();
    const initIsMobile = (window.innerWidth || 1280) <= MOBILE_BREAKPOINT;
    const initPeekWidth = initIsMobile ? MOBILE_PEEK_WIDTH : DESKTOP_PEEK_WIDTH;
    let currentX = isIntroActive()
      ? (BAR_WIDTH + 2) * dirSign
      : initIsMobile || window.scrollY > TOP_EXPAND_THRESHOLD_PX
        ? (BAR_WIDTH - initPeekWidth) * dirSign
        : 0;
    let lastTime = 0;
    let rafId = 0;
    let lastAriaPercent = -1;

    const renderFrame = (now: number) => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;

      const dt = lastTime > 0 ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      const nextDirSign = getDirSign();
      if (nextDirSign !== dirSign) {
        currentX = -currentX;
        dirSign = nextDirSign;
      }

      const viewportW = window.innerWidth || 1280;
      const viewportH = window.innerHeight || 900;
      const scrollH = document.documentElement.scrollHeight || viewportH;
      const maxScroll = Math.max(0, scrollH - viewportH);
      const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));

      if (maxScroll <= 8) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        return;
      }

      const isMobile = viewportW <= MOBILE_BREAKPOINT;
      const barHeight = isMobile
        ? MOBILE_BAR_HEIGHT
        : Math.min(DESKTOP_BAR_HEIGHT, Math.max(180, Math.floor(viewportH * 0.48)));
      const peekWidth = isMobile ? MOBILE_PEEK_WIDTH : DESKTOP_PEEK_WIDTH;
      const retractX = (BAR_WIDTH - peekWidth) * dirSign;
      const offscreenX = (BAR_WIDTH + 2) * dirSign;

      const progress = scrollY / maxScroll;
      const usableTravel = Math.max(1, viewportH - barHeight);
      const targetY = progress * usableTravel;

      const introRunning = isIntroActive();
      const isExpanded =
        !introRunning && !isMobile && scrollY <= TOP_EXPAND_THRESHOLD_PX;

      let targetX = retractX;
      if (introRunning) {
        targetX = offscreenX;
      } else if (isExpanded) {
        targetX = 0;
      }

      if (prefersReducedMotion) {
        currentX = targetX;
      } else {
        const factor = 1 - Math.exp(-DAMP_SPEED * dt);
        currentX += (targetX - currentX) * factor;
        if (Math.abs(targetX - currentX) < 0.08) {
          currentX = targetX;
        }
      }

      metricsRef.current = {
        maxScroll,
        usableTravel,
        barHeight,
      };

      el.style.height = `${barHeight}px`;
      el.style.opacity = isMobile ? "0.8" : "1";
      el.style.pointerEvents = introRunning ? "none" : "auto";
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
      el.setAttribute("data-expanded", isExpanded ? "true" : "false");

      const pct = Math.round(progress * 100);
      if (pct !== lastAriaPercent) {
        lastAriaPercent = pct;
        el.setAttribute("aria-valuenow", String(pct));
      }

      // Keep running only while horizontal slide is still settling
      if (Math.abs(targetX - currentX) >= 0.08) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        lastTime = 0;
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    scheduleFrame();

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame, { passive: true });

    const resizeObs = new ResizeObserver(scheduleFrame);
    resizeObs.observe(document.documentElement);

    const classObs = new MutationObserver(scheduleFrame);
    classObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "dir"],
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
      resizeObs.disconnect();
      classObs.disconnect();
    };
  }, [isBare, pathname, locale]);

  // Global pointer drag handlers for 1:1 vertical scrubbing synced with Lenis
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active || e.pointerId !== dragRef.current.pointerId) {
        return;
      }
      e.preventDefault();
      const { maxScroll, usableTravel } = metricsRef.current;
      if (maxScroll <= 0 || usableTravel <= 0) return;

      const dy = e.clientY - dragRef.current.startY;
      const nextScroll = Math.min(
        maxScroll,
        Math.max(0, dragRef.current.startScrollY + (dy / usableTravel) * maxScroll)
      );
      scrollWithLenis(nextScroll, true);
    };

    const endDrag = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      dragRef.current.pointerId = -1;
      barRef.current?.setAttribute("data-dragging", "false");
      document.body.classList.remove("chalk-scrollbar-dragging");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      document.body.classList.remove("chalk-scrollbar-dragging");
    };
  }, []);

  if (isBare) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      startScrollY: window.scrollY,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if synthetic event lacks pointer capture support
    }
    barRef.current?.setAttribute("data-dragging", "true");
    document.body.classList.add("chalk-scrollbar-dragging");
  };

  return (
    <aside
      aria-label="Page scrollbar and sale countdown"
      className="chalk-scroll-indicator fixed top-0 end-0 z-[75] w-0 h-dvh pointer-events-none select-none"
    >
      <div
        ref={barRef}
        role="scrollbar"
        aria-controls="chalk-page-root"
        aria-orientation="vertical"
        aria-label="Page scroll position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        data-expanded="true"
        data-dragging="false"
        onPointerDown={handlePointerDown}
        className="chalk-scroll-indicator__bar absolute top-0 end-0 w-[60px] h-[248px] pointer-events-auto touch-none select-none will-change-transform"
      >
        <TabSaleCountdown />
      </div>
    </aside>
  );
}
