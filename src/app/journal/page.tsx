import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JOURNAL_ARTICLES } from "@/data/site";
import { PlusIcon } from "@/components/Icons";
import homeStyles from "@/components/home/HomeSections.module.css";
import styles from "@/components/Pages.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description: "Short, honest reads on fuel, training and setting up a gym at home.",
};

export default function JournalPage() {
  return (
    <div className={styles.pageWrap}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span className="breadcrumb-current">Journal</span>
      </nav>

      <h1 className="type-hero">THE JOURNAL</h1>
      <p className={styles.journalIndexLead}>
        Short, honest reads on fuel, training and setting up a gym at home.
      </p>

      <div className={homeStyles.journalGrid}>
        {JOURNAL_ARTICLES.map((article, idx) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className={homeStyles.journalCard}
          >
            <Image
              src={article.coverImage}
              alt={article.title}
              width={article.coverWidth}
              height={article.coverHeight}
              priority={idx < 3}
              sizes="(max-width: 809px) 94vw, 32vw"
              className={homeStyles.journalImg}
            />
            <div className={homeStyles.journalScrim} />
            <div className={homeStyles.journalTop}>
              <span className={homeStyles.journalMeta}>
                {article.category}, {article.readTime}
              </span>
              <span className={homeStyles.squarePlus} aria-hidden="true">
                <PlusIcon size={13} />
              </span>
            </div>
            <h2 className={`type-card-h3 ${homeStyles.journalTitle}`}>
              {article.title}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
