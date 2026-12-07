"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./HomeSections.module.css";

export function ManifestoSection() {
  return (
    <section className={styles.manifesto} aria-label="CHALK philosophy">
      <motion.p
        className={`type-statement ${styles.manifestoText}`}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        Fitness turned into a shelf of neon tubs and gear built for one season.
        CHALK is the plain alternative. One store for the whole session: what
        you drink, what you wear and what you lift.
      </motion.p>
    </section>
  );
}
