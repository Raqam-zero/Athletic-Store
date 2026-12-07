"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { REVIEWS, type ReviewItem } from "@/data/reviews";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { useHorizontalSwipe } from "@/hooks/useCarouselDrag";

const ARROW_BTN_CLASS =
  "w-[34px] h-[34px] rounded-[8px] border border-line bg-panel text-fg inline-flex items-center justify-center transition-colors duration-200 hover:bg-panel-pill hover:border-line-strong";

interface ReviewsCarouselProps {
  reviews?: ReviewItem[];
}

export function ReviewsCarousel({
  reviews = REVIEWS,
}: ReviewsCarouselProps) {
  const [index, setIndex] = useState(0);
  const review = reviews[index] ?? reviews[0];

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  const { isDragging, swipeHandlers } = useHorizontalSwipe({
    onPrev: prev,
    onNext: next,
  });

  return (
    <section className="home-section" aria-label="Verified customer reviews">
      <div
        {...swipeHandlers}
        className={`max-w-[1180px] mx-auto grid grid-cols-[440px_1fr] gap-16 items-center max-[1023px]:grid-cols-[320px_1fr] max-[1023px]:gap-9 max-[809px]:grid-cols-1 max-[809px]:gap-6 ${
          isDragging ? "cursor-grabbing select-none [&_a]:pointer-events-none" : "cursor-grab"
        }`}
      >
        <div className="relative w-full aspect-[440/560] max-[809px]:aspect-[4/4.6] rounded-card overflow-hidden bg-panel-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Image
                src={review.portraitImage}
                alt={review.portraitAlt}
                width={review.portraitWidth}
                height={review.portraitHeight}
                sizes="(max-width: 809px) 92vw, 440px"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 z-[3] text-[12px] font-semibold tracking-[0.03em] uppercase text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.35)]">
                {review.handle.toUpperCase()}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-8" data-no-text-anim>
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col gap-8"
            >
              <blockquote className="type-statement text-fg">
                {review.quote}
              </blockquote>

              <div className="w-full h-px bg-line" />

              <div className="flex items-center justify-between gap-5 max-[809px]:flex-col max-[809px]:items-start">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[14px] font-semibold text-fg">
                    {review.handle}
                  </span>
                  <span className="text-[13px] text-fg-muted">
                    {review.role}
                  </span>
                </div>

                <Link
                  href={`/products/${review.productSlug}`}
                  className="inline-flex items-center gap-3 py-1.5 pr-2.5 pl-1.5 rounded-[10px] transition-colors duration-200 hover:bg-panel-card"
                >
                  <Image
                    src={review.productImage}
                    alt={review.productName}
                    width={88}
                    height={88}
                    className="w-11 h-11 rounded-[8px] bg-panel-card object-cover"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.02em]">
                      {review.productName}
                    </span>
                    <span className="text-[13px] text-fg-secondary">
                      {review.productPrice}
                    </span>
                  </div>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[13px] font-semibold tabular-nums">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(reviews.length).padStart(2, "0")}
            </span>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                className={ARROW_BTN_CLASS}
                onClick={prev}
                aria-label="Previous review"
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className={ARROW_BTN_CLASS}
                onClick={next}
                aria-label="Next review"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
