"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { JOURNAL_ARTICLES } from "@/data/site";
import { PlusIcon } from "@/components/Icons";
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

      <div className={styles.journalGrid}>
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
            <Link
              href={`/journal/${article.slug}`}
              className={styles.journalCard}
            >
              <Image
                src={article.coverImage}
                alt={article.title}
                width={article.coverWidth}
                height={article.coverHeight}
                sizes="(max-width: 809px) 94vw, 32vw"
                className={styles.journalImg}
              />
              <div className={styles.journalScrim} />

              <div className={styles.journalTop}>
                <span className={styles.journalMeta}>
                  {article.category}, {article.readTime}
                </span>
                <span className={styles.squarePlus} aria-hidden="true">
                  <PlusIcon size={13} />
                </span>
              </div>

              <h3 className={`type-card-h3 ${styles.journalTitle}`}>
                {article.title}
              </h3>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
