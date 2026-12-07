"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DRAG_THRESHOLD_PX = 5;
const MOMENTUM_MIN_VELOCITY = 0.12; // px per ms
const MOMENTUM_FRICTION = 0.92;

/**
 * Suppresses the immediate next click event at the `window` capture phase
 * (which fires before `document` capture listeners and Next.js `<Link>`).
 */
function suppressNextWindowClick() {
  let cleaned = false;
  const handler = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    cleanup();
  };
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    window.removeEventListener("click", handler, true);
    window.clearTimeout(timer);
  };
  window.addEventListener("click", handler, true);
  const timer = window.setTimeout(cleanup, 120);
}

/**
 * Smooth mouse drag-to-scroll with inertia/momentum for horizontal scrollable carousels.
 * Works identically in both LTR and RTL (`scrollLeft = startScrollLeft - dx`),
 * leaves native touch scrolling untouched, and suppresses accidental link clicks after dragging.
 */
export function useHorizontalDragScroll(
  trackRef: React.RefObject<HTMLDivElement | null>
) {
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    pointerDown: false,
    dragging: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    rafId: 0,
  });

  const stopMomentum = useCallback(() => {
    if (stateRef.current.rafId) {
      window.cancelAnimationFrame(stateRef.current.rafId);
      stateRef.current.rafId = 0;
    }
  }, []);

  const finishDrag = useCallback(() => {
    const el = trackRef.current;
    const s = stateRef.current;
    if (!s.pointerDown) return;

    const wasDragging = s.dragging;
    s.pointerDown = false;
    s.dragging = false;

    if (!wasDragging) return;

    suppressNextWindowClick();

    // Apply brief smooth momentum glide before restoring scroll-snap
    if (el && Math.abs(s.velocity) > MOMENTUM_MIN_VELOCITY) {
      let v = s.velocity * 16; // convert px/ms -> px/frame (~16ms)
      const step = () => {
        if (!trackRef.current || Math.abs(v) < 0.45) {
          s.rafId = 0;
          setIsDragging(false);
          return;
        }
        trackRef.current.scrollLeft -= v;
        v *= MOMENTUM_FRICTION;
        s.rafId = window.requestAnimationFrame(step);
      };
      s.rafId = window.requestAnimationFrame(step);
    } else {
      setIsDragging(false);
    }
  }, [trackRef]);

  useEffect(() => {
    const onWindowMove = (e: MouseEvent) => {
      const el = trackRef.current;
      const s = stateRef.current;
      if (!s.pointerDown || !el) return;

      const dx = e.clientX - s.startX;
      if (!s.dragging && Math.abs(dx) >= DRAG_THRESHOLD_PX) {
        s.dragging = true;
        setIsDragging(true);
      }

      if (!s.dragging) return;

      e.preventDefault();
      el.scrollLeft = s.startScrollLeft - dx;

      const now = performance.now();
      const dt = now - s.lastTime;
      if (dt > 0) {
        const instantVelocity = (e.clientX - s.lastX) / dt;
        // Blend velocity to smooth noisy mouse reports
        s.velocity = s.velocity * 0.4 + instantVelocity * 0.6;
        s.lastX = e.clientX;
        s.lastTime = now;
      }
    };

    const onWindowUp = () => {
      finishDrag();
    };

    window.addEventListener("mousemove", onWindowMove, { passive: false });
    window.addEventListener("mouseup", onWindowUp);
    window.addEventListener("blur", onWindowUp);
    return () => {
      window.removeEventListener("mousemove", onWindowMove);
      window.removeEventListener("mouseup", onWindowUp);
      window.removeEventListener("blur", onWindowUp);
      stopMomentum();
    };
  }, [trackRef, finishDrag, stopMomentum]);

  const onMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      // Ignore drags starting on interactive form controls or buttons (like quick-add)
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, input, select, textarea")) return;

      const el = trackRef.current;
      if (!el) return;

      stopMomentum();
      const s = stateRef.current;
      s.pointerDown = true;
      s.dragging = false;
      s.startX = e.clientX;
      s.startScrollLeft = el.scrollLeft;
      s.lastX = e.clientX;
      s.lastTime = performance.now();
      s.velocity = 0;
    },
    [trackRef, stopMomentum]
  );

  const onDragStart = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  return {
    isDragging,
    dragHandlers: {
      onMouseDown,
      onDragStart,
    },
  };
}

/**
 * Lightweight mouse horizontal swipe-to-change-slide hook for stepped carousels
 * (such as ReviewsCarousel and HeroSlider). Respects RTL reading direction.
 */
export function useHorizontalSwipe({
  onPrev,
  onNext,
  thresholdPx = 48,
}: {
  onPrev: () => void;
  onNext: () => void;
  thresholdPx?: number;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);
  const movedRef = useRef(false);
  const callbacksRef = useRef({ onPrev, onNext });

  useEffect(() => {
    callbacksRef.current = { onPrev, onNext };
  }, [onPrev, onNext]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (startXRef.current === null) return;
      if (Math.abs(e.clientX - startXRef.current) >= DRAG_THRESHOLD_PX) {
        movedRef.current = true;
        setIsDragging(true);
      }
    };

    const onUp = (e: MouseEvent) => {
      if (startXRef.current === null) return;
      const dx = e.clientX - startXRef.current;
      const didMove = movedRef.current;
      startXRef.current = null;
      movedRef.current = false;
      setIsDragging(false);

      if (didMove) {
        suppressNextWindowClick();
      }

      if (Math.abs(dx) >= thresholdPx) {
        const isRtl = document.documentElement.dir === "rtl";
        // In LTR: drag left (dx < 0) -> next; drag right (dx > 0) -> prev
        // In RTL: drag right (dx > 0) -> next; drag left (dx < 0) -> prev
        const goNext = isRtl ? dx > 0 : dx < 0;
        if (goNext) callbacksRef.current.onNext();
        else callbacksRef.current.onPrev();
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [thresholdPx]);

  const onMouseDown = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, input, select, textarea")) return;
    startXRef.current = e.clientX;
    movedRef.current = false;
  }, []);

  const onDragStart = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
  }, []);

  return {
    isDragging,
    swipeHandlers: {
      onMouseDown,
      onDragStart,
    },
  };
}
