"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, type Product } from "@/data/products";
import { REVIEWS } from "@/data/site";
import { useCartStore } from "@/store/useCartStore";
import { ProductCard } from "./ProductCard";
import {
  PlusIcon,
  RefreshIcon,
  ShieldIcon,
  TruckIcon,
} from "./Icons";
import styles from "./Pages.module.css";

interface ProductDetailProps {
  product: Product;
}

const LIGHTBOX_ZOOM_SCALE = 2;

export function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(product.options.map((opt) => [opt.label, opt.values[0]]))
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);
  const [lightboxPan, setLightboxPan] = useState({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);

  const lightboxMediaRef = useRef<HTMLDivElement | null>(null);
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

  const variantLabel = product.options
    .map((opt) => `${opt.label}: ${selectedOptions[opt.label]}`)
    .join(" / ");

  const matchedReview = REVIEWS.find((r) => r.productSlug === product.slug);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category)
    )
    .slice(0, 4);

  const resetLightboxZoom = useCallback(() => {
    setLightboxZoomed(false);
    setLightboxPan({ x: 0, y: 0 });
    setIsDraggingPan(false);
  }, []);

  const openLightbox = useCallback(
    (idx: number) => {
      resetLightboxZoom();
      setLightboxIdx(idx);
    },
    [resetLightboxZoom]
  );

  const closeLightbox = useCallback(() => {
    resetLightboxZoom();
    setLightboxIdx(null);
  }, [resetLightboxZoom]);

  const goLightboxPrev = useCallback(() => {
    resetLightboxZoom();
    setLightboxIdx((i) =>
      i === null
        ? null
        : (i - 1 + product.images.length) % product.images.length
    );
  }, [product.images.length, resetLightboxZoom]);

  const goLightboxNext = useCallback(() => {
    resetLightboxZoom();
    setLightboxIdx((i) =>
      i === null ? null : (i + 1) % product.images.length
    );
  }, [product.images.length, resetLightboxZoom]);

  const clampPan = (x: number, y: number, baseW: number, baseH: number) => {
    const maxX = Math.max(0, (baseW * LIGHTBOX_ZOOM_SCALE - window.innerWidth) / 2);
    const maxY = Math.max(0, (baseH * LIGHTBOX_ZOOM_SCALE - window.innerHeight) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const handleLightboxPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const rect = lightboxMediaRef.current?.getBoundingClientRect();
    const baseWidth = rect
      ? lightboxZoomed
        ? rect.width / LIGHTBOX_ZOOM_SCALE
        : rect.width
      : 0;
    const baseHeight = rect
      ? lightboxZoomed
        ? rect.height / LIGHTBOX_ZOOM_SCALE
        : rect.height
      : 0;

    pointerStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: lightboxPan.x,
      originY: lightboxPan.y,
      moved: false,
      baseWidth,
      baseHeight,
    };

    if (lightboxZoomed) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDraggingPan(true);
    }
  };

  const handleLightboxPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStateRef.current;
    if (!state.active) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.hypot(dx, dy) > 4) {
      state.moved = true;
    }

    if (lightboxZoomed) {
      setLightboxPan(
        clampPan(
          state.originX + dx,
          state.originY + dy,
          state.baseWidth,
          state.baseHeight
        )
      );
    }
  };

  const handleLightboxPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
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
    if (!lightboxZoomed && product.images.length > 1 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goLightboxNext();
      else goLightboxPrev();
      return;
    }

    if (wasMoved) return;

    // Click to toggle zoom (centered around click point, matching Fitsole Fancybox)
    if (lightboxZoomed) {
      resetLightboxZoom();
    } else {
      const rect = lightboxMediaRef.current?.getBoundingClientRect();
      if (rect) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const offsetX = e.clientX - cx;
        const offsetY = e.clientY - cy;
        setLightboxPan(
          clampPan(
            -offsetX * (LIGHTBOX_ZOOM_SCALE - 1),
            -offsetY * (LIGHTBOX_ZOOM_SCALE - 1),
            rect.width,
            rect.height
          )
        );
      }
      setLightboxZoomed(true);
    }
  };

  const handleLightboxPointerCancel = () => {
    pointerStateRef.current.active = false;
    pointerStateRef.current.pointerId = null;
    setIsDraggingPan(false);
  };

  // Lightbox keyboard navigation & body scroll lock
  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight" && product.images.length > 1) {
        goLightboxNext();
      } else if (e.key === "ArrowLeft" && product.images.length > 1) {
        goLightboxPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, product.images.length, closeLightbox, goLightboxNext, goLightboxPrev]);

  const handleAddToCart = () => {
    addItem(product, variantLabel, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleBuyNow = () => {
    addItem(product, variantLabel, quantity);
    router.push("/cart");
  };

  const toggleReviewsAccordion = () => {
    setOpenAccordion((prev) => (prev === "Reviews" ? null : "Reviews"));
  };

  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className={styles.pdpGrid}>
        <div className={styles.pdpGallery}>
          {product.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => openLightbox(idx)}
              className={styles.pdpImageCard}
              aria-label={`Zoom ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={idx < 2}
                loading="eager"
                sizes="(max-width: 1023px) 48vw, 32vw"
                className={styles.pdpImg}
              />
            </button>
          ))}
        </div>

        <div className={styles.pdpBuyBox}>
          <span className={styles.pdpCat}>
            <Link href={`/shop/${product.category}`}>
              {product.categoryLabel.toUpperCase()}
            </Link>{" "}
            / {product.subcategory.toUpperCase()}
          </span>
          <h1 className={styles.pdpTitle}>{product.name}</h1>
          <button
            type="button"
            onClick={toggleReviewsAccordion}
            className={styles.pdpRating}
            style={{ alignSelf: "flex-start" }}
          >
            {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()}{" "}
            reviews)
          </button>
          <p className={styles.pdpPrice}>${product.price}</p>
          <p className={styles.pdpDesc}>{product.description}</p>

          <div className={styles.pdpHighlights}>
            {product.highlights.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>

          {product.options.map((group) => (
            <div key={group.label} className={styles.optionGroup}>
              <span className={styles.optionLabel}>{group.label}</span>
              <div className={styles.optionPills}>
                {group.values.map((val) => {
                  const selected = selectedOptions[group.label] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() =>
                        setSelectedOptions((prev) => ({
                          ...prev,
                          [group.label]: val,
                        }))
                      }
                      aria-pressed={selected}
                      className={`${styles.optionPill} ${
                        selected ? styles.optionPillSelected : ""
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className={styles.pdpCartRow}>
            <div className={styles.pdpQty}>
              <button
                type="button"
                className={styles.pdpQtyBtn}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className={styles.pdpQtyVal}>{quantity}</span>
              <button
                type="button"
                className={styles.pdpQtyBtn}
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              className={styles.pdpAddBtn}
              onClick={handleAddToCart}
            >
              {addedFeedback ? "Added to cart" : "Add to cart"}
            </button>
          </div>

          <button
            type="button"
            className={styles.pdpBuyNow}
            onClick={handleBuyNow}
          >
            Buy it now
          </button>

          <Link href="/cart" className={styles.pdpMorePay}>
            More payment options
          </Link>

          <div className={styles.pdpTrustList}>
            <div className={styles.pdpTrustRow}>
              <TruckIcon />
              <span>Free shipping over $60, 2 to 5 days</span>
            </div>
            <div className={styles.pdpTrustRow}>
              <RefreshIcon />
              <span>30-day returns, taste guarantee on fuel</span>
            </div>
            <div className={styles.pdpTrustRow}>
              <ShieldIcon />
              <span>Secure checkout: Shop Pay, Apple Pay, cards</span>
            </div>
          </div>

          <div className={styles.accordionList}>
            {product.accordions.map((acc) => {
              const open = openAccordion === acc.title;
              return (
                <div key={acc.title} className={styles.accordionItem}>
                  <button
                    type="button"
                    className={styles.accordionTrigger}
                    onClick={() => setOpenAccordion(open ? null : acc.title)}
                    aria-expanded={open}
                  >
                    <span>{acc.title}</span>
                    <span
                      className={`${styles.accordionIcon} ${
                        open ? styles.accordionIconOpen : ""
                      }`}
                    >
                      <PlusIcon size={12} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className={styles.accordionBody}>{acc.content}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {matchedReview && (
              <div className={styles.accordionItem}>
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  onClick={toggleReviewsAccordion}
                  aria-expanded={openAccordion === "Reviews"}
                >
                  <span>Reviews ({product.reviewCount.toLocaleString()})</span>
                  <span
                    className={`${styles.accordionIcon} ${
                      openAccordion === "Reviews"
                        ? styles.accordionIconOpen
                        : ""
                    }`}
                  >
                    <PlusIcon size={12} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {openAccordion === "Reviews" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className={styles.accordionBody}>
                        <p style={{ color: "var(--color-ink)", marginBottom: 6 }}>
                          {matchedReview.quote}
                        </p>
                        <p style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>
                          {matchedReview.handle} · {matchedReview.role} ·{" "}
                          {product.rating.toFixed(1)} / 5.0
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>

      <section
        className={styles.relatedSection}
        aria-labelledby="related-heading"
      >
        <div className="section-header">
          <h2 id="related-heading" className="type-section-h2">
            YOU MAY ALSO LIKE
          </h2>
          <Link href="/shop" className="section-header-action">
            <span>[ SHOP ALL ]</span>
          </Link>
        </div>

        <div className={styles.productGrid4}>
          {related.map((item) => (
            <ProductCard
              key={item.slug}
              product={item}
              variant="grid"
              showBadge
              eager
            />
          ))}
        </div>
      </section>

      {/* Gallery Lightbox Modal (Fitsole Fancybox style) */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className={styles.lightboxOverlay}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} photo viewer`}
          >
            <div
              className={styles.lightboxBg}
              onClick={closeLightbox}
              aria-hidden="true"
            />

            <div className={styles.lightboxToolbar}>
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                title="Close"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 10.6L6.6 5.2 5.2 6.6l5.4 5.4-5.4 5.4 1.4 1.4 5.4-5.4 5.4 5.4 1.4-1.4-5.4-5.4 5.4-5.4-1.4-1.4-5.4 5.4z" />
                </svg>
              </button>
            </div>

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.lightboxNavBtn} ${styles.lightboxNavPrev} ${
                    lightboxZoomed ? styles.lightboxNavHidden : ""
                  }`}
                  onClick={goLightboxPrev}
                  aria-label="Previous photo"
                  title="Previous"
                >
                  <span className={styles.lightboxNavBox}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M11.28 15.7l-1.34 1.37L5 12l4.94-5.07 1.34 1.38-2.68 2.72H19v1.94H8.6z" />
                    </svg>
                  </span>
                </button>
                <button
                  type="button"
                  className={`${styles.lightboxNavBtn} ${styles.lightboxNavNext} ${
                    lightboxZoomed ? styles.lightboxNavHidden : ""
                  }`}
                  onClick={goLightboxNext}
                  aria-label="Next photo"
                  title="Next"
                >
                  <span className={styles.lightboxNavBox}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M15.4 12.97l-2.68 2.72 1.34 1.38L19 12l-4.94-5.07-1.34 1.38 2.68 2.72H5v1.94z" />
                    </svg>
                  </span>
                </button>
              </>
            )}

            <div
              className={styles.lightboxStage}
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              <motion.div
                key={product.images[lightboxIdx].src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <div
                  ref={lightboxMediaRef}
                  className={`${styles.lightboxContent} ${
                    lightboxZoomed ? styles.lightboxContentZoomed : ""
                  } ${isDraggingPan ? styles.lightboxContentDragging : ""}`}
                  style={
                    {
                      "--img-w": product.images[lightboxIdx].width,
                      "--img-h": product.images[lightboxIdx].height,
                      transform: lightboxZoomed
                        ? `translate3d(${lightboxPan.x}px, ${lightboxPan.y}px, 0) scale(${LIGHTBOX_ZOOM_SCALE})`
                        : "translate3d(0px, 0px, 0) scale(1)",
                    } as React.CSSProperties
                  }
                  onPointerDown={handleLightboxPointerDown}
                  onPointerMove={handleLightboxPointerMove}
                  onPointerUp={handleLightboxPointerUp}
                  onPointerCancel={handleLightboxPointerCancel}
                >
                  <Image
                    src={product.images[lightboxIdx].src}
                    alt={product.images[lightboxIdx].alt}
                    width={product.images[lightboxIdx].width}
                    height={product.images[lightboxIdx].height}
                    priority
                    loading="eager"
                    unoptimized
                    className={styles.lightboxImg}
                    draggable={false}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
