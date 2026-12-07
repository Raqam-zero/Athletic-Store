"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { JOURNAL_ARTICLES, type JournalArticle } from "@/data/journal";
import { PlusIcon } from "@/components/ui/Icons";
import { JournalCard } from "@/features/journal/JournalCard";

interface JournalPreviewSectionProps {
  articles?: JournalArticle[];
}

export function JournalPreviewSection({
  articles = JOURNAL_ARTICLES,
}: JournalPreviewSectionProps) {
  const t = useTranslations("Home");

  return (
    <section className="home-section" aria-labelledby="journal-heading">
      <div className="section-header">
        <h2 id="journal-heading" className="type-section-h2">
          {t("fromTheJournal")}
        </h2>
        <Link href="/journal" className="section-header-action">
          <span className="section-header-link">
            {t("newThisMonth", { count: articles.length })}
          </span>
          <PlusIcon size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-[var(--grid-gap)] max-[809px]:grid-cols-1">
        {articles.map((article, idx) => (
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
