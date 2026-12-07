"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./ShopCatalog.module.css";

export type PriceRange = "all" | "under-35" | "35-55" | "over-55";
export type TagFilter = "all" | "best-seller" | "new";

const PRICE_OPTIONS: [PriceRange, string][] = [
  ["all", "All prices"],
  ["under-35", "Under $35"],
  ["35-55", "$35 – $55"],
  ["over-55", "$55+"],
];

const HIGHLIGHT_OPTIONS: [TagFilter, string][] = [
  ["all", "All items"],
  ["best-seller", "Best sellers"],
  ["new", "New arrivals"],
];

interface ShopFilterPanelProps {
  isOpen: boolean;
  subcategories: string[];
  activeSub: string;
  priceRange: PriceRange;
  tagFilter: TagFilter;
  onSelectSub: (sub: string) => void;
  onSelectPrice: (range: PriceRange) => void;
  onSelectTag: (tag: TagFilter) => void;
}

export function ShopFilterPanel({
  isOpen,
  subcategories,
  activeSub,
  priceRange,
  tagFilter,
  onSelectSub,
  onSelectPrice,
  onSelectTag,
}: ShopFilterPanelProps) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{ overflow: "hidden" }}
        >
          <div className={styles.filterDrawerPanel}>
            <div className={styles.filterGroup}>
              <span className={styles.filterGroupTitle}>TYPE</span>
              <div className={styles.filterChipsWrap}>
                {subcategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => onSelectSub(sub)}
                    className={`${styles.subChip} ${
                      activeSub === sub ? styles.subChipActive : ""
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <span className={styles.filterGroupTitle}>PRICE</span>
              <div className={styles.filterChipsWrap}>
                {PRICE_OPTIONS.map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onSelectPrice(val)}
                    className={`${styles.subChip} ${
                      priceRange === val ? styles.subChipActive : ""
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <span className={styles.filterGroupTitle}>HIGHLIGHT</span>
              <div className={styles.filterChipsWrap}>
                {HIGHLIGHT_OPTIONS.map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onSelectTag(val)}
                    className={`${styles.subChip} ${
                      tagFilter === val ? styles.subChipActive : ""
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
