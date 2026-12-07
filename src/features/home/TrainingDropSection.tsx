"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { getProductBySlug, type Product } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { ReturnArrow } from "@/components/ui/Icons";

const DROP_SLUGS = [
  "training-shorts",
  "training-cap",
  "heavyweight-hoodie",
  "sleeveless-tee",
];

interface TrainingDropSectionProps {
  products?: Product[];
}

export function TrainingDropSection({ products }: TrainingDropSectionProps) {
  const dropProducts =
    products ??
    DROP_SLUGS.map((s) => getProductBySlug(s)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );

  return (
    <section className="home-section" aria-label="The Training Drop">
      <div className="grid grid-cols-2 gap-[var(--grid-gap)] items-stretch max-[1023px]:grid-cols-1">
        <motion.div
          className="group relative rounded-card overflow-hidden min-h-[620px] max-[1023px]:min-h-[500px] bg-[#1a1a1a] flex flex-col justify-between pt-5 px-8 pb-8"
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
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-800 ease-[var(--ease-expo)] group-hover:scale-[1.03]"
          />
          <div className="chalk-drop-scrim absolute inset-0 z-[1]" />

          <div className="relative z-[2] self-start">
            <span className="badge-white">DROP 01</span>
          </div>

          <div className="relative z-[2] flex flex-col items-start gap-3.5">
            <span className="text-[12px] font-semibold tracking-[0.04em] uppercase text-white/80">
              TRAIN
            </span>
            <h2 className="type-hero text-white">THE TRAINING DROP.</h2>
            <Link href="/shop/train" className="btn-pill-light">
              <span>SHOP APPAREL</span>
              <ReturnArrow />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-[var(--grid-gap)]">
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
