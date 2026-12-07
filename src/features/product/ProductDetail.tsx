"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PRODUCTS, type Product } from "@/data/products";
import { REVIEWS } from "@/data/reviews";
import { useCartStore } from "@/store/useCartStore";
import { AccordionItem, AccordionList } from "@/components/ui/Accordion";
import { ProductCard } from "@/components/ui/ProductCard";
import { RefreshIcon, ShieldIcon, TruckIcon } from "@/components/ui/Icons";
import { ProductLightbox } from "./ProductLightbox";
import styles from "./ProductDetail.module.css";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(product.options.map((opt) => [opt.label, opt.values[0]]))
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const variantLabel = product.options
    .map((opt) => `${opt.label}: ${selectedOptions[opt.label]}`)
    .join(" / ");

  const matchedReview = REVIEWS.find((r) => r.productSlug === product.slug);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category)
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, variantLabel, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleBuyNow = () => {
    addItem(product, variantLabel, quantity);
    router.push("/cart");
  };

  const toggleReviewsAccordion = () => {
    setOpenAccordion((prev) => (prev === "Reviews" ? null : "Reviews"));
  };

  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className={styles.pdpGrid}>
        <div className={styles.pdpGallery}>
          {product.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={styles.pdpImageCard}
              aria-label={`Zoom ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={idx < 2}
                loading="eager"
                sizes="(max-width: 1023px) 48vw, 32vw"
                className={styles.pdpImg}
              />
            </button>
          ))}
        </div>

        <div className={styles.pdpBuyBox}>
          <span className={styles.pdpCat}>
            <Link href={`/shop/${product.category}`}>
              {product.categoryLabel.toUpperCase()}
            </Link>{" "}
            / {product.subcategory.toUpperCase()}
          </span>
          <h1 className={styles.pdpTitle}>{product.name}</h1>
          <button
            type="button"
            onClick={toggleReviewsAccordion}
            className={styles.pdpRating}
            style={{ alignSelf: "flex-start" }}
          >
            {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()}{" "}
            reviews)
          </button>
          <p className={styles.pdpPrice}>${product.price}</p>
          <p className={styles.pdpDesc}>{product.description}</p>

          <div className={styles.pdpHighlights}>
            {product.highlights.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>

          {product.options.map((group) => (
            <div key={group.label} className={styles.optionGroup}>
              <span className={styles.optionLabel}>{group.label}</span>
              <div className={styles.optionPills}>
                {group.values.map((val) => {
                  const selected = selectedOptions[group.label] === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() =>
                        setSelectedOptions((prev) => ({
                          ...prev,
                          [group.label]: val,
                        }))
                      }
                      aria-pressed={selected}
                      className={`${styles.optionPill} ${
                        selected ? styles.optionPillSelected : ""
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className={styles.pdpCartRow}>
            <div className={styles.pdpQty}>
              <button
                type="button"
                className={styles.pdpQtyBtn}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className={styles.pdpQtyVal}>{quantity}</span>
              <button
                type="button"
                className={styles.pdpQtyBtn}
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              className={styles.pdpAddBtn}
              onClick={handleAddToCart}
            >
              {addedFeedback ? "Added to cart" : "Add to cart"}
            </button>
          </div>

          <button
            type="button"
            className={styles.pdpBuyNow}
            onClick={handleBuyNow}
          >
            Buy it now
          </button>

          <Link href="/cart" className={styles.pdpMorePay}>
            More payment options
          </Link>

          <div className={styles.pdpTrustList}>
            <div className={styles.pdpTrustRow}>
              <TruckIcon />
              <span>Free shipping over $60, 2 to 5 days</span>
            </div>
            <div className={styles.pdpTrustRow}>
              <RefreshIcon />
              <span>30-day returns, taste guarantee on fuel</span>
            </div>
            <div className={styles.pdpTrustRow}>
              <ShieldIcon />
              <span>Secure checkout: Shop Pay, Apple Pay, cards</span>
            </div>
          </div>

          <AccordionList>
            {product.accordions.map((acc) => {
              const isOpen = openAccordion === acc.title;
              return (
                <AccordionItem
                  key={acc.title}
                  title={acc.title}
                  isOpen={isOpen}
                  onToggle={() => setOpenAccordion(isOpen ? null : acc.title)}
                >
                  <p>{acc.content}</p>
                </AccordionItem>
              );
            })}

            {matchedReview && (
              <AccordionItem
                title={`Reviews (${product.reviewCount.toLocaleString()})`}
                isOpen={openAccordion === "Reviews"}
                onToggle={toggleReviewsAccordion}
              >
                <p style={{ color: "var(--color-ink)", marginBottom: 6 }}>
                  {matchedReview.quote}
                </p>
                <p style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>
                  {matchedReview.handle} · {matchedReview.role} ·{" "}
                  {product.rating.toFixed(1)} / 5.0
                </p>
              </AccordionItem>
            )}
          </AccordionList>
        </div>
      </div>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-header">
          <h2 id="related-heading" className="type-section-h2">
            YOU MAY ALSO LIKE
          </h2>
          <Link href="/shop" className="section-header-action">
            <span>[ SHOP ALL ]</span>
          </Link>
        </div>

        <div className="product-grid-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} eager />
          ))}
        </div>
      </section>

      <ProductLightbox
        productName={product.name}
        images={product.images}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </div>
  );
}
