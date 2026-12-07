"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CATEGORY_CARDS } from "@/data/home";
import { PRODUCTS } from "@/data/products";
import { PlusIcon } from "@/components/ui/Icons";
import styles from "./HomeSections.module.css";

export function CategoryGrid() {
  return (
    <section className={styles.section} aria-labelledby="shop-by-category-heading">
      <div className="section-header">
        <h2 id="shop-by-category-heading" className="type-section-h2">
          SHOP BY CATEGORY
        </h2>
        <Link href="/shop" className="section-header-action">
          <span className="section-header-link">
            {PRODUCTS.length} PRODUCTS, 3 RANGES
          </span>
          <PlusIcon size={15} />
        </Link>
      </div>

      <div className={styles.categoryGrid}>
        {CATEGORY_CARDS.map((cat, idx) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: idx * 0.08,
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link href={`/shop/${cat.slug}`} className={styles.categoryCard}>
              <div className={styles.categoryMedia}>
                <div className={styles.categoryTopBar}>
                  <span className="badge-white">{cat.count} PRODUCTS</span>
                  <span className={styles.squarePlus} aria-hidden="true">
                    <PlusIcon size={13} />
                  </span>
                </div>
                <Image
                  src={cat.primaryImage}
                  alt={cat.alt}
                  width={cat.width}
                  height={cat.height}
                  sizes="(max-width: 809px) 94vw, 32vw"
                  className={styles.categoryImgPrimary}
                />
                <Image
                  src={cat.hoverImage}
                  alt={`${cat.title} range alternate view`}
                  width={cat.width}
                  height={cat.height}
                  sizes="(max-width: 809px) 94vw, 32vw"
                  className={styles.categoryImgHover}
                />
              </div>

              <div className={styles.categoryMeta}>
                <h3 className="type-h4">{cat.title}</h3>
                <p className={styles.categoryDesc}>{cat.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
