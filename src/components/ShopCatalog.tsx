"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  PRODUCTS,
  getCategoryCounts,
  type Product,
} from "@/data/products";
import { ProductCard } from "./ProductCard";
import styles from "./Pages.module.css";

interface ShopCatalogProps {
  initialCategory?: string;
}

const HEADINGS: Record<string, { title: string; subtitle: string; crumb: string }> = {
  all: {
    title: "SHOP ALL",
    subtitle: "Sixteen essentials to fuel, train and lift.",
    crumb: "Shop all",
  },
  fuel: {
    title: "FUEL",
    subtitle: "Protein, hydration and energy with labels you can read.",
    crumb: "Fuel",
  },
  train: {
    title: "TRAIN",
    subtitle: "Heavyweight apparel, caps and bottles built for daily sessions.",
    crumb: "Train",
  },
  lift: {
    title: "LIFT",
    subtitle: "Single-cast iron, bands and recovery tools for the home gym.",
    crumb: "Lift",
  },
  "best-sellers": {
    title: "BEST SELLERS",
    subtitle: "The pieces our community reorders every month.",
    crumb: "Best sellers",
  },
  "new-arrivals": {
    title: "NEW ARRIVALS",
    subtitle: "Week 46 drop across fuel, train and lift.",
    crumb: "New arrivals",
  },
};

export function ShopCatalog({ initialCategory = "all" }: ShopCatalogProps) {
  const [activeSub, setActiveSub] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("best-selling");

  const counts = getCategoryCounts();
  const meta = HEADINGS[initialCategory] ?? HEADINGS.all;

  const baseProducts = useMemo<Product[]>(() => {
    if (initialCategory === "best-sellers") {
      return PRODUCTS.filter((p) => p.isBestSeller);
    }
    if (initialCategory === "new-arrivals") {
      return PRODUCTS.filter((p) => p.isNewArrival);
    }
    if (
      initialCategory === "fuel" ||
      initialCategory === "train" ||
      initialCategory === "lift"
    ) {
      return PRODUCTS.filter((p) => p.category === initialCategory);
    }
    return PRODUCTS;
  }, [initialCategory]);

  const subcategories = useMemo(() => {
    const uniq = Array.from(new Set(baseProducts.map((p) => p.subcategory)));
    return ["All", ...uniq];
  }, [baseProducts]);

  const filtered = useMemo(() => {
    const list =
      activeSub === "All"
        ? [...baseProducts]
        : baseProducts.filter((p) => p.subcategory === activeSub);

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") {
      list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else {
      list.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
    }
    return list;
  }, [baseProducts, activeSub, sortBy]);

  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">{meta.crumb}</span>
      </nav>

      <div className={styles.shopHeroRow}>
        <h1 className="type-display-xl">{meta.title}</h1>
        <p className={styles.shopSubtitle}>{meta.subtitle}</p>
      </div>

      <div className={styles.shopCategoryPills} role="navigation" aria-label="Shop categories">
        <Link
          href="/shop"
          className={`${styles.catPill} ${
            initialCategory === "all" ? styles.catPillActive : ""
          }`}
        >
          <span>ALL</span>
          <span className={styles.catPillCount}>{counts.all}</span>
        </Link>
        <Link
          href="/shop/fuel"
          className={`${styles.catPill} ${
            initialCategory === "fuel" ? styles.catPillActive : ""
          }`}
        >
          <span>FUEL</span>
          <span className={styles.catPillCount}>{counts.fuel}</span>
        </Link>
        <Link
          href="/shop/train"
          className={`${styles.catPill} ${
            initialCategory === "train" ? styles.catPillActive : ""
          }`}
        >
          <span>TRAIN</span>
          <span className={styles.catPillCount}>{counts.train}</span>
        </Link>
        <Link
          href="/shop/lift"
          className={`${styles.catPill} ${
            initialCategory === "lift" ? styles.catPillActive : ""
          }`}
        >
          <span>LIFT</span>
          <span className={styles.catPillCount}>{counts.lift}</span>
        </Link>
      </div>

      <div className={styles.shopToolbar}>
        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>Filters</span>
          {subcategories.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setActiveSub(sub)}
              className={`${styles.subChip} ${
                activeSub === sub ? styles.subChipActive : ""
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className={styles.sortGroup}>
          <span>{filtered.length} products</span>
          <label htmlFor="shop-sort">SORT</label>
          <select
            id="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={styles.sortSelect}
          >
            <option value="best-selling">Best selling</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className={styles.productGrid4}>
        {filtered.map((product, idx) => (
          <ProductCard
            key={product.slug}
            product={product}
            variant="grid"
            showBadge
            priority={idx < 4}
          />
        ))}
      </div>
    </div>
  );
}
