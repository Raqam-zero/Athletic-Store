import { cache } from "react";
import { JOURNAL_ARTICLES, type JournalArticle } from "@/data/journal";
import type { Database } from "../database.types";
import { createSupabasePublicClient } from "../server";

type JournalRow = Database["public"]["Tables"]["journal_articles"]["Row"];

function mapJournalRow(row: JournalRow): JournalArticle {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    readTime: row.read_time,
    date: row.published_date,
    author: row.author,
    coverImage: row.cover_image,
    coverWidth: row.cover_width,
    coverHeight: row.cover_height,
    heroImage: row.hero_image,
    heroWidth: row.hero_width,
    heroHeight: row.hero_height,
    inlineImage: row.inline_image,
    inlineWidth: row.inline_width,
    inlineHeight: row.inline_height,
    inlineCaption: row.inline_caption,
    excerpt: row.excerpt,
    inShort: row.in_short ?? [],
    intro: row.intro,
    sections: row.sections ?? [],
    pullQuote: row.pull_quote,
    shortVersion: row.short_version,
    sources: row.sources ?? [],
  };
}

export const getJournalArticles = cache(async (): Promise<JournalArticle[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return JOURNAL_ARTICLES;

  const { data, error } = await supabase
    .from("journal_articles")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return JOURNAL_ARTICLES;

  return data.map(mapJournalRow);
});

export const getJournalArticleBySlug = cache(
  async (slug: string): Promise<JournalArticle | undefined> => {
    const articles = await getJournalArticles();
    return articles.find((a) => a.slug === slug);
  }
);
