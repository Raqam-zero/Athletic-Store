"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PlusIcon } from "@/components/ui/Icons";
import { JournalCard } from "@/features/journal/JournalCard";
import journalStyles from "@/features/journal/Journal.module.css";
import styles from "./HomeSections.module.css";

export function JournalPreviewSection() {
  return (
    <section className={styles.section} aria-labelledby="journal-heading">
      <div className="section-header">
        <h2 id="journal-heading" className="type-section-h2">
          FROM THE JOURNAL
        </h2>
        <Link href="/journal" className="section-header-action">
          <span className="section-header-link">3 NEW THIS MONTH</span>
          <PlusIcon size={15} />
        </Link>
      </div>

      <div className={journalStyles.journalGrid}>
        {JOURNAL_ARTICLES.map((article, idx) => (
          <motion.div
            key={article.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: idx * 0.08,
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <JournalCard article={article} headingAs="h3" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
