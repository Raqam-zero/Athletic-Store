"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ReturnArrow } from "@/components/Icons";
import drawerStyles from "@/components/CartDrawer.module.css";
import styles from "@/components/Pages.module.css";

const PAIRS_SLUGS = [
  "whey-isolate",
  "training-tee",
  "hex-dumbbell-pair",
  "electrolyte-mix",
];

export default function CartPage() {
  const {
    items,
    subtotal,
    freeShippingThreshold,
    remainingForFreeShipping,
    orderNote,
    setOrderNote,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);

  const pairsProducts = PAIRS_SLUGS.map((s) => getProductBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  const progress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleCheckout = () => {
    if (items.length === 0) return;
    setCheckedOut(true);
    window.setTimeout(() => {
      clearCart();
      setCheckedOut(false);
    }, 2200);
  };

  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">Cart</span>
      </nav>

      <h1 className="type-display-xl">YOUR CART</h1>

      <div className={styles.cartLayout}>
        <div>
          <p className={styles.faqGroupLabel}>TOTAL</p>
          <p className={styles.cartTotalHero}>${subtotal}</p>
          <p className={drawerStyles.shippingText}>
            {remainingForFreeShipping === 0
              ? "You unlocked free US shipping."
              : `You’re $${remainingForFreeShipping} away from free shipping`}
          </p>
          <div className={drawerStyles.shippingBar} style={{ maxWidth: 360, marginBottom: 24 }}>
            <div
              className={drawerStyles.shippingFill}
              style={{ width: `${progress}%` }}
            />
          </div>

          {items.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
              <p style={{ fontSize: 15, color: "var(--color-ink-secondary)" }}>
                Your cart is empty.
              </p>
              <Link href="/shop" className="btn-pill-dark">
                <span>SHOP ALL</span>
                <ReturnArrow />
              </Link>
            </div>
          ) : (
            <div className={drawerStyles.list} style={{ marginTop: 12 }}>
              {items.map((item) => (
                <div key={item.id} className={drawerStyles.item}>
                  <Link href={`/products/${item.slug}`} className={drawerStyles.thumb}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={160}
                      height={160}
                      className={drawerStyles.thumbImg}
                    />
                  </Link>
                  <div className={drawerStyles.itemInfo}>
                    <div>
                      <div className={drawerStyles.itemHead}>
                        <Link
                          href={`/products/${item.slug}`}
                          className={drawerStyles.itemName}
                        >
                          {item.name}
                        </Link>
                        <span className={drawerStyles.itemPrice}>
                          ${item.price * item.quantity}
                        </span>
                      </div>
                      <p className={drawerStyles.itemVariant}>
                        {item.variantLabel}
                      </p>
                    </div>
                    <div className={drawerStyles.itemActions}>
                      <div className={drawerStyles.qty}>
                        <button
                          type="button"
                          className={drawerStyles.qtyBtn}
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className={drawerStyles.qtyVal}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className={drawerStyles.qtyBtn}
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className={drawerStyles.removeBtn}
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ fontSize: 13, color: "var(--color-ink-muted)" }}>
            Taxes calculated at checkout.
          </p>

          <textarea
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            placeholder="Order note: leave at the door, please"
            aria-label="Order note"
            className={styles.cartNoteBox}
          />

          <button
            type="button"
            className="btn-pill-dark"
            style={{ width: "100%", height: 50 }}
            onClick={handleCheckout}
          >
            CHECKOUT
          </button>

          {checkedOut && (
            <div className={drawerStyles.checkoutBanner} role="status">
              Order placed! Thank you for training with CHALK.
            </div>
          )}

          <p
            style={{
              textAlign: "center",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "var(--color-ink-muted)",
              marginTop: 6,
            }}
          >
            EXPRESS CHECKOUT
          </p>

          <div className={styles.expressRow}>
            <button
              type="button"
              className={`${styles.expressBtn} ${styles.expressShopPay}`}
              onClick={handleCheckout}
            >
              Shop Pay
            </button>
            <button
              type="button"
              className={styles.expressBtn}
              onClick={handleCheckout}
            >
              Apple Pay
            </button>
            <button
              type="button"
              className={styles.expressBtn}
              onClick={handleCheckout}
            >
              G Pay
            </button>
          </div>
        </div>
      </div>

      <section className={styles.relatedSection} aria-labelledby="pairs-heading">
        <div className="section-header">
          <h2 id="pairs-heading" className="type-card-h3">
            PAIRS WELL WITH
          </h2>
        </div>
        <div className={styles.productGrid4}>
          {pairsProducts.map((p) => (
            <ProductCard key={p.slug} product={p} variant="grid" showBadge />
          ))}
        </div>
      </section>
    </div>
  );
}
