import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalArticleView } from "@/features/journal/JournalArticleView";
import {
  getJournalArticleBySlug,
  getJournalArticles,
} from "@/lib/supabase/queries/journal";

export async function generateStaticParams() {
  const articles = await getJournalArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getJournalArticleBySlug(slug);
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
  const articles = await getJournalArticles();
  const idx = articles.findIndex((a) => a.slug === slug);
  if (idx === -1) notFound();

  const article = articles[idx];
  const prevArticle = idx > 0 ? articles[idx - 1] : null;
  const nextArticle =
    idx < articles.length - 1 ? articles[idx + 1] : null;

  return (
    <JournalArticleView
      article={article}
      prevArticle={prevArticle}
      nextArticle={nextArticle}
    />
  );
}
