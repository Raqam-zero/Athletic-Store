"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, type Product } from "@/data/products";
import { REVIEWS } from "@/data/site";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";
import {
  ArrowLeft,
  ArrowRight,
  CloseIcon,
  PlusIcon,
  RefreshIcon,
  ShieldIcon,
  TruckIcon,
} from "./Icons";
import styles from "./Pages.module.css";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(product.options.map((opt) => [opt.label, opt.values[0]]))
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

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

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % product.images.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + product.images.length) % product.images.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, product.images.length]);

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
              onClick={() => setLightboxIdx(idx)}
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

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-label={`${product.name} photo viewer`}
          >
            <motion.div
              className={styles.lightboxCard}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo viewer"
              >
                <CloseIcon />
              </button>

              <Image
                key={product.images[lightboxIdx].src}
                src={product.images[lightboxIdx].src}
                alt={product.images[lightboxIdx].alt}
                width={product.images[lightboxIdx].width}
                height={product.images[lightboxIdx].height}
                priority
                loading="eager"
                sizes="(max-width: 809px) 92vw, 760px"
                className={styles.lightboxImg}
              />

              {product.images.length > 1 && (
                <div className={styles.lightboxBar}>
                  <span className={styles.lightboxCounter}>
                    {lightboxIdx + 1} / {product.images.length}
                  </span>
                  <div className={styles.lightboxArrows}>
                    <button
                      type="button"
                      className={styles.lightboxNavBtn}
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + product.images.length) %
                            product.images.length
                        )
                      }
                      aria-label="Previous photo"
                    >
                      <ArrowLeft />
                    </button>
                    <button
                      type="button"
                      className={styles.lightboxNavBtn}
                      onClick={() =>
                        setLightboxIdx((lightboxIdx + 1) % product.images.length)
                      }
                      aria-label="Next photo"
                    >
                      <ArrowRight />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
