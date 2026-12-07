"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/data/navigation";
import { CloseIcon, ReturnArrow } from "@/components/ui/Icons";
import styles from "./Header.module.css";

interface MobileNavDrawerProps {
  isOpen: boolean;
  totalItems: number;
  onClose: () => void;
}

export function MobileNavDrawer({
  isOpen,
  totalItems,
  onClose,
}: MobileNavDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.mobileOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.mobileDrawer}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.mobileHeader}>
              <Link href="/" className={styles.mobileLogo}>
                chalk<span className={styles.mobileLogoDot}>.</span>
              </Link>
              <button
                type="button"
                className={styles.mobileClose}
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <CloseIcon />
              </button>
            </div>

            <div className={styles.mobileNavList}>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.mobileNavLink}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/journal" className={styles.mobileNavLink}>
                Journal
              </Link>
              <Link href="/faq" className={styles.mobileNavLink}>
                FAQ
              </Link>
            </div>

            <div className={styles.mobileCatSection}>
              <Link href="/shop/fuel" className={styles.mobileCatChip}>
                <span>Fuel</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/train" className={styles.mobileCatChip}>
                <span>Train</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/lift" className={styles.mobileCatChip}>
                <span>Lift</span>
                <ReturnArrow size={13} />
              </Link>
              <Link href="/shop/new-arrivals" className={styles.mobileCatChip}>
                <span>New</span>
                <ReturnArrow size={13} />
              </Link>
            </div>

            <div className={styles.mobileFooterLinks}>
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
