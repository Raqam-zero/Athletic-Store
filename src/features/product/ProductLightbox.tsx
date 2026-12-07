"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductImage } from "@/data/products";

interface ProductLightboxProps {
  productName: string;
  images: ProductImage[];
  activeIndex: number | null;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}

const LIGHTBOX_ZOOM_SCALE = 2;

export function ProductLightbox({
  productName,
  images,
  activeIndex,
  onChangeIndex,
  onClose,
}: ProductLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);

  const mediaRef = useRef<HTMLDivElement | null>(null);
  const pointerStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
    baseWidth: number;
    baseHeight: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
    baseWidth: 0,
    baseHeight: 0,
  });

  const resetZoom = useCallback(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setIsDraggingPan(false);
  }, []);

  const handleClose = useCallback(() => {
    resetZoom();
    onClose();
  }, [resetZoom, onClose]);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    resetZoom();
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onChangeIndex, resetZoom]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    resetZoom();
    onChangeIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onChangeIndex, resetZoom]);

  const clampPan = (x: number, y: number, baseW: number, baseH: number) => {
    const maxX = Math.max(
      0,
      (baseW * LIGHTBOX_ZOOM_SCALE - window.innerWidth) / 2
    );
    const maxY = Math.max(
      0,
      (baseH * LIGHTBOX_ZOOM_SCALE - window.innerHeight) / 2
    );
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const rect = mediaRef.current?.getBoundingClientRect();
    const baseWidth = rect
      ? zoomed
        ? rect.width / LIGHTBOX_ZOOM_SCALE
        : rect.width
      : 0;
    const baseHeight = rect
      ? zoomed
        ? rect.height / LIGHTBOX_ZOOM_SCALE
        : rect.height
      : 0;

    pointerStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
      moved: false,
      baseWidth,
      baseHeight,
    };

    if (zoomed) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDraggingPan(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.hypot(dx, dy) > 4) {
      state.moved = true;
    }

    if (zoomed) {
      setPan(
        clampPan(
          state.originX + dx,
          state.originY + dy,
          state.baseWidth,
          state.baseHeight
        )
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const wasMoved = state.moved;

    state.active = false;
    state.pointerId = null;
    setIsDraggingPan(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Horizontal swipe navigation when not zoomed
    if (
      !zoomed &&
      images.length > 1 &&
      Math.abs(dx) > 48 &&
      Math.abs(dx) > Math.abs(dy)
    ) {
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    if (wasMoved) return;

    // Click to toggle zoom (centered around click point, matching Fitsole Fancybox)
    if (zoomed) {
      resetZoom();
    } else {
      const rect = mediaRef.current?.getBoundingClientRect();
      if (rect) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const offsetX = e.clientX - cx;
        const offsetY = e.clientY - cy;
        setPan(
          clampPan(
            -offsetX * (LIGHTBOX_ZOOM_SCALE - 1),
            -offsetY * (LIGHTBOX_ZOOM_SCALE - 1),
            rect.width,
            rect.height
          )
        );
      }
      setZoomed(true);
    }
  };

  const handlePointerCancel = () => {
    pointerStateRef.current.active = false;
    pointerStateRef.current.pointerId = null;
    setIsDraggingPan(false);
  };

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      const isRtl = document.documentElement.dir === "rtl";
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowRight" && images.length > 1) {
        if (isRtl) goPrev();
        else goNext();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        if (isRtl) goNext();
        else goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, images.length, handleClose, goNext, goPrev]);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {activeImage && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden touch-none"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} photo viewer`}
        >
          <div
            className="fixed inset-0 bg-[rgb(30,30,30)] opacity-90 z-[100]"
            onClick={handleClose}
            aria-hidden="true"
          />

          <div className="fixed top-0 end-0 z-[106] flex items-center">
            <button
              type="button"
              className="w-11 h-11 p-2.5 border-0 rounded-none bg-[rgba(30,30,30,0.6)] text-[rgb(204,204,204)] inline-flex items-center justify-center cursor-pointer transition-colors duration-200 hover:text-white hover:bg-[rgba(30,30,30,0.8)]"
              onClick={handleClose}
              aria-label="Close photo viewer"
              title="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 block"
                aria-hidden="true"
              >
                <path d="M12 10.6L6.6 5.2 5.2 6.6l5.4 5.4-5.4 5.4 1.4 1.4 5.4-5.4 5.4 5.4 1.4-1.4-5.4-5.4 5.4-5.4-1.4-1.4-5.4 5.4z" />
              </svg>
            </button>
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className={`group fixed top-1/2 -translate-y-1/2 start-0 z-[105] w-[70px] h-[100px] border-0 rounded-none bg-transparent p-0 ps-1.5 flex items-center justify-start cursor-pointer transition-[opacity,visibility] duration-250 ${
                  zoomed ? "opacity-0 invisible pointer-events-none" : ""
                }`}
                onClick={goPrev}
                aria-label="Previous photo"
                title="Previous"
              >
                <span className="w-[38px] h-[38px] p-[7px] rounded-none bg-[rgba(30,30,30,0.6)] text-[rgb(204,204,204)] inline-flex items-center justify-center transition-colors duration-200 group-hover:text-white group-hover:bg-[rgba(30,30,30,0.8)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 block rtl:-scale-x-100"
                    aria-hidden="true"
                  >
                    <path d="M11.28 15.7l-1.34 1.37L5 12l4.94-5.07 1.34 1.38-2.68 2.72H19v1.94H8.6z" />
                  </svg>
                </span>
              </button>
              <button
                type="button"
                className={`group fixed top-1/2 -translate-y-1/2 end-0 z-[105] w-[70px] h-[100px] border-0 rounded-none bg-transparent p-0 pe-1.5 flex items-center justify-end cursor-pointer transition-[opacity,visibility] duration-250 ${
                  zoomed ? "opacity-0 invisible pointer-events-none" : ""
                }`}
                onClick={goNext}
                aria-label="Next photo"
                title="Next"
              >
                <span className="w-[38px] h-[38px] p-[7px] rounded-none bg-[rgba(30,30,30,0.6)] text-[rgb(204,204,204)] inline-flex items-center justify-center transition-colors duration-200 group-hover:text-white group-hover:bg-[rgba(30,30,30,0.8)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 block rtl:-scale-x-100"
                    aria-hidden="true"
                  >
                    <path d="M15.4 12.97l-2.68 2.72 1.34 1.38L19 12l-4.94-5.07-1.34 1.38 2.68 2.72H5v1.94z" />
                  </svg>
                </span>
              </button>
            </>
          )}

          <div
            className="relative z-[102] w-full h-full py-11 flex items-center justify-center overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            <motion.div
              key={activeImage.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div
                ref={mediaRef}
                className={`chalk-lightbox-content ${
                  zoomed ? "!cursor-grab" : ""
                } ${isDraggingPan ? "!cursor-grabbing !transition-none" : ""}`}
                style={
                  {
                    "--img-w": activeImage.width,
                    "--img-h": activeImage.height,
                    transform: zoomed
                      ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${LIGHTBOX_ZOOM_SCALE})`
                      : "translate3d(0px, 0px, 0) scale(1)",
                  } as React.CSSProperties
                }
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  priority
                  loading="eager"
                  unoptimized
                  className="w-full h-full object-contain block rounded-none pointer-events-none select-none"
                  draggable={false}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
