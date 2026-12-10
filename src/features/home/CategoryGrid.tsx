"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { CATEGORY_CARDS, type CategoryCardData } from "@/data/home";
import { PRODUCTS } from "@/data/products";
import { PlusIcon } from "@/components/ui/Icons";

interface CategoryGridProps {
  categories?: CategoryCardData[];
  totalProducts?: number;
}

export function CategoryGrid({
  categories = CATEGORY_CARDS,
  totalProducts = PRODUCTS.length,
}: CategoryGridProps) {
  const t = useTranslations("Home");
  const featuredCategories = categories.slice(0, 4);

  return (
    <section
      className="home-section"
      aria-labelledby="shop-by-category-heading"
    >
      <div className="section-header">
        <h2 id="shop-by-category-heading" className="type-section-h2">
          {t("shopByCategory")}
        </h2>
        <Link href="/shop" className="section-header-action">
          <span className="section-header-link">
            {t("productsRanges", { count: totalProducts })}
          </span>
          <PlusIcon size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-[var(--grid-gap)] max-[1023px]:grid-cols-2 max-[809px]:grid-cols-1 max-[809px]:gap-6">
        {featuredCategories.map((cat) => (
          <div key={cat.slug}>
            <Link
              href={`/shop/${cat.slug}`}
              className="group flex flex-col gap-3.5"
            >
              <div className="relative w-full aspect-[1161/1354] rounded-card overflow-hidden bg-panel-pill">
                <div className="absolute top-3.5 left-3.5 right-3.5 z-[4] flex items-center justify-between">
                  <span className="badge-white">
                    {t("productsCount", { count: cat.count })}
                  </span>
                  <span
                    className="w-7 h-7 rounded-[6px] bg-btn-light text-btn-light-fg inline-flex items-center justify-center transition-transform duration-300 ease-[var(--ease-expo)] group-hover:rotate-90"
                    aria-hidden="true"
                  >
                    <PlusIcon size={13} />
                  </span>
                </div>
                <Image
                  src={cat.primaryImage}
                  alt={cat.alt}
                  width={cat.width}
                  height={cat.height}
                  sizes="(max-width: 809px) 94vw, (max-width: 1023px) 48vw, 24vw"
                  className="absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[450ms,800ms] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                />
                <Image
                  src={cat.hoverImage}
                  alt={`${cat.title} range alternate view`}
                  width={cat.width}
                  height={cat.height}
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 809px) 94vw, (max-width: 1023px) 48vw, 24vw"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-[opacity,transform] duration-[450ms,800ms] ease-[var(--ease-expo)] group-hover:opacity-100 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="type-h4">{cat.title}</h3>
                <p className="text-[14px] text-fg-secondary">
                  {cat.description}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
