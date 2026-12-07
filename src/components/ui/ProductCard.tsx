import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import styles from "./ProductCard.module.css";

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
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];

  return (
    <div
      className={
        mediaClassName ? `${styles.media} ${mediaClassName}` : styles.media
      }
    >
      {badgeText && (
        <div className={styles.badgeWrap}>
          <span className="badge-accent">{badgeText}</span>
        </div>
      )}
      <Image
        src={primary.src}
        alt={primary.alt}
        width={primary.width}
        height={primary.height}
        sizes={sizes}
        priority={priority}
        loading={eager ? "eager" : undefined}
        className={styles.imgPrimary}
      />
      {secondary.src !== primary.src && (
        <Image
          src={secondary.src}
          alt={secondary.alt}
          width={secondary.width}
          height={secondary.height}
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          className={styles.imgHover}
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
    <Link href={`/products/${product.slug}`} className={styles.card}>
      <ProductCardMedia
        product={product}
        badgeText={badgeText}
        sizes="(max-width: 809px) 48vw, (max-width: 1023px) 32vw, 24vw"
        priority={priority}
        eager={eager}
      />
      <div className={styles.meta}>
        <div className={styles.metaLeft}>
          <span className={styles.title}>{product.name}</span>
          <span className={styles.sub}>{product.subtitle}</span>
        </div>
        <span className={styles.priceRight}>${product.price}</span>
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
  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      <ProductCardMedia
        product={product}
        badgeText={badge}
        mediaClassName={styles.mediaCarousel}
        sizes="(max-width: 809px) 82vw, (max-width: 1023px) 46vw, 31vw"
        priority={priority}
        eager={eager}
      />
      <div className={styles.meta}>
        <div className={styles.metaLeft}>
          <span className={styles.title}>{product.name}</span>
          <span className={styles.sub}>
            {product.subcategory},{" "}
            <span className={styles.priceInline}>${product.price}</span>
          </span>
        </div>
        <span className={styles.viewTag}>[ VIEW ]</span>
      </div>
    </Link>
  );
}
