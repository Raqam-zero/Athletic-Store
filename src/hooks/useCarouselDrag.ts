"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DRAG_THRESHOLD_PX = 4;
const MOMENTUM_MIN_VELOCITY = 0.14; // px per ms
const MOMENTUM_FRICTION = 0.92;
const CLICK_SUPPRESS_MS = 400;

/**
 * Suppresses any stray click event right after a drag or momentum-stop
 * at the `window` capture phase (before `document` capture listeners & Next.js `<Link>`).
 */
function suppressPostDragClick() {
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
  const timer = window.setTimeout(cleanup, CLICK_SUPPRESS_MS);
}

/**
 * Smooth, free-stopping mouse drag-to-scroll with gentle inertia for horizontal carousels.
 * - Works identically in LTR and RTL (`scrollLeft = startScrollLeft - dx`).
 * - Stops cleanly wherever the user releases (no snap-back jump).
 * - Suppresses accidental link clicks after dragging or clicking to halt momentum.
 */
export function useHorizontalDragScroll(
  trackRef: React.RefObject<HTMLDivElement | null>
) {
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    pointerDown: false,
    dragging: false,
    stoppedMomentum: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    lastDragEndAt: 0,
    rafId: 0,
  });

  const stopMomentum = useCallback((): boolean => {
    if (stateRef.current.rafId) {
      window.cancelAnimationFrame(stateRef.current.rafId);
      stateRef.current.rafId = 0;
      return true;
    }
    return false;
  }, []);

  const finishDrag = useCallback(() => {
    const el = trackRef.current;
    const s = stateRef.current;
    if (!s.pointerDown) return;

    const wasDragging = s.dragging;
    const wasMomentumStop = s.stoppedMomentum;
    s.pointerDown = false;
    s.dragging = false;
    s.stoppedMomentum = false;

    if (wasDragging || wasMomentumStop) {
      s.lastDragEndAt = performance.now();
      suppressPostDragClick();
    }

    if (!wasDragging) {
      setIsDragging(false);
      return;
    }

    // Only apply gentle momentum if the user was still moving right before release
    const timeSinceLastMove = performance.now() - s.lastTime;
    const hasReleaseVelocity =
      timeSinceLastMove < 70 && Math.abs(s.velocity) > MOMENTUM_MIN_VELOCITY;

    if (el && hasReleaseVelocity) {
      let v = s.velocity * 16; // px/ms -> px/frame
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
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, input, select, textarea")) return;

      const el = trackRef.current;
      if (!el) return;

      const haltedMomentum = stopMomentum();
      const s = stateRef.current;
      s.pointerDown = true;
      s.dragging = false;
      s.stoppedMomentum = haltedMomentum;
      s.startX = e.clientX;
      s.startScrollLeft = el.scrollLeft;
      s.lastX = e.clientX;
      s.lastTime = performance.now();
      s.velocity = 0;
    },
    [trackRef, stopMomentum]
  );

  const onClickCapture = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (
      s.dragging ||
      s.stoppedMomentum ||
      performance.now() - s.lastDragEndAt < CLICK_SUPPRESS_MS
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  const onDragStart = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  return {
    isDragging,
    dragHandlers: {
      onMouseDown,
      onClickCapture,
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
  const lastDragEndAtRef = useRef(0);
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
        lastDragEndAtRef.current = performance.now();
        suppressPostDragClick();
      }

      if (Math.abs(dx) >= thresholdPx) {
        const isRtl = document.documentElement.dir === "rtl";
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

  const onClickCapture = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (
      movedRef.current ||
      performance.now() - lastDragEndAtRef.current < CLICK_SUPPRESS_MS
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  const onDragStart = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
  }, []);

  return {
    isDragging,
    swipeHandlers: {
      onMouseDown,
      onClickCapture,
      onDragStart,
    },
  };
}
