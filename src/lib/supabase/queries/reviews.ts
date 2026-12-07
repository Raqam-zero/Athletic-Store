import { cache } from "react";
import { REVIEWS, type ReviewItem } from "@/data/reviews";
import {
  REVIEW_TRANSLATIONS,
  type ReviewTranslationFields,
} from "@/data/translations";
import { HOME_ALT_TRANSLATIONS } from "@/data/translations-details";
import type { Locale } from "@/i18n/config";
import { pickLocalized, type LocalizedMap } from "@/i18n/localized";
import { getServerLocale } from "@/i18n/server";
import type { Database } from "../database.types";
import { createSupabasePublicClient } from "../server";

type ReviewRow = Database["public"]["Tables"]["reviews"]["Row"];

function localizeReview(
  review: ReviewItem,
  translations: LocalizedMap<ReviewTranslationFields> | null | undefined,
  locale: Locale
): ReviewItem {
  return {
    ...review,
    role: pickLocalized(translations, locale, "role", review.role),
    quote: pickLocalized(translations, locale, "quote", review.quote),
    productName: pickLocalized(
      translations,
      locale,
      "product_name",
      review.productName
    ),
    portraitAlt: pickLocalized(
      translations,
      locale,
      "portrait_alt",
      HOME_ALT_TRANSLATIONS[review.id]?.[locale] ?? review.portraitAlt
    ),
  };
}

function mapReviewRow(row: ReviewRow, locale: Locale): ReviewItem {
  return localizeReview(
    {
      id: row.id,
      handle: row.handle,
      role: row.role,
      quote: row.quote,
      portraitImage: row.portrait_image,
      portraitAlt: row.portrait_alt,
      portraitWidth: row.portrait_width,
      portraitHeight: row.portrait_height,
      productSlug: row.product_slug,
      productName: row.product_name,
      productPrice: row.product_price,
      productImage: row.product_image,
    },
    row.translations ?? REVIEW_TRANSLATIONS[row.id],
    locale
  );
}

const getReviewsByLocale = cache(
  async (locale: Locale): Promise<ReviewItem[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return REVIEWS.map((r) =>
        localizeReview(r, REVIEW_TRANSLATIONS[r.id], locale)
      );
    }

    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return REVIEWS.map((r) =>
        localizeReview(r, REVIEW_TRANSLATIONS[r.id], locale)
      );
    }

    return data.map((row) => mapReviewRow(row, locale));
  }
);

export async function getReviews(locale?: Locale): Promise<ReviewItem[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getReviewsByLocale(resolvedLocale);
}

export async function getReviewByProductSlug(
  productSlug: string,
  locale?: Locale
): Promise<ReviewItem | undefined> {
  const all = await getReviews(locale);
  return all.find((r) => r.productSlug === productSlug);
}
