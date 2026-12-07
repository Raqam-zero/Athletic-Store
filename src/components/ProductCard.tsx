import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  variant?: "grid" | "carousel";
  showBadge?: boolean;
  forceNewBadge?: boolean;
  priority?: boolean;
  eager?: boolean;
}

export function ProductCard({
  product,
  variant = "grid",
  showBadge = true,
  forceNewBadge = false,
  priority = false,
  eager = false,
}: ProductCardProps) {
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];
  const badgeText = forceNewBadge ? "NEW" : showBadge ? product.badge : undefined;

  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      <div
        className={`${styles.media} ${
          variant === "carousel" ? styles.mediaCarousel : ""
        }`}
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
          sizes={
            variant === "carousel"
              ? "(max-width: 809px) 82vw, (max-width: 1023px) 46vw, 31vw"
              : "(max-width: 809px) 48vw, (max-width: 1023px) 32vw, 24vw"
          }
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
            sizes={
              variant === "carousel"
                ? "(max-width: 809px) 82vw, (max-width: 1023px) 46vw, 31vw"
                : "(max-width: 809px) 48vw, (max-width: 1023px) 32vw, 24vw"
            }
            loading={eager ? "eager" : undefined}
            className={styles.imgHover}
          />
        )}
      </div>

      {variant === "carousel" ? (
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
      ) : (
        <div className={styles.meta}>
          <div className={styles.metaLeft}>
            <span className={styles.title}>{product.name}</span>
            <span className={styles.sub}>{product.subtitle}</span>
          </div>
          <span className={styles.priceRight}>${product.price}</span>
        </div>
      )}
    </Link>
  );
}
