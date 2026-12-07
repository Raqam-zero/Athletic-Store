import type { Metadata } from "next";
import Link from "next/link";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { JournalCard } from "@/features/journal/JournalCard";
import styles from "@/features/journal/Journal.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Short, honest reads on fuel, training and setting up a gym at home.",
};

export default function JournalPage() {
  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">Journal</span>
      </nav>

      <h1 className="type-hero">THE JOURNAL</h1>
      <p className={styles.journalIndexLead}>
        Short, honest reads on fuel, training and setting up a gym at home.
      </p>

      <div className={styles.journalGrid}>
        {JOURNAL_ARTICLES.map((article, idx) => (
          <JournalCard
            key={article.slug}
            article={article}
            headingAs="h2"
            priority={idx < 3}
          />
        ))}
      </div>
    </div>
  );
}
