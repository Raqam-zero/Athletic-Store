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
import { createSupabasePublicClient } from "../server";

export const getHeroSlides = cache(async (): Promise<HeroSlide[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return HERO_SLIDES;

  const { data, error } = await supabase
    .from("home_hero_slides")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return HERO_SLIDES;

  return data.map((row) => ({
    id: row.id,
    eyebrow: row.eyebrow,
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
  }));
});

export const getCategoryCards = cache(async (): Promise<CategoryCardData[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return CATEGORY_CARDS;

  const { data, error } = await supabase
    .from("home_category_cards")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return CATEGORY_CARDS;

  return data.map((row) => ({
    slug: row.slug,
    title: row.title,
    count: row.count,
    description: row.description,
    primaryImage: row.primary_image,
    hoverImage: row.hover_image,
    alt: row.alt,
    width: row.width,
    height: row.height,
  }));
});

export const getStandardCards = cache(async (): Promise<StandardCardData[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return STANDARD_CARDS;

  const { data, error } = await supabase
    .from("home_standard_cards")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return STANDARD_CARDS;

  return data.map((row) => ({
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
  }));
});

export const getPhotoBlockFrames = cache(
  async (): Promise<PhotoBlockFrame[]> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) return PHOTO_BLOCK_FRAMES;

    const { data, error } = await supabase
      .from("home_photo_blocks")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return PHOTO_BLOCK_FRAMES;

    return data.map((row) => ({
      id: row.id,
      headline: row.headline,
      ctaLabel: row.cta_label,
      ctaHref: row.cta_href,
      image: row.image,
      alt: row.alt,
      width: row.width,
      height: row.height,
      counter: row.counter,
    }));
  }
);
