"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { REVIEWS } from "@/data/reviews";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import styles from "./HomeSections.module.css";

export function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const review = REVIEWS[index];

  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % REVIEWS.length);

  return (
    <section className={styles.section} aria-label="Verified customer reviews">
      <div className={styles.reviewsWrap}>
        <div className={styles.reviewPhotoBox}>
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              style={{ position: "absolute", inset: 0 }}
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
                className={styles.reviewPhotoImg}
              />
              <span className={styles.reviewHandleOverlay}>
                {review.handle.toUpperCase()}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.reviewRight}>
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ display: "flex", flexDirection: "column", gap: 32 }}
            >
              <blockquote className={`type-statement ${styles.reviewQuote}`}>
                {review.quote}
              </blockquote>

              <div className={styles.reviewDivider} />

              <div className={styles.reviewMetaRow}>
                <div className={styles.reviewAuthor}>
                  <span className={styles.reviewAuthorHandle}>
                    {review.handle}
                  </span>
                  <span className={styles.reviewAuthorRole}>{review.role}</span>
                </div>

                <Link
                  href={`/products/${review.productSlug}`}
                  className={styles.reviewProductChip}
                >
                  <Image
                    src={review.productImage}
                    alt={review.productName}
                    width={88}
                    height={88}
                    className={styles.reviewProductThumb}
                  />
                  <div className={styles.reviewProductText}>
                    <span className={styles.reviewProductName}>
                      {review.productName}
                    </span>
                    <span className={styles.reviewProductPrice}>
                      {review.productPrice}
                    </span>
                  </div>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.reviewFooter}>
            <span className={styles.reviewCounter}>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(REVIEWS.length).padStart(2, "0")}
            </span>

            <div className={styles.carouselArrows}>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={prev}
                aria-label="Previous review"
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className={styles.arrowBtn}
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
