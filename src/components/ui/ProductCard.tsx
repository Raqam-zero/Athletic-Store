"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Product } from "@/data/products";

interface ProductCardMediaProps {
  product: Product;
  badgeText?: string | null;
  sizes: string;
  mediaClassName?: string;
  priority?: boolean;
  eager?: boolean;
}

function ProductCardMedia({
  product,
  badgeText,
  sizes,
  mediaClassName,
  priority = false,
  eager = false,
}: ProductCardMediaProps) {
  const t = useTranslations("Product");
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];

  const localizedBadge =
    badgeText === "BEST SELLER"
      ? t("badgeBestSeller")
      : badgeText === "NEW"
        ? t("badgeNew")
        : badgeText;

  return (
    <div
      className={`relative w-full aspect-square rounded-card bg-panel-card overflow-hidden${
        mediaClassName ? ` ${mediaClassName}` : ""
      }`}
    >
      {localizedBadge && (
        <div className="absolute top-3 start-3 z-[3]">
          <span className="badge-accent">{localizedBadge}</span>
        </div>
      )}
      <Image
        src={primary.src}
        alt={primary.alt}
        width={primary.width}
        height={primary.height}
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={eager ? "eager" : undefined}
        className="absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[450ms,800ms] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
      />
      {secondary.src !== primary.src && (
        <Image
          src={secondary.src}
          alt={secondary.alt}
          width={secondary.width}
          height={secondary.height}
          sizes={sizes}
          loading="lazy"
          fetchPriority="low"
          className="absolute inset-0 w-full h-full object-cover opacity-0 scale-100 transition-[opacity,transform] duration-[450ms,800ms] ease-[var(--ease-expo)] group-hover:opacity-100 group-hover:scale-[1.04]"
        />
      )}
    </div>
  );
}

export interface ProductCardProps {
  product: Product;
  /** Override badge label; pass `null` to hide, or omit to use `product.badge`. */
  badge?: string | null;
  priority?: boolean;
  eager?: boolean;
}

export function ProductCard({
  product,
  badge,
  priority = false,
  eager = false,
}: ProductCardProps) {
  const badgeText = badge === undefined ? product.badge : badge;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col gap-3"
    >
      <ProductCardMedia
        product={product}
        badgeText={badgeText}
        sizes="(max-width: 809px) 48vw, (max-width: 1023px) 32vw, 24vw"
        priority={priority}
        eager={eager}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-[3px] min-w-0">
          <span className="text-[13px] font-semibold leading-[1.3] tracking-[0.01em] uppercase text-fg">
            {product.name}
          </span>
          <span className="text-[13px] font-normal text-fg-muted leading-[1.35]">
            {product.subtitle}
          </span>
        </div>
        <span className="text-[14px] font-semibold text-fg whitespace-nowrap">
          ${product.price}
        </span>
      </div>
    </Link>
  );
}

export interface ProductCarouselCardProps {
  product: Product;
  badge?: string | null;
  priority?: boolean;
  eager?: boolean;
}

export function ProductCarouselCard({
  product,
  badge = null,
  priority = false,
  eager = false,
}: ProductCarouselCardProps) {
  const t = useTranslations("Product");

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col gap-3"
    >
      <ProductCardMedia
        product={product}
        badgeText={badge}
        mediaClassName="!aspect-[4/5]"
        sizes="(max-width: 809px) 82vw, (max-width: 1023px) 46vw, 31vw"
        priority={priority}
        eager={eager}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-[3px] min-w-0">
          <span className="text-[13px] font-semibold leading-[1.3] tracking-[0.01em] uppercase text-fg">
            {product.name}
          </span>
          <span className="text-[13px] font-normal text-fg-muted leading-[1.35]">
            {product.subcategory},{" "}
            <span className="text-fg font-semibold">${product.price}</span>
          </span>
        </div>
        <span className="text-[12px] font-semibold tracking-[0.02em] text-fg whitespace-nowrap transition-opacity duration-200 group-hover:opacity-60">
          {t("viewBracket")}
        </span>
      </div>
    </Link>
  );
}
