"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, type Product } from "@/data/products";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import { CloseIcon, ReturnArrow, SearchIcon } from "@/components/ui/Icons";

const SUGGESTED_SEARCH_KEYS = [
  "suggest1",
  "suggest2",
  "suggest3",
  "suggest4",
  "suggest5",
  "suggest6",
  "suggest7",
  "suggest8",
] as const;

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products?: Product[];
  faqs?: FaqItem[];
}

export function SearchDrawer({
  isOpen,
  onClose,
  products = PRODUCTS,
  faqs = FAQ_ITEMS,
}: SearchDrawerProps) {
  const t = useTranslations("Search");
  const suggestedSearches = SUGGESTED_SEARCH_KEYS.map((key) => t(key));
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
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.subcategory.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.highlights.some((h) => h.toLowerCase().includes(trimmed))
      )
    : products.filter((p) => p.isBestSeller || p.isNewArrival).slice(0, 6);

  const matchedFaqs = trimmed
    ? faqs.filter(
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
          className="fixed inset-0 z-[90] bg-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
        >
          <motion.aside
            className="fixed top-0 right-0 bottom-0 w-[min(100vw,540px)] h-full bg-panel text-fg flex flex-col shadow-[-16px_0_48px_var(--color-shadow-md)]"
            role="dialog"
            aria-modal="true"
            aria-label={t("placeholder")}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 px-6 border-b border-line flex flex-col gap-4 max-[639px]:py-4 max-[639px]:px-[18px]">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-semibold tracking-[-0.02em] uppercase text-fg">
                  {t("title")}
                </h2>
                <button
                  type="button"
                  className="w-[34px] h-[34px] rounded-[8px] bg-panel-pill text-fg inline-flex items-center justify-center transition-colors duration-200 hover:bg-panel-hover"
                  onClick={handleClose}
                  aria-label="Close search"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="group flex items-center gap-3 h-[52px] px-3.5 rounded-[10px] border-[1.5px] border-line-strong bg-canvas transition-[border-color,box-shadow] duration-200 focus-within:border-fg focus-within:shadow-[0_0_0_1px_var(--color-ink)] max-[639px]:h-12">
                <span
                  className="inline-flex items-center justify-center text-fg-secondary shrink-0 transition-colors duration-200 group-focus-within:text-fg"
                  aria-hidden="true"
                >
                  <SearchIcon size={18} />
                </span>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("placeholder")}
                  className="chalk-search-input flex-1 min-w-0 h-full border-0 bg-transparent text-[15px] font-normal text-fg outline-none placeholder:text-fg-muted"
                  aria-label={t("placeholder")}
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    className="w-[26px] h-[26px] rounded-[6px] bg-panel-pill text-fg-secondary inline-flex items-center justify-center shrink-0 transition-colors duration-180 hover:bg-panel-hover hover:text-fg"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label={t("clearSearch")}
                  >
                    <CloseIcon size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pt-6 px-6 pb-9 flex flex-col gap-8 max-[639px]:pt-5 max-[639px]:px-[18px] max-[639px]:pb-7 max-[639px]:gap-7">
              {/* Suggested searches */}
              <section
                className="flex flex-col gap-3.5"
                aria-label={t("suggestedSearches")}
              >
                <h3 className="text-[18px] font-semibold tracking-[-0.025em] leading-[1.2] text-fg">
                  {t("suggestedSearches")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {suggestedSearches.map((term) => {
                    const isActive = trimmed === term.toLowerCase();
                    return (
                      <button
                        key={term}
                        type="button"
                        className={`py-2 px-4 rounded-full border text-[13px] font-medium leading-[1.2] transition-colors duration-180 ${
                          isActive
                            ? "bg-btn-dark border-btn-dark text-btn-dark-fg hover:bg-btn-dark hover:border-btn-dark hover:text-btn-dark-fg"
                            : "border-line-strong bg-panel text-fg hover:border-fg hover:bg-panel-pill"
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
              <section className="flex flex-col gap-3.5" aria-label={t("products")}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[18px] font-semibold tracking-[-0.025em] leading-[1.2] text-fg">
                    {t("products")}
                  </h3>
                  {trimmed ? (
                    <span className="text-[12px] font-semibold tracking-[0.03em] uppercase text-fg-muted">
                      {matchedProducts.length}
                    </span>
                  ) : (
                    <Link
                      href="/shop"
                      className="text-[12px] font-semibold tracking-[0.03em] uppercase text-fg-muted transition-colors duration-200 hover:text-fg"
                      onClick={handleClose}
                    >
                      {t("shopAll")}
                    </Link>
                  )}
                </div>

                {matchedProducts.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-3.5 gap-y-[18px]">
                    {matchedProducts.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className="group flex flex-col gap-2.5"
                        onClick={handleClose}
                      >
                        <div className="relative w-full aspect-square rounded-card bg-panel-card overflow-hidden">
                          {product.badge && (
                            <span className="absolute top-2.5 left-2.5 z-[2]">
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
                            className="w-full h-full object-cover transition-transform duration-600 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-[13px] font-semibold leading-[1.3] tracking-[0.01em] uppercase text-fg">
                            {product.name}
                          </span>
                          <span className="text-[12px] text-fg-muted">
                            {product.subcategory} ·{" "}
                            <strong className="font-semibold text-fg">
                              ${product.price}
                            </strong>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-7 px-5 rounded-card bg-panel-card border border-line flex flex-col items-start gap-3">
                    <p className="text-[14px] text-fg-secondary">
                      {t("noProducts", { query: query.trim() })}
                    </p>
                    {matchedFaqs.length === 0 && (
                      <button
                        type="button"
                        className="py-2 px-4 rounded-full bg-btn-dark text-btn-dark-fg text-[12px] font-semibold tracking-[0.02em] uppercase transition-colors duration-200 hover:bg-btn-dark-hover"
                        onClick={() => {
                          setQuery("");
                          inputRef.current?.focus();
                        }}
                      >
                        {t("clearSearch")}
                      </button>
                    )}
                  </div>
                )}
              </section>

              {/* FAQs (shown when query matches FAQ entries) */}
              {matchedFaqs.length > 0 && (
                <section
                  className="flex flex-col gap-3.5"
                  aria-label={t("faqs")}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[18px] font-semibold tracking-[-0.025em] leading-[1.2] text-fg">
                      {t("faqs")}
                    </h3>
                    <Link
                      href="/faq"
                      className="text-[12px] font-semibold tracking-[0.03em] uppercase text-fg-muted transition-colors duration-200 hover:text-fg"
                      onClick={handleClose}
                    >
                      {t("allFaqs")}
                    </Link>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {matchedFaqs.map((faq) => (
                      <Link
                        key={faq.question}
                        href={`/faq#${faq.category}`}
                        className="py-3.5 px-4 rounded-card border border-line bg-panel-card flex flex-col gap-1.5 transition-colors duration-200 hover:border-fg hover:bg-panel-pill"
                        onClick={handleClose}
                      >
                        <div className="flex items-center justify-between text-fg-muted">
                          <span className="text-[11px] font-semibold tracking-[0.05em] uppercase">
                            {faq.category}
                          </span>
                          <ReturnArrow size={13} />
                        </div>
                        <p className="text-[14px] font-semibold text-fg leading-[1.35]">
                          {faq.question}
                        </p>
                        <p className="text-[13px] text-fg-secondary leading-[1.45] line-clamp-2">
                          {faq.answer}
                        </p>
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
