"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { getProductsByCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import styles from "./HomeSections.module.css";

export function BestSellersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const bestSellers = getProductsByCategory("best-sellers");

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section className={styles.section} aria-labelledby="best-sellers-heading">
      <div className="section-header">
        <h2 id="best-sellers-heading" className="type-section-h2">
          BEST SELLERS
        </h2>
        <div className="section-header-action">
          <Link href="/shop/best-sellers" className="section-header-link">
            UPDATED EVERY MONDAY
          </Link>
          <div className={styles.carouselArrows}>
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll best sellers left"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={() => scrollByCard(1)}
              aria-label="Scroll best sellers right"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      <div ref={trackRef} className={styles.carouselTrack}>
        {bestSellers.map((product) => (
          <div key={product.slug} className={styles.carouselItem}>
            <ProductCard
              product={product}
              variant="carousel"
              showBadge={false}
              eager
            />
          </div>
        ))}
      </div>
    </section>
  );
}
