"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PHOTO_BLOCK_FRAMES } from "@/data/home";
import { ReturnArrow } from "@/components/ui/Icons";
import styles from "./HomeSections.module.css";

export function PhotoBlockSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PHOTO_BLOCK_FRAMES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const frame = PHOTO_BLOCK_FRAMES[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % PHOTO_BLOCK_FRAMES.length);
  };

  return (
    <section
      className={styles.section}
      aria-label="Made for the work showcase"
    >
      <div className={styles.photoBlockFrame}>
        {PHOTO_BLOCK_FRAMES.map((item, idx) => {
          const isCurrent = idx === index;
          return (
            <motion.div
              key={item.id}
              className={styles.photoBlockImgWrap}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.03,
              }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: isCurrent ? 1 : 0 }}
              aria-hidden={!isCurrent}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="eager"
                sizes="(max-width: 809px) 96vw, 1392px"
                className={styles.heroImg}
              />
            </motion.div>
          );
        })}

        <div className={styles.photoBlockScrim} />

        <div className={styles.photoBlockContent}>
          <h2 className={`type-hero ${styles.heroHeadline}`}>
            {frame.headline}
          </h2>
          <Link href={frame.ctaHref} className="btn-pill-light">
            <span>{frame.ctaLabel}</span>
            <ReturnArrow />
          </Link>
        </div>

        <button
          type="button"
          className={styles.photoBlockCounter}
          onClick={handleNext}
          aria-label={`Next editorial frame (${frame.counter})`}
        >
          {frame.counter}
        </button>
      </div>
    </section>
  );
}
