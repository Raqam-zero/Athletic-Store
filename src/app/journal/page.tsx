import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { JournalCard } from "@/features/journal/JournalCard";
import { getJournalArticles } from "@/lib/supabase/queries/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Short, honest reads on fuel, training and setting up a gym at home.",
};

export default async function JournalPage() {
  const [articles, t, tNav] = await Promise.all([
    getJournalArticles(),
    getTranslations("Journal"),
    getTranslations("Nav"),
  ]);

  return (
    <div className="page-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">{tNav("home")}</Link>
        <span>/</span>
        <span className="breadcrumb-current">{t("breadcrumb")}</span>
      </nav>

      <h1 className="type-hero">{t("title")}</h1>
      <p className="text-[16px] text-fg-secondary mt-3.5 mb-9">
        {t("subtitle")}
      </p>

      <div className="grid grid-cols-3 gap-[var(--grid-gap)] max-[809px]:grid-cols-1">
        {articles.map((article, idx) => (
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
