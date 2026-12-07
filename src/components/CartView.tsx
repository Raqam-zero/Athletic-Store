"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  selectCartSubtotal,
  selectRemainingForFreeShipping,
  useCartStore,
} from "@/store/useCartStore";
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

export function CartView() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore(selectCartSubtotal);
  const freeShippingThreshold = useCartStore((s) => s.freeShippingThreshold);
  const remainingForFreeShipping = useCartStore(selectRemainingForFreeShipping);
  const orderNote = useCartStore((s) => s.orderNote);
  const setOrderNote = useCartStore((s) => s.setOrderNote);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [checkedOut, setCheckedOut] = useState(false);

  const pairsProducts = PAIRS_SLUGS.map((s) => getProductBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const finalTotal = Math.max(0, subtotal - discount);
  const progress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "CHALK15") {
      setPromoApplied(true);
      setPromoError("");
    } else if (code.length > 0) {
      setPromoApplied(false);
      setPromoError("Try code CHALK15 for 15% off your first order.");
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    setCheckedOut(true);
    window.setTimeout(() => {
      clearCart();
      setPromoApplied(false);
      setPromoInput("");
      setCheckedOut(false);
    }, 2400);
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
        {/* Left column: Total, Free shipping tracker, Empty / Line items */}
        <div className={styles.cartLeftCol}>
          <p className={styles.cartTotalLabel}>TOTAL</p>
          <p className={styles.cartTotalHero}>${finalTotal}</p>
          {promoApplied && discount > 0 && (
            <p className={styles.cartDiscountTag}>
              CHALK15 applied (−${discount})
            </p>
          )}

          <p className={styles.cartShippingCopy}>
            {remainingForFreeShipping === 0
              ? "You unlocked free US shipping."
              : `You’re $${remainingForFreeShipping} away from free shipping`}
          </p>
          <div className={styles.cartShippingTrack}>
            <div
              className={styles.cartShippingFill}
              style={{ width: `${progress}%` }}
            />
          </div>

          {items.length === 0 ? (
            <div className={styles.cartEmptyBlock}>
              <p className={styles.cartEmptyText}>Your cart is empty.</p>
              <Link href="/shop" className="btn-pill-dark">
                <span>SHOP ALL</span>
                <ReturnArrow />
              </Link>
            </div>
          ) : (
            <div className={styles.cartItemList}>
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={drawerStyles.item}
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className={drawerStyles.thumb}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={160}
                        height={160}
                        loading="eager"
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
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Right column: Order note, Promo code, Checkout & Express Checkout */}
        <div className={styles.cartRightCol}>
          <p className={styles.cartTaxNote}>Taxes calculated at checkout.</p>

          <textarea
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            placeholder="Order note: leave at the door, please"
            aria-label="Order note"
            className={styles.cartNoteBox}
          />

          {items.length > 0 && (
            <form onSubmit={handleApplyPromo} className={styles.cartPromoForm}>
              <input
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value);
                  if (promoError) setPromoError("");
                }}
                placeholder="Discount code (e.g. CHALK15)"
                aria-label="Discount code"
                className={styles.cartPromoInput}
              />
              <button type="submit" className={styles.cartPromoBtn}>
                Apply
              </button>
            </form>
          )}
          {promoError && <p className={styles.cartPromoErr}>{promoError}</p>}

          <button
            type="button"
            className={`btn-pill-dark ${styles.cartCheckoutBtn}`}
            onClick={handleCheckout}
            disabled={items.length === 0}
          >
            CHECKOUT
          </button>

          {checkedOut && (
            <div className={drawerStyles.checkoutBanner} role="status">
              Order placed! Thank you for training with CHALK.
            </div>
          )}

          <div className={styles.expressDivider}>
            <span>EXPRESS CHECKOUT</span>
          </div>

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
            <ProductCard
              key={p.slug}
              product={p}
              variant="grid"
              showBadge={p.slug !== "hex-dumbbell-pair"}
              eager
            />
          ))}
        </div>
      </section>
    </div>
  );
}
