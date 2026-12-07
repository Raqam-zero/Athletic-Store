"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import {
  selectCartSubtotal,
  selectRemainingForFreeShipping,
  useCartStore,
} from "@/store/useCartStore";
import { getProductBySlug, type Product } from "@/data/products";
import { createOrder } from "@/actions/orders";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReturnArrow } from "@/components/ui/Icons";

const PAIRS_SLUGS = [
  "whey-isolate",
  "training-tee",
  "hex-dumbbell-pair",
  "electrolyte-mix",
];

interface CartViewProps {
  pairsProducts?: Product[];
}

export function CartView({ pairsProducts: initialPairs }: CartViewProps) {
  const t = useTranslations("Cart");
  const tNav = useTranslations("Nav");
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
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const pairsProducts =
    initialPairs ??
    PAIRS_SLUGS.map((s) => getProductBySlug(s)).filter(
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

  const handleCheckout = (
    paymentMethod: "standard" | "shop_pay" | "apple_pay" | "google_pay" = "standard"
  ) => {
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
        promoCode: promoApplied ? "CHALK15" : null,
        orderNote,
        paymentMethod,
      });
      if (!res.ok) return;
      setOrderNumber(res.orderNumber ?? "CONFIRMED");
      window.setTimeout(() => {
        clearCart();
        setPromoApplied(false);
        setPromoInput("");
        setOrderNumber(null);
      }, 2400);
    });
  };

  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">{tNav("home")}</Link>
        <span>/</span>
        <span className="breadcrumb-current">{t("yourCart")}</span>
      </nav>

      <h1 className="type-display-xl">{t("yourCart")}</h1>

      <div className="grid grid-cols-[1fr_420px] gap-16 mt-12 items-start max-[1023px]:grid-cols-1 max-[1023px]:gap-9 max-[1023px]:mt-8">
        {/* Left column: Total, Free shipping tracker, Empty / Line items */}
        <div className="flex flex-col items-start">
          <p className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
            {t("total")}
          </p>
          <p className="text-[92px] font-semibold tracking-[-0.05em] leading-[0.92] mt-2.5 mb-[18px] tabular-nums max-[1023px]:text-[72px]">
            ${finalTotal}
          </p>
          {promoApplied && discount > 0 && (
            <p className="text-[12px] font-semibold text-brand mb-2.5">
              CHALK15 applied (−${discount})
            </p>
          )}

          <p className="text-[13px] text-fg-muted mb-2.5">
            {remainingForFreeShipping === 0
              ? t("freeShippingUnlocked")
              : t("awayFromFreeShipping", { amount: remainingForFreeShipping })}
          </p>
          <div className="w-full max-w-[300px] h-[2px] rounded-full bg-line overflow-hidden mb-6">
            <div
              className="h-full bg-fg transition-[width] duration-350 ease-[var(--ease-expo)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-start gap-4">
              <p className="text-[14px] text-fg-muted">{t("emptyTitle")}</p>
              <Link href="/shop" className="btn-pill-dark">
                <span>{t("shopAll")}</span>
                <ReturnArrow />
              </Link>
            </div>
          ) : (
            <div className="w-full max-w-[640px] flex flex-col gap-4 mt-2">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-[76px_1fr] gap-3.5 pb-4 border-b border-line"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className="w-[76px] h-[76px] rounded-[8px] bg-panel-card overflow-hidden"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={160}
                        height={160}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            className="text-[13px] font-semibold uppercase"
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
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Right column: Order note, Promo code, Checkout & Express Checkout */}
        <div className="flex flex-col gap-3.5">
          <p className="text-[12px] text-fg-muted">
            {t("taxesNote")}
          </p>

          <textarea
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            placeholder={t("orderNotePlaceholder")}
            aria-label={t("orderNotePlaceholder")}
            className="w-full min-h-[92px] py-3.5 px-4 rounded-[10px] border border-line text-[14px] resize-y outline-none transition-colors duration-200 focus:border-fg bg-transparent"
          />

          {items.length > 0 && (
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value);
                  if (promoError) setPromoError("");
                }}
                placeholder={t("discountPlaceholder")}
                aria-label={t("discountPlaceholder")}
                className="flex-1 min-w-0 h-[42px] px-3.5 rounded-[8px] border border-line text-[13px] outline-none focus:border-fg bg-transparent"
              />
              <button
                type="submit"
                className="px-4 h-[42px] rounded-[8px] bg-panel-pill text-[12px] font-semibold uppercase transition-colors duration-200 hover:bg-panel-hover"
              >
                {t("apply")}
              </button>
            </form>
          )}
          {promoError && (
            <p className="text-[12px] text-fg-muted">{promoError}</p>
          )}

          <button
            type="button"
            className="btn-pill-dark w-full h-[50px] disabled:opacity-92"
            onClick={() => handleCheckout("standard")}
            disabled={items.length === 0 || isPending}
          >
            {isPending ? t("processing") : t("checkout")}
          </button>

          {orderNumber && (
            <div
              className="py-3 px-3.5 rounded-[10px] bg-panel-pill text-[13px] text-fg"
              role="status"
            >
              Order <strong>{orderNumber}</strong> placed! Thank you for
              training with CHALK.
            </div>
          )}

          <div className="chalk-express-divider flex items-center gap-3 mt-1 text-[10px] font-semibold tracking-[0.08em] text-fg-muted">
            <span>{t("expressCheckout")}</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              className="h-11 rounded-[8px] text-[13px] font-semibold bg-shop-pay text-white transition-opacity duration-200 hover:opacity-85 disabled:opacity-60"
              disabled={items.length === 0 || isPending}
              onClick={() => handleCheckout("shop_pay")}
            >
              Shop Pay
            </button>
            <button
              type="button"
              className="h-11 rounded-[8px] text-[13px] font-semibold text-btn-dark-fg bg-btn-dark transition-opacity duration-200 hover:opacity-85 disabled:opacity-60"
              disabled={items.length === 0 || isPending}
              onClick={() => handleCheckout("apple_pay")}
            >
              Apple Pay
            </button>
            <button
              type="button"
              className="h-11 rounded-[8px] text-[13px] font-semibold text-btn-dark-fg bg-btn-dark transition-opacity duration-200 hover:opacity-85 disabled:opacity-60"
              disabled={items.length === 0 || isPending}
              onClick={() => handleCheckout("google_pay")}
            >
              G Pay
            </button>
          </div>
        </div>
      </div>

      <section className="related-section" aria-labelledby="pairs-heading">
        <div className="section-header">
          <h2 id="pairs-heading" className="type-card-h3">
            {t("pairsWellWith")}
          </h2>
        </div>
        <div className="product-grid-4">
          {pairsProducts.map((p) => (
            <ProductCard
              key={p.slug}
              product={p}
              badge={p.slug === "hex-dumbbell-pair" ? null : undefined}
              eager
            />
          ))}
        </div>
      </section>
    </div>
  );
}
