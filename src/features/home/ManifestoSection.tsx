"use client";

import React from "react";
import { motion } from "framer-motion";

export function ManifestoSection() {
  return (
    <section
      className="w-full max-w-[var(--page-max-width)] mx-auto pt-[104px] pb-24 px-[var(--page-gutter)] flex justify-center max-[1023px]:pt-[76px] max-[1023px]:pb-[68px] max-[809px]:pt-14 max-[809px]:pb-12"
      aria-label="CHALK philosophy"
    >
      <motion.p
        className="type-statement max-w-[920px] text-center text-fg"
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
