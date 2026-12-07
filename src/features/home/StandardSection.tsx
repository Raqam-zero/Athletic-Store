"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { STANDARD_CARDS } from "@/data/home";
import { PlusIcon } from "@/components/ui/Icons";
import styles from "./HomeSections.module.css";

export function StandardSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (idx: string) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className={styles.section} aria-labelledby="standard-heading">
      <motion.h2
        id="standard-heading"
        className={`type-section-h2 ${styles.standardTitle}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        ONE STANDARD
        <br />
        FOR ALL OF IT.
      </motion.h2>

      <div className={styles.standardGrid}>
        {STANDARD_CARDS.map((card, i) => {
          const isOpen = openIndex === card.index;
          return (
            <motion.button
              key={card.index}
              type="button"
              className={styles.standardCard}
              onClick={() => toggle(card.index)}
              aria-expanded={isOpen}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: i * 0.08,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={card.width}
                height={card.height}
                sizes="(max-width: 809px) 94vw, (max-width: 1023px) 47vw, 24vw"
                className={styles.standardImg}
              />
              <div className={styles.standardScrim} />

              <div className={styles.standardTop}>
                <span className={styles.standardIdx}>{card.index}</span>
                <span
                  className={`${styles.standardPlus} ${
                    isOpen ? styles.standardPlusOpen : ""
                  }`}
                  aria-hidden="true"
                >
                  <PlusIcon size={13} />
                </span>
              </div>

              <div className={styles.standardBottom}>
                <span className="type-metric">{card.metric}</span>
                <span className={styles.standardCaption}>{card.caption}</span>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className={styles.standardOpenOverlay}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 34,
                      mass: 1,
                    }}
                  >
                    <span className={styles.standardOpenTag}>
                      {card.openTag}
                    </span>
                    <span className={styles.standardOpenTitle}>
                      {card.openTitle}
                    </span>
                    <p className={styles.standardOpenDesc}>
                      {card.openDescription}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
