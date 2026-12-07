import { cache } from "react";
import { JOURNAL_ARTICLES, type JournalArticle } from "@/data/journal";
import {
  JOURNAL_TRANSLATIONS,
  type JournalTranslationFields,
} from "@/data/translations";
import type { Locale } from "@/i18n/config";
import { pickLocalized, type LocalizedMap } from "@/i18n/localized";
import { getServerLocale } from "@/i18n/server";
import type { Database } from "../database.types";
import { createSupabasePublicClient } from "../server";

type JournalRow = Database["public"]["Tables"]["journal_articles"]["Row"];

function localizeArticle(
  article: JournalArticle,
  translations: LocalizedMap<JournalTranslationFields> | null | undefined,
  locale: Locale
): JournalArticle {
  return {
    ...article,
    title: pickLocalized(translations, locale, "title", article.title),
    category: pickLocalized(translations, locale, "category", article.category),
    readTime: pickLocalized(
      translations,
      locale,
      "read_time",
      article.readTime
    ),
    excerpt: pickLocalized(translations, locale, "excerpt", article.excerpt),
    pullQuote: pickLocalized(
      translations,
      locale,
      "pull_quote",
      article.pullQuote
    ),
    shortVersion: pickLocalized(
      translations,
      locale,
      "short_version",
      article.shortVersion
    ),
  };
}

function mapJournalRow(row: JournalRow, locale: Locale): JournalArticle {
  return localizeArticle(
    {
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
    },
    row.translations ?? JOURNAL_TRANSLATIONS[row.slug],
    locale
  );
}

const getJournalArticlesByLocale = cache(
  async (locale: Locale): Promise<JournalArticle[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return JOURNAL_ARTICLES.map((a) =>
        localizeArticle(a, JOURNAL_TRANSLATIONS[a.slug], locale)
      );
    }

    const { data, error } = await supabase
      .from("journal_articles")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return JOURNAL_ARTICLES.map((a) =>
        localizeArticle(a, JOURNAL_TRANSLATIONS[a.slug], locale)
      );
    }

    return data.map((row) => mapJournalRow(row, locale));
  }
);

export async function getJournalArticles(
  locale?: Locale
): Promise<JournalArticle[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getJournalArticlesByLocale(resolvedLocale);
}

export async function getJournalArticleBySlug(
  slug: string,
  locale?: Locale
): Promise<JournalArticle | undefined> {
  const articles = await getJournalArticles(locale);
  return articles.find((a) => a.slug === slug);
}
