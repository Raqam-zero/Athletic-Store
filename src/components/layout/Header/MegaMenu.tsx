"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";

interface MegaMenuProps {
  isOpen: boolean;
  featuredProducts: Product[];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const COLUMNS = [
  {
    titleKey: "tracksuits",
    href: "/shop/tracksuits",
    links: [
      { key: "tracksuits", href: "/shop/tracksuits" },
      { key: "fleece", href: "/shop/fleece" },
      { key: "jackets", href: "/shop/jackets" },
      { key: "pants", href: "/shop/pants" },
    ],
  },
  {
    titleKey: "sneakers",
    href: "/shop/sneakers",
    links: [
      { key: "sneakers", href: "/shop/sneakers" },
      { key: "skates", href: "/shop/skates" },
      { key: "bikes", href: "/shop/bikes" },
      { key: "jerseys", href: "/shop/jerseys" },
      { key: "bags", href: "/shop/bags" },
    ],
  },
  {
    titleKey: "bestSellers",
    href: "/shop/best-sellers",
    links: [
      { key: "bestSellers", href: "/shop/best-sellers" },
      { key: "newArrivals", href: "/shop/new-arrivals" },
    ],
  },
] as const;

export function MegaMenu({
  isOpen,
  featuredProducts,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  const t = useTranslations("MegaMenu");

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
              {COLUMNS.map((col) => (
                <div key={col.titleKey}>
                  <Link
                    href={col.href}
                    className="inline-block text-[12px] font-semibold tracking-[0.04em] uppercase text-fg-muted mb-3.5 transition-colors duration-200 hover:text-fg"
                  >
                    {t(col.titleKey)}
                  </Link>
                  <ul className="list-none flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <li key={link.key}>
                        <Link
                          href={link.href}
                          className="text-[15px] font-medium text-fg transition-opacity duration-200 hover:opacity-55"
                        >
                          {t(link.key)}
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
