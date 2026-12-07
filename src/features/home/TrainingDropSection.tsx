"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReturnArrow } from "@/components/ui/Icons";
import styles from "./HomeSections.module.css";

const DROP_SLUGS = [
  "training-shorts",
  "training-cap",
  "heavyweight-hoodie",
  "sleeveless-tee",
];

export function TrainingDropSection() {
  const dropProducts = DROP_SLUGS.map((s) => getProductBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <section className={styles.section} aria-label="The Training Drop">
      <div className={styles.dropSplit}>
        <motion.div
          className={styles.dropFeature}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="/images/editorial/training-drop.jpg"
            alt="Athlete drinking water in the blue training hoodie"
            width={1122}
            height={1402}
            sizes="(max-width: 1023px) 94vw, 48vw"
            className={styles.dropFeatureImg}
          />
          <div className={styles.dropFeatureScrim} />

          <div className={styles.dropTopBadge}>
            <span className="badge-white">DROP 01</span>
          </div>

          <div className={styles.dropBottom}>
            <span className={styles.dropEyebrow}>TRAIN</span>
            <h2 className={`type-hero ${styles.dropTitle}`}>
              THE TRAINING DROP.
            </h2>
            <Link href="/shop/train" className="btn-pill-light">
              <span>SHOP APPAREL</span>
              <ReturnArrow />
            </Link>
          </div>
        </motion.div>

        <div className={styles.dropGrid}>
          {dropProducts.map((product, idx) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: idx * 0.08,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ProductCard
                product={product}
                badge={
                  product.slug === "heavyweight-hoodie" ? undefined : null
                }
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
