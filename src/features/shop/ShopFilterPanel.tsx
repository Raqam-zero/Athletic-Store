"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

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

const CHIP_BASE =
  "py-[7px] px-3 rounded-[8px] border text-[12px] font-medium transition-all duration-180";
const CHIP_INACTIVE =
  "bg-panel border-line text-fg-secondary hover:border-fg hover:text-fg";
const CHIP_ACTIVE =
  "bg-btn-dark border-btn-dark text-btn-dark-fg hover:bg-btn-dark hover:border-btn-dark hover:text-btn-dark-fg";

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
          <div className="grid grid-cols-3 gap-6 py-5 px-6 mb-6 rounded-card bg-panel-card border border-line max-[1023px]:grid-cols-1">
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
                TYPE
              </span>
              <div className="flex flex-wrap gap-2">
                {subcategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => onSelectSub(sub)}
                    className={`${CHIP_BASE} ${
                      activeSub === sub ? CHIP_ACTIVE : CHIP_INACTIVE
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
                PRICE
              </span>
              <div className="flex flex-wrap gap-2">
                {PRICE_OPTIONS.map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onSelectPrice(val)}
                    className={`${CHIP_BASE} ${
                      priceRange === val ? CHIP_ACTIVE : CHIP_INACTIVE
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-semibold tracking-[0.05em] uppercase text-fg-muted">
                HIGHLIGHT
              </span>
              <div className="flex flex-wrap gap-2">
                {HIGHLIGHT_OPTIONS.map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onSelectTag(val)}
                    className={`${CHIP_BASE} ${
                      tagFilter === val ? CHIP_ACTIVE : CHIP_INACTIVE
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
