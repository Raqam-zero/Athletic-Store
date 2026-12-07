"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import {
  selectCartSubtotal,
  selectCartTotalItems,
  selectRemainingForFreeShipping,
  useCartStore,
} from "@/store/useCartStore";
import { createOrder } from "@/actions/orders";
import { CloseIcon, ReturnArrow } from "@/components/ui/Icons";

export function CartDrawer() {
  const t = useTranslations("Cart");
  const items = useCartStore((s) => s.items);
  const totalItems = useCartStore(selectCartTotalItems);
  const subtotal = useCartStore(selectCartSubtotal);
  const freeShippingThreshold = useCartStore((s) => s.freeShippingThreshold);
  const remainingForFreeShipping = useCartStore(selectRemainingForFreeShipping);
  const orderNote = useCartStore((s) => s.orderNote);
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const progress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const handleCheckout = () => {
    if (items.length === 0) return;
    startTransition(async () => {
      const res = await createOrder({
        items: items.map((item) => ({
          slug: item.slug,
          name: item.name,
          variantLabel: item.variantLabel,
          price: item.price,
          quantity: item.quantity,
        })),
        orderNote,
        paymentMethod: "standard",
      });
      if (!res.ok) return;
      setOrderNumber(res.orderNumber ?? "CONFIRMED");
      window.setTimeout(() => {
        clearCart();
        setOrderNumber(null);
      }, 2200);
    });
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          className="fixed inset-0 z-[90] bg-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeDrawer}
        >
          <motion.aside
            className="fixed top-0 right-0 bottom-0 w-[min(100vw,440px)] h-full bg-panel text-fg flex flex-col shadow-[-16px_0_48px_var(--color-shadow-md)]"
            role="dialog"
            aria-label={t("yourCart")}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pt-5 px-6 pb-4 border-b border-line">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="text-[16px] font-semibold tracking-[-0.02em] uppercase">
                  {t("yourCartCount", { count: totalItems })}
                </h2>
                <button
                  type="button"
                  className="w-[34px] h-[34px] rounded-[8px] bg-panel-pill inline-flex items-center justify-center transition-colors duration-200 hover:bg-panel-hover"
                  onClick={closeDrawer}
                  aria-label="Close cart"
                >
                  <CloseIcon />
                </button>
              </div>
              <p className="text-[13px] text-fg-secondary mb-2">
                {remainingForFreeShipping === 0
                  ? t("freeShippingUnlocked")
                  : t("awayFromFreeShipping", { amount: remainingForFreeShipping })}
              </p>
              <div className="w-full h-1 rounded-full bg-panel-pill overflow-hidden">
                <div
                  className="h-full bg-fg transition-[width] duration-350 ease-[var(--ease-expo)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-5 px-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-start justify-center gap-4">
                  <p className="text-[22px] font-semibold tracking-[-0.03em] uppercase">
                    {t("emptyTitle")}
                  </p>
                  <p className="text-[14px] text-fg-secondary">
                    {t("emptyDesc")}
                  </p>
                  <Link
                    href="/shop"
                    className="btn-pill-dark"
                    onClick={closeDrawer}
                  >
                    <span>{t("shopAll")}</span>
                    <ReturnArrow />
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-[76px_1fr] gap-3.5 pb-4 border-b border-line"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        className="w-[76px] h-[76px] rounded-[8px] bg-panel-card overflow-hidden"
                        onClick={closeDrawer}
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={160}
                          height={160}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-col justify-between gap-2">
                        <div>
                          <div className="flex justify-between gap-2">
                            <Link
                              href={`/products/${item.slug}`}
                              className="text-[13px] font-semibold uppercase"
                              onClick={closeDrawer}
                            >
                              {item.name}
                            </Link>
                            <span className="text-[14px] font-semibold">
                              ${item.price * item.quantity}
                            </span>
                          </div>
                          <p className="text-[12px] text-fg-muted">
                            {item.variantLabel}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center border border-line rounded-[8px] overflow-hidden">
                            <button
                              type="button"
                              className="w-7 h-7 inline-flex items-center justify-center text-[14px] transition-colors duration-150 hover:bg-panel-pill"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center text-[13px] font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="w-7 h-7 inline-flex items-center justify-center text-[14px] transition-colors duration-150 hover:bg-panel-pill"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className="text-[12px] text-fg-muted underline underline-offset-[3px] hover:text-fg"
                            onClick={() => removeItem(item.id)}
                          >
                            {t("remove")}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="pt-[18px] px-6 pb-6 border-t border-line flex flex-col gap-3">
                {orderNumber && (
                  <div className="py-3 px-3.5 rounded-[10px] bg-panel-pill text-[13px] text-fg">
                    Order <strong>{orderNumber}</strong> placed! Thank you for
                    training with CHALK.
                  </div>
                )}
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] font-semibold uppercase text-fg-muted">
                    {t("total")}
                  </span>
                  <span className="text-[24px] font-semibold tracking-[-0.03em]">
                    ${subtotal}
                  </span>
                </div>
                <p className="text-[12px] text-fg-muted">
                  {t("taxesNote")}
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    className="btn-pill-dark w-full disabled:opacity-65"
                    disabled={isPending}
                    onClick={handleCheckout}
                  >
                    {isPending ? t("processing") : t("checkout")}
                  </button>
                  <Link
                    href="/cart"
                    className="inline-flex items-center justify-center w-full p-3 rounded-[10px] border border-line text-[13px] font-semibold uppercase transition-colors duration-200 hover:bg-panel-pill"
                    onClick={closeDrawer}
                  >
                    {t("viewFullCart")}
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
