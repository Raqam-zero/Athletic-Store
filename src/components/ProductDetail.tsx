"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";
import { PlusIcon, RefreshIcon, ShieldIcon, TruckIcon } from "./Icons";
import styles from "./Pages.module.css";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        product.options.map((opt) => [opt.label, opt.values[0]])
      )
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const variantLabel = product.options
    .map((opt) => `${opt.label}: ${selectedOptions[opt.label]}`)
    .join(" / ");

  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category)
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, variantLabel, quantity);
  };

  const handleBuyNow = () => {
    addItem(product, variantLabel, quantity);
    router.push("/cart");
  };

  return (
    <div className={styles.pageWrap}>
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
            <div key={img.src} className={styles.pdpImageCard}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={idx < 2}
                sizes="(max-width: 1023px) 48vw, 32vw"
                className={styles.pdpImg}
              />
            </div>
          ))}
        </div>

        <div className={styles.pdpBuyBox}>
          <span className={styles.pdpCat}>
            {product.categoryLabel.toUpperCase()} /{" "}
            {product.subcategory.toUpperCase()}
          </span>
          <h1 className={styles.pdpTitle}>{product.name}</h1>
          <span className={styles.pdpRating}>
            {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()}{" "}
            reviews)
          </span>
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
              Add to cart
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

          <div className={styles.accordionList}>
            {product.accordions.map((acc) => {
              const open = openAccordion === acc.title;
              return (
                <div key={acc.title} className={styles.accordionItem}>
                  <button
                    type="button"
                    className={styles.accordionTrigger}
                    onClick={() => setOpenAccordion(open ? null : acc.title)}
                    aria-expanded={open}
                  >
                    <span>{acc.title}</span>
                    <span
                      className={`${styles.accordionIcon} ${
                        open ? styles.accordionIconOpen : ""
                      }`}
                    >
                      <PlusIcon size={12} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className={styles.accordionBody}>{acc.content}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <section className={styles.relatedSection} aria-labelledby="related-heading">
        <div className="section-header">
          <h2 id="related-heading" className="type-section-h2">
            YOU MAY ALSO LIKE
          </h2>
          <Link href="/shop" className="section-header-action">
            <span>[ SHOP ALL ]</span>
          </Link>
        </div>

        <div className={styles.productGrid4}>
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} variant="grid" showBadge />
          ))}
        </div>
      </section>
    </div>
  );
}
