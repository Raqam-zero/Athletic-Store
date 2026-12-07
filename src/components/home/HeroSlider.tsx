"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_SLIDES } from "@/data/site";
import styles from "./HomeSections.module.css";

const SLIDE_DURATION_MS = 5500;

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [active]);

  const slide = HERO_SLIDES[active];

  return (
    <section className={styles.heroOuter} aria-label="Featured collections">
      <div className={styles.heroFrame}>
        {HERO_SLIDES.map((item, idx) => {
          const isCurrent = idx === active;
          return (
            <motion.div
              key={item.id}
              className={styles.heroSlideImgWrap}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.04,
              }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: isCurrent ? 1 : 0 }}
              aria-hidden={!isCurrent}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={idx === 0}
                loading="eager"
                sizes="100vw"
                className={styles.heroImg}
              />
            </motion.div>
          );
        })}

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <motion.h1
            key={`headline-${slide.id}`}
            className={styles.heroHeadline}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {slide.headline}
          </motion.h1>

          <motion.p
            key={`sub-${slide.id}`}
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.08,
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {slide.subtitle}
          </motion.p>

          <motion.div
            key={`ctas-${slide.id}`}
            className={styles.heroActions}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.16,
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link href={slide.ctaHref} className={styles.heroPillBtn}>
              {slide.ctaLabel}
            </Link>
            <Link href={slide.secondaryCtaHref} className={styles.heroPillBtn}>
              {slide.secondaryCtaLabel}
            </Link>
          </motion.div>
        </div>

        <div
          className={styles.heroIndicators}
          role="tablist"
          aria-label="Hero slides"
        >
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Show slide ${index + 1}`}
              className={styles.heroBarBtn}
              onClick={() => setActive(index)}
            >
              <span className={styles.heroBarTrack}>
                {index === active ? (
                  <motion.span
                    key={`progress-${active}`}
                    className={styles.heroBarFill}
                    style={{ display: "block" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: SLIDE_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                  />
                ) : (
                  <span
                    className={styles.heroBarFill}
                    style={{
                      display: "block",
                      transform: index < active ? "scaleX(1)" : "scaleX(0)",
                      opacity: index < active ? 0.65 : 0,
                    }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
