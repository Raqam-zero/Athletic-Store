import { cache } from "react";
import {
  CATEGORY_CARDS,
  HERO_SLIDES,
  PHOTO_BLOCK_FRAMES,
  STANDARD_CARDS,
  type CategoryCardData,
  type HeroSlide,
  type PhotoBlockFrame,
  type StandardCardData,
} from "@/data/home";
import { ACTIVE_PRODUCT_CATEGORIES } from "@/data/products";
import {
  CATEGORY_CARD_TRANSLATIONS,
  HERO_SLIDE_TRANSLATIONS,
  PHOTO_BLOCK_TRANSLATIONS,
  STANDARD_CARD_TRANSLATIONS,
  type CategoryCardTranslationFields,
  type HeroSlideTranslationFields,
  type PhotoBlockTranslationFields,
  type StandardCardTranslationFields,
} from "@/data/translations";
import { HOME_ALT_TRANSLATIONS } from "@/data/translations-details";
import type { Locale } from "@/i18n/config";
import { pickLocalized, type LocalizedMap } from "@/i18n/localized";
import { getServerLocale } from "@/i18n/server";
import { createSupabasePublicClient } from "../server";

function localizeHeroSlide(
  slide: HeroSlide,
  translations: LocalizedMap<HeroSlideTranslationFields> | null | undefined,
  locale: Locale
): HeroSlide {
  return {
    ...slide,
    headline: pickLocalized(translations, locale, "headline", slide.headline),
    subtitle: pickLocalized(translations, locale, "subtitle", slide.subtitle),
    ctaLabel: pickLocalized(translations, locale, "cta_label", slide.ctaLabel),
    secondaryCtaLabel: pickLocalized(
      translations,
      locale,
      "secondary_cta_label",
      slide.secondaryCtaLabel
    ),
    alt: pickLocalized(
      translations,
      locale,
      "alt",
      HOME_ALT_TRANSLATIONS[slide.id]?.[locale] ?? slide.alt
    ),
  };
}

function localizeCategoryCard(
  card: CategoryCardData,
  translations: LocalizedMap<CategoryCardTranslationFields> | null | undefined,
  locale: Locale
): CategoryCardData {
  return {
    ...card,
    title: pickLocalized(translations, locale, "title", card.title),
    description: pickLocalized(
      translations,
      locale,
      "description",
      card.description
    ),
    alt: pickLocalized(
      translations,
      locale,
      "alt",
      HOME_ALT_TRANSLATIONS[`cat-${card.slug}`]?.[locale] ?? card.alt
    ),
  };
}

function localizeStandardCard(
  card: StandardCardData,
  translations: LocalizedMap<StandardCardTranslationFields> | null | undefined,
  locale: Locale
): StandardCardData {
  return {
    ...card,
    caption: pickLocalized(translations, locale, "caption", card.caption),
    openTitle: pickLocalized(
      translations,
      locale,
      "open_title",
      card.openTitle
    ),
    openDescription: pickLocalized(
      translations,
      locale,
      "open_description",
      card.openDescription
    ),
    openTag: pickLocalized(translations, locale, "open_tag", card.openTag),
    alt: pickLocalized(
      translations,
      locale,
      "alt",
      HOME_ALT_TRANSLATIONS[`std-${card.index}`]?.[locale] ?? card.alt
    ),
  };
}

function localizePhotoBlock(
  frame: PhotoBlockFrame,
  translations: LocalizedMap<PhotoBlockTranslationFields> | null | undefined,
  locale: Locale
): PhotoBlockFrame {
  return {
    ...frame,
    headline: pickLocalized(translations, locale, "headline", frame.headline),
    ctaLabel: pickLocalized(translations, locale, "cta_label", frame.ctaLabel),
    alt: pickLocalized(
      translations,
      locale,
      "alt",
      HOME_ALT_TRANSLATIONS[frame.id]?.[locale] ?? frame.alt
    ),
  };
}

const getHeroSlidesByLocale = cache(
  async (locale: Locale): Promise<HeroSlide[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return HERO_SLIDES.map((s) =>
        localizeHeroSlide(s, HERO_SLIDE_TRANSLATIONS[s.id], locale)
      );
    }

    const { data, error } = await supabase
      .from("home_hero_slides")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return HERO_SLIDES.map((s) =>
        localizeHeroSlide(s, HERO_SLIDE_TRANSLATIONS[s.id], locale)
      );
    }

    return data.map((row) =>
      localizeHeroSlide(
        {
          id: row.id,
          headline: row.headline,
          subtitle: row.subtitle,
          ctaLabel: row.cta_label,
          ctaHref: row.cta_href,
          secondaryCtaLabel: row.secondary_cta_label,
          secondaryCtaHref: row.secondary_cta_href,
          image: row.image,
          alt: row.alt,
          width: row.width,
          height: row.height,
        },
        row.translations ?? HERO_SLIDE_TRANSLATIONS[row.id],
        locale
      )
    );
  }
);

export async function getHeroSlides(locale?: Locale): Promise<HeroSlide[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getHeroSlidesByLocale(resolvedLocale);
}

const getCategoryCardsByLocale = cache(
  async (locale: Locale): Promise<CategoryCardData[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return CATEGORY_CARDS.map((c) =>
        localizeCategoryCard(c, CATEGORY_CARD_TRANSLATIONS[c.slug], locale)
      );
    }

    const { data, error } = await supabase
      .from("home_category_cards")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return CATEGORY_CARDS.map((c) =>
        localizeCategoryCard(c, CATEGORY_CARD_TRANSLATIONS[c.slug], locale)
      );
    }

    const remoteCards = data
      .filter((row) => ACTIVE_PRODUCT_CATEGORIES.has(row.slug))
      .map((row) =>
        localizeCategoryCard(
          {
            slug: row.slug,
            title: row.title,
            count: row.count,
            description: row.description,
            primaryImage: row.primary_image,
            hoverImage: row.hover_image,
            alt: row.alt,
            width: row.width,
            height: row.height,
          },
          row.translations ?? CATEGORY_CARD_TRANSLATIONS[row.slug],
          locale
        )
      );
    const remoteSlugs = new Set(remoteCards.map((c) => c.slug));
    const missingLocal = CATEGORY_CARDS.filter(
      (c) => !remoteSlugs.has(c.slug)
    ).map((c) =>
      localizeCategoryCard(c, CATEGORY_CARD_TRANSLATIONS[c.slug], locale)
    );
    return [...remoteCards, ...missingLocal];
  }
);

export async function getCategoryCards(
  locale?: Locale
): Promise<CategoryCardData[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getCategoryCardsByLocale(resolvedLocale);
}

const getStandardCardsByLocale = cache(
  async (locale: Locale): Promise<StandardCardData[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return STANDARD_CARDS.map((c) =>
        localizeStandardCard(c, STANDARD_CARD_TRANSLATIONS[c.index], locale)
      );
    }

    const { data, error } = await supabase
      .from("home_standard_cards")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return STANDARD_CARDS.map((c) =>
        localizeStandardCard(c, STANDARD_CARD_TRANSLATIONS[c.index], locale)
      );
    }

    return data.map((row) =>
      localizeStandardCard(
        {
          index: row.card_index,
          metric: row.metric,
          caption: row.caption,
          image: row.image,
          alt: row.alt,
          width: row.width,
          height: row.height,
          openTitle: row.open_title,
          openDescription: row.open_description,
          openTag: row.open_tag,
        },
        row.translations ?? STANDARD_CARD_TRANSLATIONS[row.card_index],
        locale
      )
    );
  }
);

export async function getStandardCards(
  locale?: Locale
): Promise<StandardCardData[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getStandardCardsByLocale(resolvedLocale);
}

const getPhotoBlockFramesByLocale = cache(
  async (locale: Locale): Promise<PhotoBlockFrame[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return PHOTO_BLOCK_FRAMES.map((f) =>
        localizePhotoBlock(f, PHOTO_BLOCK_TRANSLATIONS[f.id], locale)
      );
    }

    const { data, error } = await supabase
      .from("home_photo_blocks")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return PHOTO_BLOCK_FRAMES.map((f) =>
        localizePhotoBlock(f, PHOTO_BLOCK_TRANSLATIONS[f.id], locale)
      );
    }

    return data.map((row) =>
      localizePhotoBlock(
        {
          id: row.id,
          headline: row.headline,
          ctaLabel: row.cta_label,
          ctaHref: row.cta_href,
          image: row.image,
          alt: row.alt,
          width: row.width,
          height: row.height,
          counter: row.counter,
        },
        row.translations ?? PHOTO_BLOCK_TRANSLATIONS[row.id],
        locale
      )
    );
  }
);

export async function getPhotoBlockFrames(
  locale?: Locale
): Promise<PhotoBlockFrame[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getPhotoBlockFramesByLocale(resolvedLocale);
}
