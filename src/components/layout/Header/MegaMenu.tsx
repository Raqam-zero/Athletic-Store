"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { MEGA_MENU_COLUMNS } from "@/data/navigation";
import { ProductCard } from "@/components/ui/ProductCard";

interface MegaMenuProps {
  isOpen: boolean;
  featuredProducts: Product[];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function MegaMenu({
  isOpen,
  featuredProducts,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute left-0 right-0 top-full bg-panel text-fg border-t border-b border-line shadow-[0_24px_48px_var(--color-shadow-md)] z-[58] max-[1023px]:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className="max-w-[var(--page-max-width)] mx-auto pt-7 px-[var(--page-gutter)] pb-8 grid grid-cols-[1fr_1.6fr] gap-10 items-start">
            <div className="grid grid-cols-3 gap-6">
              {MEGA_MENU_COLUMNS.map((col) => (
                <div key={col.title}>
                  <Link
                    href={col.href}
                    className="inline-block text-[12px] font-semibold tracking-[0.04em] uppercase text-fg-muted mb-3.5 transition-colors duration-200 hover:text-fg"
                  >
                    {col.title}
                  </Link>
                  <ul className="list-none flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-[15px] font-medium text-fg transition-opacity duration-200 hover:opacity-55"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3.5">
              {featuredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
