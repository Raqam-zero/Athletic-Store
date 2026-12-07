"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { MEGA_MENU_COLUMNS } from "@/data/navigation";
import { ProductCard } from "@/components/ui/ProductCard";
import styles from "./Header.module.css";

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
          className={styles.megaPanel}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className={styles.megaInner}>
            <div className={styles.megaCols}>
              {MEGA_MENU_COLUMNS.map((col) => (
                <div key={col.title}>
                  <Link href={col.href} className={styles.megaColTitle}>
                    {col.title}
                  </Link>
                  <ul className={styles.megaLinkList}>
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className={styles.megaLink}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className={styles.megaFeatured}>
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
