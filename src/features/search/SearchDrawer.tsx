"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { FAQ_ITEMS } from "@/data/faq";
import { CloseIcon, ReturnArrow, SearchIcon } from "@/components/ui/Icons";
import styles from "./SearchDrawer.module.css";

const SUGGESTED_SEARCHES = [
  "whey isolate",
  "electrolytes",
  "hoodie",
  "kettlebell",
  "protein bar",
  "dumbbells",
  "training tee",
  "shipping",
] as const;

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDrawer({ isOpen, onClose }: SearchDrawerProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  // Auto-focus search input, Escape key close, and body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchedProducts = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.subcategory.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.highlights.some((h) => h.toLowerCase().includes(trimmed))
      )
    : PRODUCTS.filter((p) => p.isBestSeller || p.isNewArrival).slice(0, 6);

  const matchedFaqs = trimmed
    ? FAQ_ITEMS.filter(
        (f) =>
          f.question.toLowerCase().includes(trimmed) ||
          f.answer.toLowerCase().includes(trimmed) ||
          f.category.toLowerCase().includes(trimmed)
      ).slice(0, 4)
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
        >
          <motion.aside
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Search products and FAQs"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.top}>
              <div className={styles.topRow}>
                <h2 className={styles.title}>Search</h2>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={handleClose}
                  aria-label="Close search"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className={styles.searchBox}>
                <span className={styles.searchBoxIcon} aria-hidden="true">
                  <SearchIcon size={18} />
                </span>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for products and FAQs"
                  className={styles.searchInput}
                  aria-label="Search for products and FAQs"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    className={styles.clearQueryBtn}
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search query"
                  >
                    <CloseIcon size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className={styles.body}>
              {/* Suggested searches */}
              <section className={styles.section} aria-label="Suggested searches">
                <h3 className={styles.sectionHeading}>Suggested searches</h3>
                <div className={styles.suggestionsWrap}>
                  {SUGGESTED_SEARCHES.map((term) => {
                    const isActive = trimmed === term.toLowerCase();
                    return (
                      <button
                        key={term}
                        type="button"
                        className={`${styles.suggestionPill} ${
                          isActive ? styles.suggestionPillActive : ""
                        }`}
                        onClick={() => {
                          setQuery(isActive ? "" : term);
                          inputRef.current?.focus();
                        }}
                      >
                        {term}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Products */}
              <section className={styles.section} aria-label="Products">
                <div className={styles.sectionHeaderRow}>
                  <h3 className={styles.sectionHeading}>Products</h3>
                  {trimmed ? (
                    <span className={styles.resultCount}>
                      {matchedProducts.length}{" "}
                      {matchedProducts.length === 1 ? "result" : "results"}
                    </span>
                  ) : (
                    <Link
                      href="/shop"
                      className={styles.viewAllLink}
                      onClick={handleClose}
                    >
                      [ SHOP ALL ]
                    </Link>
                  )}
                </div>

                {matchedProducts.length > 0 ? (
                  <div className={styles.productsGrid}>
                    {matchedProducts.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className={styles.productCard}
                        onClick={handleClose}
                      >
                        <div className={styles.productMedia}>
                          {product.badge && (
                            <span className={styles.productBadgeWrap}>
                              <span className="badge-accent">
                                {product.badge}
                              </span>
                            </span>
                          )}
                          <Image
                            src={product.images[0].src}
                            alt={product.name}
                            width={400}
                            height={400}
                            className={styles.productImg}
                          />
                        </div>
                        <div className={styles.productMeta}>
                          <span className={styles.productTitle}>
                            {product.name}
                          </span>
                          <span className={styles.productSub}>
                            {product.subcategory} ·{" "}
                            <strong className={styles.productPrice}>
                              ${product.price}
                            </strong>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className={styles.emptyBlock}>
                    <p className={styles.emptyText}>
                      No products matched &ldquo;{query.trim()}&rdquo;.
                    </p>
                    {matchedFaqs.length === 0 && (
                      <button
                        type="button"
                        className={styles.emptyResetBtn}
                        onClick={() => {
                          setQuery("");
                          inputRef.current?.focus();
                        }}
                      >
                        Clear search
                      </button>
                    )}
                  </div>
                )}
              </section>

              {/* FAQs (shown when query matches FAQ entries) */}
              {matchedFaqs.length > 0 && (
                <section className={styles.section} aria-label="Matching FAQs">
                  <div className={styles.sectionHeaderRow}>
                    <h3 className={styles.sectionHeading}>FAQs</h3>
                    <Link
                      href="/faq"
                      className={styles.viewAllLink}
                      onClick={handleClose}
                    >
                      [ ALL FAQS ]
                    </Link>
                  </div>

                  <div className={styles.faqList}>
                    {matchedFaqs.map((faq) => (
                      <Link
                        key={faq.question}
                        href={`/faq#${faq.category}`}
                        className={styles.faqCard}
                        onClick={handleClose}
                      >
                        <div className={styles.faqCardTop}>
                          <span className={styles.faqCategory}>
                            {faq.category}
                          </span>
                          <ReturnArrow size={13} />
                        </div>
                        <p className={styles.faqQuestion}>{faq.question}</p>
                        <p className={styles.faqAnswer}>{faq.answer}</p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
