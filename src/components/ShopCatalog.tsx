"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  PRODUCTS,
  getCategoryCounts,
  type Product,
} from "@/data/products";
import { ProductCard } from "./ProductCard";
import { ChevronDown, CloseIcon, PlusIcon } from "./Icons";
import styles from "./Pages.module.css";

interface ShopCatalogProps {
  initialCategory?: string;
}

type PriceRange = "all" | "under-35" | "35-55" | "over-55";
type TagFilter = "all" | "best-seller" | "new";

const HEADINGS: Record<
  string,
  { title: string; subtitle: string; crumb: string }
> = {
  all: {
    title: "SHOP ALL",
    subtitle: "Sixteen products to fuel, train and lift.",
    crumb: "Shop all",
  },
  fuel: {
    title: "FUEL",
    subtitle: "Protein, hydration and energy with labels you can read.",
    crumb: "Fuel",
  },
  train: {
    title: "TRAIN",
    subtitle: "Tees, shorts, hoodies and bottles for daily sessions.",
    crumb: "Train",
  },
  lift: {
    title: "LIFT",
    subtitle: "Iron, bands and recovery tools for the home gym.",
    crumb: "Lift",
  },
  "best-sellers": {
    title: "BEST SELLERS",
    subtitle: "The pieces people reorder most.",
    crumb: "Best sellers",
  },
  "new-arrivals": {
    title: "NEW ARRIVALS",
    subtitle: "New pieces this month, tested for ninety days first.",
    crumb: "New arrivals",
  },
};

export function ShopCatalog({ initialCategory = "all" }: ShopCatalogProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeSub, setActiveSub] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [tagFilter, setTagFilter] = useState<TagFilter>("all");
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

  const activeFilterCount =
    (activeSub !== "All" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    (tagFilter !== "all" ? 1 : 0);

  const resetFilters = () => {
    setActiveSub("All");
    setPriceRange("all");
    setTagFilter("all");
  };

  const filtered = useMemo(() => {
    let list = [...baseProducts];

    if (activeSub !== "All") {
      list = list.filter((p) => p.subcategory === activeSub);
    }
    if (priceRange === "under-35") {
      list = list.filter((p) => p.price < 35);
    } else if (priceRange === "35-55") {
      list = list.filter((p) => p.price >= 35 && p.price <= 55);
    } else if (priceRange === "over-55") {
      list = list.filter((p) => p.price > 55);
    }

    if (tagFilter === "best-seller") {
      list = list.filter((p) => p.isBestSeller);
    } else if (tagFilter === "new") {
      list = list.filter((p) => p.isNewArrival);
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
      );
    } else {
      list.sort(
        (a, b) =>
          Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller))
      );
    }
    return list;
  }, [baseProducts, activeSub, priceRange, tagFilter, sortBy]);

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

      <div
        className={styles.shopCategoryPills}
        role="navigation"
        aria-label="Shop categories"
      >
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
          <button
            type="button"
            className={styles.filterToggleBtn}
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
          >
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className={styles.filterBadge}>{activeFilterCount}</span>
            )}
            <span
              className={styles.filterToggleIcon}
              style={{ transform: filtersOpen ? "rotate(45deg)" : "none" }}
            >
              <PlusIcon size={12} />
            </span>
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className={styles.clearFiltersBtn}
            >
              <CloseIcon size={12} />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className={styles.sortGroup}>
          <span>
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </span>
          <label htmlFor="shop-sort" className={styles.sortLabel}>
            SORT
          </label>
          <div className={styles.sortSelectWrap}>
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
            <span className={styles.sortSelectIcon} aria-hidden="true">
              <ChevronDown size={13} />
            </span>
          </div>
        </div>
      </div>

      {/* Collapsible Filter Panel */}
      <AnimatePresence initial={false}>
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className={styles.filterDrawerPanel}>
              <div className={styles.filterGroup}>
                <span className={styles.filterGroupTitle}>TYPE</span>
                <div className={styles.filterChipsWrap}>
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
              </div>

              <div className={styles.filterGroup}>
                <span className={styles.filterGroupTitle}>PRICE</span>
                <div className={styles.filterChipsWrap}>
                  {(
                    [
                      ["all", "All prices"],
                      ["under-35", "Under $35"],
                      ["35-55", "$35 – $55"],
                      ["over-55", "$55+"],
                    ] as [PriceRange, string][]
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPriceRange(val)}
                      className={`${styles.subChip} ${
                        priceRange === val ? styles.subChipActive : ""
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <span className={styles.filterGroupTitle}>HIGHLIGHT</span>
                <div className={styles.filterChipsWrap}>
                  {(
                    [
                      ["all", "All items"],
                      ["best-seller", "Best sellers"],
                      ["new", "New arrivals"],
                    ] as [TagFilter, string][]
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTagFilter(val)}
                      className={`${styles.subChip} ${
                        tagFilter === val ? styles.subChipActive : ""
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filtered.length === 0 ? (
        <div className={styles.emptyShopState}>
          <p className="type-h4">NO PRODUCTS MATCH THOSE FILTERS</p>
          <p style={{ color: "var(--color-ink-secondary)", fontSize: 14 }}>
            Try clearing a filter to see the full {meta.crumb.toLowerCase()}{" "}
            range.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-pill-dark"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className={styles.productGrid4}>
          {filtered.map((product, idx) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: Math.min(idx, 7) * 0.04,
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ProductCard
                product={product}
                variant="grid"
                showBadge
                priority={idx < 4}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Editorial About Chalk closing statement matching reference /shop */}
      <section className={styles.shopAboutBlock} aria-label="About CHALK">
        <p className={styles.shopAboutEyebrow}>ABOUT CHALK</p>
        <p className={`type-statement ${styles.shopAboutStatement}`}>
          Everything you need for the session,{" "}
          <span className={styles.shopAboutMuted}>in one place.</span> Clean
          fuel, training gear that lasts{" "}
          <span className={styles.shopAboutMuted}>and equipment that</span>{" "}
          earns its space at home.
        </p>
      </section>
    </div>
  );
}
