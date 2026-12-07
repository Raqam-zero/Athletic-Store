"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/data/navigation";
import { CloseIcon, ReturnArrow } from "@/components/ui/Icons";

interface MobileNavDrawerProps {
  isOpen: boolean;
  totalItems: number;
  onClose: () => void;
}

const MOBILE_NAV_LINK_CLASS =
  "text-[28px] font-semibold tracking-[-0.04em] uppercase py-1.5 text-fg";

const MOBILE_CAT_CHIP_CLASS =
  "inline-flex items-center justify-between py-3 px-3.5 rounded-[10px] bg-panel-pill text-[13px] font-semibold uppercase";

export function MobileNavDrawer({
  isOpen,
  totalItems,
  onClose,
}: MobileNavDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] bg-overlay flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="w-[min(100vw,380px)] h-full bg-panel text-fg pt-5 px-6 pb-8 flex flex-col overflow-y-auto"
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
                className="inline-flex items-baseline text-[28px] font-bold tracking-[-0.06em] leading-none text-fg"
              >
                chalk<span className="text-fg">.</span>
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
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={MOBILE_NAV_LINK_CLASS}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/journal" className={MOBILE_NAV_LINK_CLASS}>
                Journal
              </Link>
              <Link href="/faq" className={MOBILE_NAV_LINK_CLASS}>
                FAQ
              </Link>
            </div>

            <div className="py-5 grid grid-cols-2 gap-3">
              <Link href="/shop/fuel" className={MOBILE_CAT_CHIP_CLASS}>
                <span>Fuel</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/train" className={MOBILE_CAT_CHIP_CLASS}>
                <span>Train</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/lift" className={MOBILE_CAT_CHIP_CLASS}>
                <span>Lift</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/new-arrivals" className={MOBILE_CAT_CHIP_CLASS}>
                <span>New</span>
                <ReturnArrow size={13} />
              </Link>
            </div>

            <div className="mt-auto pt-5 flex flex-wrap gap-4 text-[13px] text-fg-muted">
              <Link href="/cart">View cart ({totalItems})</Link>
              <Link href="/legal#shipping">Shipping</Link>
              <Link href="/legal#privacy">Privacy</Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
