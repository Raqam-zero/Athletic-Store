"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import {
  PRODUCTS,
  getCategoryCounts,
  type Product,
} from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { ChevronDown, CloseIcon, PlusIcon } from "@/components/ui/Icons";
import type { PriceRange, TagFilter } from "./ShopFilterPanel";

const ShopFilterPanel = dynamic(
  () => import("./ShopFilterPanel").then((m) => m.ShopFilterPanel),
  { ssr: false }
);

interface ShopCatalogProps {
  initialCategory?: string;
  products?: Product[];
  counts?: ReturnType<typeof getCategoryCounts>;
}

const HEADING_KEYS: Record<
  string,
  {
    title:
      | "allTitle"
      | "fuelTitle"
      | "trainTitle"
      | "liftTitle"
      | "tracksuitsTitle"
      | "jacketsTitle"
      | "jerseysTitle"
      | "bagsTitle"
      | "fleeceTitle"
      | "pantsTitle"
      | "sneakersTitle"
      | "bestSellersTitle"
      | "newArrivalsTitle";
    subtitle:
      | "allSubtitle"
      | "fuelSubtitle"
      | "trainSubtitle"
      | "liftSubtitle"
      | "tracksuitsSubtitle"
      | "jacketsSubtitle"
      | "jerseysSubtitle"
      | "bagsSubtitle"
      | "fleeceSubtitle"
      | "pantsSubtitle"
      | "sneakersSubtitle"
      | "bestSellersSubtitle"
      | "newArrivalsSubtitle";
    crumb:
      | "allCrumb"
      | "fuelCrumb"
      | "trainCrumb"
      | "liftCrumb"
      | "tracksuitsCrumb"
      | "jacketsCrumb"
      | "jerseysCrumb"
      | "bagsCrumb"
      | "fleeceCrumb"
      | "pantsCrumb"
      | "sneakersCrumb"
      | "bestSellersCrumb"
      | "newArrivalsCrumb";
  }
> = {
  all: { title: "allTitle", subtitle: "allSubtitle", crumb: "allCrumb" },
  fuel: { title: "fuelTitle", subtitle: "fuelSubtitle", crumb: "fuelCrumb" },
  train: { title: "trainTitle", subtitle: "trainSubtitle", crumb: "trainCrumb" },
  lift: { title: "liftTitle", subtitle: "liftSubtitle", crumb: "liftCrumb" },
  tracksuits: {
    title: "tracksuitsTitle",
    subtitle: "tracksuitsSubtitle",
    crumb: "tracksuitsCrumb",
  },
  jackets: {
    title: "jacketsTitle",
    subtitle: "jacketsSubtitle",
    crumb: "jacketsCrumb",
  },
  jerseys: {
    title: "jerseysTitle",
    subtitle: "jerseysSubtitle",
    crumb: "jerseysCrumb",
  },
  bags: {
    title: "bagsTitle",
    subtitle: "bagsSubtitle",
    crumb: "bagsCrumb",
  },
  fleece: {
    title: "fleeceTitle",
    subtitle: "fleeceSubtitle",
    crumb: "fleeceCrumb",
  },
  pants: {
    title: "pantsTitle",
    subtitle: "pantsSubtitle",
    crumb: "pantsCrumb",
  },
  sneakers: {
    title: "sneakersTitle",
    subtitle: "sneakersSubtitle",
    crumb: "sneakersCrumb",
  },
  "best-sellers": {
    title: "bestSellersTitle",
    subtitle: "bestSellersSubtitle",
    crumb: "bestSellersCrumb",
  },
  "new-arrivals": {
    title: "newArrivalsTitle",
    subtitle: "newArrivalsSubtitle",
    crumb: "newArrivalsCrumb",
  },
};

const CAT_PILL_BASE =
  "inline-flex items-center gap-1.5 py-2.5 px-4 rounded-[10px] border text-[12px] font-semibold tracking-[0.03em] uppercase transition-all duration-200";
const CAT_PILL_INACTIVE =
  "border-line bg-panel text-fg hover:border-fg";
const CAT_PILL_ACTIVE =
  "bg-btn-dark border-btn-dark text-btn-dark-fg hover:bg-btn-dark hover:border-btn-dark hover:text-btn-dark-fg";

export function ShopCatalog({
  initialCategory = "all",
  products = PRODUCTS,
  counts: initialCounts,
}: ShopCatalogProps) {
  const t = useTranslations("Shop");
  const tNav = useTranslations("Nav");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeSub, setActiveSub] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [tagFilter, setTagFilter] = useState<TagFilter>("all");
  const [sortBy, setSortBy] = useState<string>("best-selling");

  const counts = initialCounts ?? getCategoryCounts();
  const keys = HEADING_KEYS[initialCategory] ?? HEADING_KEYS.all;
  const meta = {
    title: t(keys.title),
    subtitle: t(keys.subtitle),
    crumb: t(keys.crumb),
  };

  const baseProducts = useMemo<Product[]>(() => {
    if (initialCategory === "best-sellers") {
      return products.filter((p) => p.isBestSeller);
    }
    if (initialCategory === "new-arrivals") {
      return products.filter((p) => p.isNewArrival);
    }
    if (
      initialCategory === "fuel" ||
      initialCategory === "train" ||
      initialCategory === "lift" ||
      initialCategory === "tracksuits" ||
      initialCategory === "jackets" ||
      initialCategory === "jerseys" ||
      initialCategory === "bags" ||
      initialCategory === "fleece" ||
      initialCategory === "pants" ||
      initialCategory === "sneakers"
    ) {
      return products.filter((p) => p.category === initialCategory);
    }
    return products;
  }, [initialCategory, products]);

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
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">{tNav("home")}</Link>
        <span>/</span>
        <span className="breadcrumb-current">{meta.crumb}</span>
      </nav>

      <div className="flex items-end justify-between gap-6 mb-8 max-[1023px]:flex-col max-[1023px]:items-start">
        <h1 className="type-display-xl">{meta.title}</h1>
        <p className="text-[15px] text-fg-secondary max-w-[320px] text-end max-[1023px]:text-start">
          {meta.subtitle}
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2 mb-6"
        role="navigation"
        aria-label="Shop categories"
      >
        <Link
          href="/shop"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "all" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("all")}</span>
          <span className="opacity-80 font-medium">{counts.all}</span>
        </Link>
        <Link
          href="/shop/fuel"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "fuel" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("fuel")}</span>
          <span className="opacity-80 font-medium">{counts.fuel}</span>
        </Link>
        <Link
          href="/shop/train"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "train" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("train")}</span>
          <span className="opacity-80 font-medium">{counts.train}</span>
        </Link>
        <Link
          href="/shop/lift"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "lift" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("lift")}</span>
          <span className="opacity-80 font-medium">{counts.lift}</span>
        </Link>
        <Link
          href="/shop/tracksuits"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "tracksuits"
              ? CAT_PILL_ACTIVE
              : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("tracksuits")}</span>
          <span className="opacity-80 font-medium">{counts.tracksuits}</span>
        </Link>
        <Link
          href="/shop/jackets"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "jackets" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("jackets")}</span>
          <span className="opacity-80 font-medium">{counts.jackets}</span>
        </Link>
        <Link
          href="/shop/jerseys"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "jerseys" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("jerseys")}</span>
          <span className="opacity-80 font-medium">{counts.jerseys}</span>
        </Link>
        <Link
          href="/shop/bags"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "bags" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("bags")}</span>
          <span className="opacity-80 font-medium">{counts.bags}</span>
        </Link>
        <Link
          href="/shop/fleece"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "fleece" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("fleece")}</span>
          <span className="opacity-80 font-medium">{counts.fleece}</span>
        </Link>
        <Link
          href="/shop/pants"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "pants" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("pants")}</span>
          <span className="opacity-80 font-medium">{counts.pants}</span>
        </Link>
        <Link
          href="/shop/sneakers"
          className={`${CAT_PILL_BASE} ${
            initialCategory === "sneakers" ? CAT_PILL_ACTIVE : CAT_PILL_INACTIVE
          }`}
        >
          <span>{t("sneakers")}</span>
          <span className="opacity-80 font-medium">{counts.sneakers}</span>
        </Link>
      </div>

      <div className="flex items-center justify-between gap-4 py-3.5 border-t border-b border-line mb-6 max-[809px]:flex-row max-[809px]:flex-wrap">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-fg py-1.5 pe-2.5 transition-opacity duration-200 hover:opacity-70"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
          >
            <span>{t("filters")}</span>
            {activeFilterCount > 0 && (
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-btn-dark text-btn-dark-fg text-[11px] font-semibold inline-flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
            <span
              className="inline-flex items-center justify-center transition-transform duration-250 ease-[var(--ease-expo)]"
              style={{ transform: filtersOpen ? "rotate(45deg)" : "none" }}
            >
              <PlusIcon size={12} />
            </span>
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 py-[5px] px-2.5 rounded-[6px] bg-panel-pill text-[12px] font-medium text-fg-secondary hover:text-fg"
            >
              <CloseIcon size={12} />
              <span>{t("clear")}</span>
            </button>
          )}
        </div>

        <div className="inline-flex items-center gap-3.5 text-[13px] text-fg-muted whitespace-nowrap">
          <span>
            {filtered.length === 1
              ? t("productSingular", { count: filtered.length })
              : t("productPlural", { count: filtered.length })}
          </span>
          <label
            htmlFor="shop-sort"
            className="text-[11px] font-semibold tracking-[0.05em]"
          >
            {t("sort")}
          </label>
          <div className="chalk-sort-select-wrap relative inline-flex items-center text-fg">
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="chalk-sort-select"
            >
              <option value="best-selling">{t("bestSelling")}</option>
              <option value="newest">{t("newest")}</option>
              <option value="price-asc">{t("priceAsc")}</option>
              <option value="price-desc">{t("priceDesc")}</option>
            </select>
            <span
              className="chalk-sort-select-icon absolute end-0.5 top-1/2 -translate-y-1/2 pointer-events-none inline-flex items-center justify-center text-fg transition-[transform,opacity] duration-250 ease-[var(--ease-expo)]"
              aria-hidden="true"
            >
              <ChevronDown size={13} />
            </span>
          </div>
        </div>
      </div>

      {filtersOpen && (
        <ShopFilterPanel
          isOpen={filtersOpen}
          subcategories={subcategories}
          activeSub={activeSub}
          priceRange={priceRange}
          tagFilter={tagFilter}
          onSelectSub={setActiveSub}
          onSelectPrice={setPriceRange}
          onSelectTag={setTagFilter}
        />
      )}

      {filtered.length === 0 ? (
        <div className="py-16 px-6 rounded-card bg-panel-card flex flex-col items-center text-center gap-3.5">
          <p className="type-h4">{t("noMatchTitle")}</p>
          <p className="text-fg-secondary text-[14px]">
            {t("noMatchHint", { range: meta.crumb.toLowerCase() })}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-pill-dark"
          >
            {t("resetFilters")}
          </button>
        </div>
      ) : (
        <div className="product-grid-4">
          {filtered.map((product, idx) => (
            <div key={product.slug}>
              <ProductCard product={product} priority={idx < 4} />
            </div>
          ))}
        </div>
      )}

      {/* Editorial About Chalk closing statement matching reference /shop */}
      <section
        className="mt-24 pt-12 border-t border-line grid grid-cols-[240px_1fr] gap-8 items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-4 max-[1023px]:mt-16"
        aria-label={t("aboutChalk")}
      >
        <p className="text-[12px] font-semibold tracking-[0.05em] uppercase text-fg-muted pt-2">
          {t("aboutChalk")}
        </p>
        <p className="type-statement max-w-[780px] text-fg">
          {t("closingPart1")}
          <span className="text-fg-muted">{t("closingMuted1")}</span>
          {t("closingPart2")}
          <span className="text-fg-muted">{t("closingMuted2")}</span>
          {t("closingPart3")}
        </p>
      </section>
    </div>
  );
}
