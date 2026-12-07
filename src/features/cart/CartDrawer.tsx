"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  selectCartSubtotal,
  selectCartTotalItems,
  selectRemainingForFreeShipping,
  useCartStore,
} from "@/store/useCartStore";
import { CloseIcon, ReturnArrow } from "@/components/ui/Icons";
import styles from "./CartDrawer.module.css";

export function CartDrawer() {
  const items = useCartStore((s) => s.items);
  const totalItems = useCartStore(selectCartTotalItems);
  const subtotal = useCartStore(selectCartSubtotal);
  const freeShippingThreshold = useCartStore((s) => s.freeShippingThreshold);
  const remainingForFreeShipping = useCartStore(selectRemainingForFreeShipping);
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const [checkedOut, setCheckedOut] = useState(false);

  const progress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      clearCart();
      setCheckedOut(false);
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeDrawer}
        >
          <motion.aside
            className={styles.drawer}
            role="dialog"
            aria-label="Shopping cart"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.top}>
              <div className={styles.topRow}>
                <h2 className={styles.title}>Your Cart ({totalItems})</h2>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={closeDrawer}
                  aria-label="Close cart"
                >
                  <CloseIcon />
                </button>
              </div>
              <p className={styles.shippingText}>
                {remainingForFreeShipping === 0
                  ? "You unlocked free US shipping."
                  : `You’re $${remainingForFreeShipping} away from free shipping`}
              </p>
              <div className={styles.shippingBar}>
                <div
                  className={styles.shippingFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className={styles.body}>
              {items.length === 0 ? (
                <div className={styles.empty}>
                  <p className={styles.emptyTitle}>Your cart is empty.</p>
                  <p className={styles.emptyText}>
                    Start with everyday fuel, heavyweight apparel, or cast iron.
                  </p>
                  <Link
                    href="/shop"
                    className="btn-pill-dark"
                    onClick={closeDrawer}
                  >
                    <span>SHOP ALL</span>
                    <ReturnArrow />
                  </Link>
                </div>
              ) : (
                <div className={styles.list}>
                  {items.map((item) => (
                    <div key={item.id} className={styles.item}>
                      <Link
                        href={`/products/${item.slug}`}
                        className={styles.thumb}
                        onClick={closeDrawer}
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={160}
                          height={160}
                          className={styles.thumbImg}
                        />
                      </Link>
                      <div className={styles.itemInfo}>
                        <div>
                          <div className={styles.itemHead}>
                            <Link
                              href={`/products/${item.slug}`}
                              className={styles.itemName}
                              onClick={closeDrawer}
                            >
                              {item.name}
                            </Link>
                            <span className={styles.itemPrice}>
                              ${item.price * item.quantity}
                            </span>
                          </div>
                          <p className={styles.itemVariant}>{item.variantLabel}</p>
                        </div>

                        <div className={styles.itemActions}>
                          <div className={styles.qty}>
                            <button
                              type="button"
                              className={styles.qtyBtn}
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className={styles.qtyVal}>{item.quantity}</span>
                            <button
                              type="button"
                              className={styles.qtyBtn}
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className={styles.removeBtn}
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

            {items.length > 0 && (
              <div className={styles.footer}>
                {checkedOut && (
                  <div className={styles.checkoutBanner}>
                    Order placed! Thank you for training with CHALK.
                  </div>
                )}
                <div className={styles.totalRow}>
                  <span className={styles.totalLabel}>Total</span>
                  <span className={styles.totalVal}>${subtotal}</span>
                </div>
                <p className={styles.taxNote}>Taxes calculated at checkout.</p>
                <div className={styles.ctaGroup}>
                  <button
                    type="button"
                    className={`btn-pill-dark ${styles.fullBtn}`}
                    onClick={handleCheckout}
                  >
                    CHECKOUT
                  </button>
                  <Link
                    href="/cart"
                    className={styles.secondaryLink}
                    onClick={closeDrawer}
                  >
                    VIEW FULL CART
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
