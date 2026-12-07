import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { JournalArticleView } from "@/features/journal/JournalArticleView";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Journal" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) notFound();

  const article = JOURNAL_ARTICLES[idx];
  const prevArticle = idx > 0 ? JOURNAL_ARTICLES[idx - 1] : null;
  const nextArticle =
    idx < JOURNAL_ARTICLES.length - 1 ? JOURNAL_ARTICLES[idx + 1] : null;

  return (
    <JournalArticleView
      article={article}
      prevArticle={prevArticle}
      nextArticle={nextArticle}
    />
  );
}
