"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { PRODUCTS, type Product } from "@/data/products";
import { REVIEWS, type ReviewItem } from "@/data/reviews";
import { useCartStore } from "@/store/useCartStore";
import { AccordionItem, AccordionList } from "@/components/ui/Accordion";
import { ProductCard } from "@/components/ui/ProductCard";
import { RefreshIcon, ShieldIcon, TruckIcon } from "@/components/ui/Icons";
import { ProductLightbox } from "./ProductLightbox";
import { ProductReviewsDrawer } from "./ProductReviewsDrawer";

interface ProductDetailProps {
  product: Product;
  relatedProducts?: Product[];
  matchedReview?: ReviewItem;
}

export function ProductDetail({
  product,
  relatedProducts,
  matchedReview: initialReview,
}: ProductDetailProps) {
  const router = useRouter();
  const t = useTranslations("Product");
  const tNav = useTranslations("Nav");
  const addItem = useCartStore((s) => s.addItem);

  const [selectedIndices, setSelectedIndices] = useState<number[]>(() =>
    product.options.map(() => 0)
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [reviewsOpen, setReviewsOpen] = useState(false);

  const variantLabel = product.options
    .map((opt, idx) => {
      const valueIdx = selectedIndices[idx] ?? 0;
      return `${opt.label}: ${opt.values[valueIdx] ?? opt.values[0]}`;
    })
    .join(" / ");

  const matchedReview =
    initialReview ?? REVIEWS.find((r) => r.productSlug === product.slug);

  const related =
    relatedProducts ??
    PRODUCTS.filter((p) => p.slug !== product.slug)
      .sort(
        (a, b) =>
          Number(b.category === product.category) -
          Number(a.category === product.category)
      )
      .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, variantLabel, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleBuyNow = () => {
    addItem(product, variantLabel, quantity);
    router.push("/cart");
  };

  const openReviewsDrawer = () => {
    setReviewsOpen(true);
  };

  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">{tNav("home")}</Link>
        <span>/</span>
        <Link href="/shop">{tNav("shop")}</Link>
        <span>/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className="grid grid-cols-[1.45fr_1fr] gap-12 items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-8">
        <div className="grid grid-cols-2 gap-[var(--grid-gap)]">
          {product.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-square rounded-card overflow-hidden bg-panel-card w-full p-0 cursor-zoom-in"
              aria-label={`Zoom ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={idx < 2}
                fetchPriority={idx === 0 ? "high" : undefined}
                loading={idx < 2 ? "eager" : "lazy"}
                sizes="(max-width: 1023px) 48vw, 32vw"
                className="w-full h-full object-cover transition-transform duration-650 ease-[var(--ease-expo)] group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        <div className="sticky top-[92px] flex flex-col gap-[18px] max-[1023px]:static">
          <span className="text-[12px] font-semibold tracking-[0.04em] uppercase text-fg-muted">
            <Link href={`/shop/${product.category}`}>
              {product.categoryLabel.toUpperCase()}
            </Link>{" "}
            / {product.subcategory.toUpperCase()}
          </span>
          <h1 className="text-[40px] font-semibold leading-[0.96] tracking-[-0.045em] uppercase">
            {product.name}
          </h1>
          <button
            type="button"
            onClick={openReviewsDrawer}
            className="self-start text-[13px] text-fg-muted underline underline-offset-4 hover:text-fg transition-colors cursor-pointer"
          >
            {product.rating.toFixed(1)} (
            {t("reviewsCount", { count: product.reviewCount.toLocaleString() })}
            )
          </button>
          <p className="text-[28px] font-semibold tracking-[-0.03em]">
            ${product.price}
          </p>
          <p className="text-[15px] leading-[1.5] text-fg-secondary">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-4 text-[13px] text-fg-muted">
            {product.highlights.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>

          {product.options.map((group, groupIdx) => (
            <div key={groupIdx} className="flex flex-col gap-2.5">
              <span className="text-[13px] font-semibold text-fg">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.values.map((val, valIdx) => {
                  const selected = (selectedIndices[groupIdx] ?? 0) === valIdx;
                  return (
                    <button
                      key={`${groupIdx}-${valIdx}`}
                      type="button"
                      onClick={() =>
                        setSelectedIndices((prev) => {
                          const next = [...prev];
                          next[groupIdx] = valIdx;
                          return next;
                        })
                      }
                      aria-pressed={selected}
                      className={`py-2.5 px-3.5 rounded-[9px] border bg-panel text-[12px] font-semibold uppercase tracking-[0.02em] text-fg transition-all duration-180 hover:border-fg ${
                        selected
                          ? "border-fg shadow-[inset_0_0_0_1px_var(--color-ink)]"
                          : "border-line"
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-[112px_1fr] gap-2.5 mt-1.5">
            <div className="flex items-center justify-between border border-line rounded-[10px] px-2 h-[50px]">
              <button
                type="button"
                className="w-[30px] h-[30px] inline-flex items-center justify-center text-[16px] font-medium"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="text-[14px] font-semibold">{quantity}</span>
              <button
                type="button"
                className="w-[30px] h-[30px] inline-flex items-center justify-center text-[16px] font-medium"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="h-[50px] w-full rounded-[10px] bg-btn-dark text-btn-dark-fg text-[14px] font-semibold transition-colors duration-200 hover:bg-btn-dark-hover"
              onClick={handleAddToCart}
            >
              {addedFeedback ? t("addedToCart") : t("addToCart")}
            </button>
          </div>

          <button
            type="button"
            className="h-[50px] w-full rounded-[10px] bg-brand text-brand-fg text-[14px] font-semibold transition-colors duration-200 hover:bg-brand-hover"
            onClick={handleBuyNow}
          >
            {t("buyItNow")}
          </button>

          <Link
            href="/cart"
            className="text-center text-[12px] text-fg-muted underline underline-offset-4"
          >
            {t("morePaymentOptions")}
          </Link>

          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex items-center gap-2.5 text-[13px] text-fg-secondary">
              <TruckIcon />
              <span>{t("freeShipping")}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[13px] text-fg-secondary">
              <RefreshIcon />
              <span>{t("returnsGuarantee")}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[13px] text-fg-secondary">
              <ShieldIcon />
              <span>{t("secureCheckout")}</span>
            </div>
          </div>

          <AccordionList>
            {product.accordions.map((acc) => {
              const isOpen = openAccordion === acc.title;
              return (
                <AccordionItem
                  key={acc.title}
                  title={acc.title}
                  isOpen={isOpen}
                  onToggle={() => setOpenAccordion(isOpen ? null : acc.title)}
                >
                  <p>{acc.content}</p>
                </AccordionItem>
              );
            })}

            <div className="border-b border-line">
              <button
                type="button"
                onClick={openReviewsDrawer}
                className="w-full py-[18px] flex items-center justify-between gap-4 text-[14px] font-medium text-fg text-start cursor-pointer hover:opacity-75 transition-opacity"
              >
                <span>
                  {t("reviewsHeading", {
                    count: product.reviewCount.toLocaleString(),
                  })}
                </span>
                <span className="text-[13px] text-fg-muted">
                  {product.rating.toFixed(1)} ★
                </span>
              </button>
            </div>
          </AccordionList>
        </div>
      </div>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-header">
          <h2 id="related-heading" className="type-section-h2">
            {t("youMayAlsoLike")}
          </h2>
          <Link href="/shop" className="section-header-action">
            <span>{t("shopAllBracket")}</span>
          </Link>
        </div>

        <div className="product-grid-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>

      <ProductLightbox
        productName={product.name}
        images={product.images}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />

      <ProductReviewsDrawer
        isOpen={reviewsOpen}
        onClose={() => setReviewsOpen(false)}
        product={product}
        matchedReview={matchedReview}
      />
    </div>
  );
}
