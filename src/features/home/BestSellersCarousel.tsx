"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getProductsByCategory, type Product } from "@/data/products";
import { ProductCarouselCard } from "@/components/ui/ProductCard";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { useHorizontalDragScroll } from "@/hooks/useCarouselDrag";

const ARROW_BTN_CLASS =
  "w-[34px] h-[34px] rounded-[8px] border border-line bg-panel text-fg inline-flex items-center justify-center transition-colors duration-200 hover:bg-panel-pill hover:border-line-strong";

interface BestSellersCarouselProps {
  products?: Product[];
}

export function BestSellersCarousel({
  products,
}: BestSellersCarouselProps) {
  const t = useTranslations("Home");
  const trackRef = useRef<HTMLDivElement>(null);
  const { isDragging, dragHandlers } = useHorizontalDragScroll(trackRef);
  const bestSellers = products ?? getProductsByCategory("best-sellers");

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.65);
    const isRtl = getComputedStyle(el).direction === "rtl";
    const delta = isRtl ? -direction * distance : direction * distance;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="home-section" aria-labelledby="best-sellers-heading">
      <div className="section-header">
        <h2 id="best-sellers-heading" className="type-section-h2">
          {t("bestSellers")}
        </h2>
        <div className="section-header-action">
          <Link href="/shop/best-sellers" className="section-header-link">
            {t("updatedMonday")}
          </Link>
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              className={ARROW_BTN_CLASS}
              onClick={() => scrollByCard(-1)}
              aria-label="Previous best sellers"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className={ARROW_BTN_CLASS}
              onClick={() => scrollByCard(1)}
              aria-label="Next best sellers"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        {...dragHandlers}
        className={`chalk-carousel-track flex gap-[var(--grid-gap)] overflow-x-auto pb-1 ${
          isDragging
            ? "snap-none cursor-grabbing select-none"
            : "snap-x snap-mandatory cursor-grab"
        }`}
      >
        {bestSellers.map((product) => (
          <div
            key={product.slug}
            className="flex-none w-[calc((100%-32px)/3.15)] max-[1023px]:w-[calc((100%-16px)/2.15)] max-[809px]:w-[78%] snap-start"
          >
            <ProductCarouselCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
