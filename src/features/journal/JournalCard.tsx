import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { JournalArticle } from "@/data/journal";
import { PlusIcon } from "@/components/ui/Icons";
import styles from "./Journal.module.css";

interface JournalCardProps {
  article: JournalArticle;
  headingAs?: "h2" | "h3";
  priority?: boolean;
}

export function JournalCard({
  article,
  headingAs = "h2",
  priority = false,
}: JournalCardProps) {
  const Heading = headingAs;

  return (
    <Link href={`/journal/${article.slug}`} className={styles.journalCard}>
      <Image
        src={article.coverImage}
        alt={article.title}
        width={article.coverWidth}
        height={article.coverHeight}
        priority={priority}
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
      <Heading className={`type-card-h3 ${styles.journalTitle}`}>
        {article.title}
      </Heading>
    </Link>
  );
}
