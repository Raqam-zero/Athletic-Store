"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/data/navigation";
import { CloseIcon, ReturnArrow } from "@/components/ui/Icons";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface MobileNavDrawerProps {
  isOpen: boolean;
  totalItems: number;
  onClose: () => void;
}

const NAV_KEY_BY_HREF: Record<string, "home" | "shop" | "about" | "contact"> = {
  "/": "home",
  "/shop": "shop",
  "/about": "about",
  "/contact": "contact",
};

const MOBILE_NAV_LINK_CLASS =
  "text-[28px] font-semibold tracking-[-0.04em] uppercase py-1.5 text-fg";

const MOBILE_CAT_CHIP_CLASS =
  "inline-flex items-center justify-between py-3 px-3.5 rounded-[10px] bg-panel-pill text-[13px] font-semibold uppercase";

export function MobileNavDrawer({
  isOpen,
  totalItems,
  onClose,
}: MobileNavDrawerProps) {
  const tNav = useTranslations("Nav");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] bg-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="fixed top-0 right-0 bottom-0 w-[min(100vw,380px)] h-full bg-panel text-fg pt-5 px-6 pb-8 flex flex-col overflow-y-auto"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5 border-b border-line">
              <Link
                href="/"
                dir="ltr"
                className="inline-flex items-center leading-none text-[#171B40] dark:text-[#C0F20A]"
                aria-label="Athletic Home"
              >
                <BrandLogo variant="wordmark" className="h-[24px]" />
              </Link>
              <button
                type="button"
                className="p-1.5 inline-flex items-center justify-center text-fg"
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex flex-col gap-1.5 py-5 border-b border-line">
              {NAV_LINKS.map((item) => {
                const navKey = NAV_KEY_BY_HREF[item.href];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={MOBILE_NAV_LINK_CLASS}
                  >
                    {navKey ? tNav(navKey) : item.label}
                  </Link>
                );
              })}
              <Link href="/journal" className={MOBILE_NAV_LINK_CLASS}>
                {tNav("journal")}
              </Link>
              <Link href="/faq" className={MOBILE_NAV_LINK_CLASS}>
                {tNav("faq")}
              </Link>
              <Link href="/login" className={MOBILE_NAV_LINK_CLASS}>
                {tNav("login")}
              </Link>
            </div>

            <div className="py-5 grid grid-cols-2 gap-3">
              <Link href="/shop/fuel" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("fuel")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/train" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("train")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/lift" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("lift")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/tracksuits" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("tracksuits")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/jackets" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("jackets")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/jerseys" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("jerseys")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/bags" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("bags")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/fleece" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("fleece")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/pants" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("pants")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/sneakers" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("sneakers")}</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/new-arrivals" className={MOBILE_CAT_CHIP_CLASS}>
                <span>{tNav("new")}</span>
                <ReturnArrow size={13} />
              </Link>
            </div>

            <div className="mt-auto pt-5 flex flex-wrap gap-4 text-[13px] text-fg-muted">
              <Link href="/cart">{tNav("viewCart", { count: totalItems })}</Link>
              <Link href="/legal#shipping">{tNav("shipping")}</Link>
              <Link href="/legal#privacy">{tNav("privacy")}</Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
