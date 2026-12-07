"use client";

import React, { useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ReturnArrow } from "@/components/Icons";
import styles from "./HomeSections.module.css";

const NEW_ARRIVAL_SLUGS = [
  "protein-shake-12-pack",
  "energy-drink-12-pack",
  "insulated-bottle",
  "cast-kettlebell",
  "resistance-bands",
  "training-gloves",
];

function subscribeCompact(callback: () => void) {
  const mql = window.matchMedia("(max-width: 1023px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getCompactSnapshot() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

function getCompactServerSnapshot() {
  return false;
}

interface JustLandedDesktopStageProps {
  newArrivals: NonNullable<ReturnType<typeof getProductBySlug>>[];
}

function JustLandedDesktopStage({
  newArrivals,
}: JustLandedDesktopStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.5,
  });

  const bannerWidth = useTransform(
    smoothProgress,
    [0.08, 0.72],
    ["100%", "44%"]
  );
  const gridOpacity = useTransform(smoothProgress, [0.35, 0.8], [0, 1]);
  const gridX = useTransform(smoothProgress, [0.35, 0.8], [48, 0]);
  const headlineScale = useTransform(smoothProgress, [0.08, 0.72], [1, 0.72]);

  return (
    <div ref={stageRef} className={styles.justLandedScrollStage}>
      <div className={styles.justLandedSticky}>
        <motion.div
          className={styles.justLandedBanner}
          style={{ width: bannerWidth }}
        >
          <Image
            src="/images/editorial/just-landed.jpg"
            alt="Model holding a gym bag packed with CHALK gear"
            width={2000}
            height={1125}
            loading="eager"
            sizes="1392px"
            className={styles.justLandedImg}
          />
          <div className={styles.justLandedScrim} />
          <div className={styles.justLandedBadge}>
            <span className="badge-white">WEEK 46, 6 NEW</span>
          </div>
          <div className={styles.justLandedText}>
            <span className={styles.justLandedEyebrow}>NEW ARRIVALS</span>
            <motion.h2
              className={styles.justLandedHeadline}
              style={{
                scale: headlineScale,
                transformOrigin: "left bottom",
              }}
            >
              JUST LANDED.
            </motion.h2>
          </div>
        </motion.div>

        <motion.div
          className={styles.justLandedRight}
          style={{ opacity: gridOpacity, x: gridX }}
        >
          <div className={styles.justLandedGrid}>
            {newArrivals.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                variant="grid"
                forceNewBadge
                eager
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function JustLandedSection() {
  const isCompact = useSyncExternalStore(
    subscribeCompact,
    getCompactSnapshot,
    getCompactServerSnapshot
  );

  const newArrivals = NEW_ARRIVAL_SLUGS.map((s) => getProductBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <section
      className={styles.justLandedTrack}
      aria-label="Just landed new arrivals"
    >
      {!isCompact ? (
        <JustLandedDesktopStage newArrivals={newArrivals} />
      ) : (
        <div className={styles.justLandedMobileWrap} style={{ display: "flex" }}>
          <div className={styles.justLandedMobileBanner}>
            <Image
              src="/images/editorial/just-landed.jpg"
              alt="Model holding a gym bag packed with CHALK gear"
              width={2000}
              height={1125}
              loading="eager"
              sizes="94vw"
              className={styles.justLandedImg}
            />
            <div className={styles.justLandedScrim} />
            <div className={styles.justLandedBadge}>
              <span className="badge-white">WEEK 46, 6 NEW</span>
            </div>
            <div className={styles.justLandedText}>
              <span className={styles.justLandedEyebrow}>NEW ARRIVALS</span>
              <h2 className="type-hero">JUST LANDED.</h2>
            </div>
          </div>

          <div className={styles.justLandedMobileGrid}>
            {newArrivals.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                variant="grid"
                forceNewBadge
                eager
              />
            ))}
          </div>
        </div>
      )}

      <div className={styles.justLandedCtaWrap}>
        <Link href="/shop/new-arrivals" className="btn-pill-dark">
          <span>SHOP NEW ARRIVALS</span>
          <ReturnArrow />
        </Link>
      </div>
    </section>
  );
}
