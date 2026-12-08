"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { scrollWithLenis } from "./SmoothScroll";

// Initial static countdown (15d 04h 50m 22s) avoids SSR/CSR hydration mismatch
const INITIAL_SECONDS = 15 * 86400 + 4 * 3600 + 50 * 60 + 22;

const MAX_RAIL_WIDTH = 44; // Wide rail at very top or very bottom
const MIN_RAIL_WIDTH = 12; // Sleek native-like scrollbar width while scrolling
const EDGE_ZONE_PX = 280; // Scroll distance over which rail narrows / widens
const TRACK_PAD_PX = 10;

const BARE_ROUTES = ["/login"];

function formatParts(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [days, hours, minutes, seconds].map((n) => String(n).padStart(2, "0"));
}

function VerticalSaleCountdown() {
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
    <>
      <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-announcement-fg whitespace-nowrap [writing-mode:vertical-rl] ltr:rotate-180">
        {t("saleStartsIn")}
      </span>
      <div className="flex flex-col items-center gap-[5px]" dir="ltr">
        {parts.map((value, idx) => (
          <span
            key={idx}
            className="w-[24px] h-[22px] rounded-[4px] bg-announcement-tile-bg text-announcement-tile-fg text-[10px] font-bold leading-none inline-flex items-center justify-center tabular-nums"
          >
            {value}
          </span>
        ))}
      </div>
    </>
  );
}

/**
 * Project-specific custom page scrollbar (replacing the browser's outer scrollbar
 * while leaving internal drawer/modal scrollbars untouched):
 *
 * - At the very top OR very bottom of the page: expands to a wide 44px editorial rail
 *   displaying the live "Sale starts in" label & countdown tiles vertically along the Y-axis.
 * - As the user scrolls away from the top/bottom edges: the vertical label & countdown
 *   fade out gradually and the rail narrows smoothly into a sleek 12px browser-like scrollbar.
 * - Supports smooth dragging of the thumb, clicking anywhere on the track to scroll,
 *   and 60fps synchronization with Lenis SmoothScroll.
 */
export function CustomScrollbar() {
  const pathname = usePathname();
  const locale = useLocale();

  const railRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  const metricsRef = useRef({
    maxScroll: 0,
    thumbTop: TRACK_PAD_PX,
    thumbHeight: 64,
    usableTrack: 600,
  });

  const dragRef = useRef({
    active: false,
    startY: 0,
    startScrollY: 0,
  });

  const isBare = BARE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // 60fps rAF scroll/resize sync (updates DOM styles directly — zero React re-renders per scroll)
  useEffect(() => {
    if (isBare) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rail = railRef.current;
      const bg = bgRef.current;
      const content = contentRef.current;
      const thumb = thumbRef.current;
      if (!rail || !bg || !content || !thumb) return;

      const viewportH = window.innerHeight || 900;
      const scrollH = document.documentElement.scrollHeight || viewportH;
      const maxScroll = Math.max(0, scrollH - viewportH);
      const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));

      if (maxScroll <= 8) {
        rail.style.opacity = "0";
        rail.style.pointerEvents = "none";
        return;
      }

      rail.style.opacity = "1";
      rail.style.pointerEvents = "auto";

      const progress = scrollY / maxScroll;

      // Edge proximity: 1 at very top OR very bottom, smoothly easing to 0 in the middle
      const topFactor = Math.max(0, 1 - scrollY / EDGE_ZONE_PX);
      const bottomFactor =
        maxScroll > EDGE_ZONE_PX
          ? Math.max(0, 1 - (maxScroll - scrollY) / EDGE_ZONE_PX)
          : 0;
      const rawEdge = Math.max(topFactor, bottomFactor);
      const edge = rawEdge * rawEdge * (3 - 2 * rawEdge); // smoothstep

      const width = MIN_RAIL_WIDTH + (MAX_RAIL_WIDTH - MIN_RAIL_WIDTH) * edge;
      rail.style.width = `${width.toFixed(2)}px`;

      // Dark editorial backdrop fades smoothly away as the rail narrows
      bg.style.opacity = edge.toFixed(3);

      // Vertical announcement text + countdown fades out gradually as you scroll
      const contentOpacity = Math.max(0, Math.min(1, (edge - 0.12) / 0.88));
      content.style.opacity = contentOpacity.toFixed(3);
      content.style.transform = `scale(${(0.86 + 0.14 * edge).toFixed(4)})`;
      content.style.visibility = contentOpacity < 0.02 ? "hidden" : "visible";

      // Thumb height & Y-position along track
      const usableTrack = Math.max(60, viewportH - TRACK_PAD_PX * 2);
      const thumbHeight = Math.max(
        48,
        Math.min(usableTrack * 0.42, (viewportH / scrollH) * usableTrack)
      );
      const thumbTop = TRACK_PAD_PX + progress * (usableTrack - thumbHeight);

      metricsRef.current = {
        maxScroll,
        thumbTop,
        thumbHeight,
        usableTrack,
      };

      thumb.style.height = `${thumbHeight.toFixed(1)}px`;
      thumb.style.transform = `translate3d(0, ${thumbTop.toFixed(1)}px, 0)`;

      // Morph thumb styling cleanly from thin bright edge bar (wide rail) -> classic pill (narrow rail)
      const thumbWidth = 6 - 2.5 * edge; // 6px narrow -> 3.5px when wide
      thumb.style.width = `${thumbWidth.toFixed(2)}px`;
      thumb.setAttribute("data-wide", edge > 0.35 ? "true" : "false");
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const resizeObs = new ResizeObserver(scheduleUpdate);
    resizeObs.observe(document.documentElement);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObs.disconnect();
    };
  }, [isBare, pathname, locale]);

  // Global mouse drag handlers for smooth thumb dragging synced with Lenis
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.active) return;
      e.preventDefault();
      const { maxScroll, thumbHeight, usableTrack } = metricsRef.current;
      const trackSpan = Math.max(1, usableTrack - thumbHeight);
      const dy = e.clientY - dragRef.current.startY;
      const nextScroll = Math.min(
        maxScroll,
        Math.max(0, dragRef.current.startScrollY + (dy / trackSpan) * maxScroll)
      );
      scrollWithLenis(nextScroll, true);
    };

    const onMouseUp = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      thumbRef.current?.setAttribute("data-dragging", "false");
    };

    window.addEventListener("mousemove", onMouseMove, { passive: false });
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("blur", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("blur", onMouseUp);
    };
  }, []);

  if (isBare) return null;

  const handleTrackMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const { maxScroll, thumbHeight, usableTrack } = metricsRef.current;
    if (maxScroll <= 0) return;

    const trackSpan = Math.max(1, usableTrack - thumbHeight);
    const clickRatio = Math.min(
      1,
      Math.max(0, (e.clientY - TRACK_PAD_PX - thumbHeight / 2) / trackSpan)
    );
    scrollWithLenis(clickRatio * maxScroll, false);
  };

  const handleThumbMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = {
      active: true,
      startY: e.clientY,
      startScrollY: window.scrollY,
    };
    thumbRef.current?.setAttribute("data-dragging", "true");
  };

  return (
    <aside
      ref={railRef}
      role="region"
      aria-label="Page scrollbar and sale countdown"
      onMouseDown={handleTrackMouseDown}
      className="chalk-custom-scrollbar fixed top-0 bottom-0 end-0 z-[75] w-[44px] select-none max-[809px]:hidden cursor-pointer"
    >
      {/* Solid dark editorial backdrop when expanded at top or bottom */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 bg-announcement-bg border-s border-white/[0.08] pointer-events-none"
      />

      {/* Vertical Y-axis Sale Countdown (fades out smoothly as user scrolls) */}
      <div
        ref={contentRef}
        aria-live="off"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 py-6 px-1 pointer-events-none origin-center"
      >
        <VerticalSaleCountdown />
      </div>

      {/* Interactive Scrollbar Thumb */}
      <div
        ref={thumbRef}
        onMouseDown={handleThumbMouseDown}
        data-wide="true"
        data-dragging="false"
        aria-hidden="true"
        className="chalk-custom-scrollbar-thumb absolute top-0 end-[3px] rounded-full will-change-transform cursor-grab active:cursor-grabbing"
      />
    </aside>
  );
}
