import { cache } from "react";
import {
  ACTIVE_PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductAccordion,
  type ProductImage,
  type ProductOptionGroup,
} from "@/data/products";
import {
  PRODUCT_TRANSLATIONS,
  type ProductTranslationFields,
} from "@/data/translations";
import {
  localizeProductAccordions,
  localizeProductOptions,
} from "@/data/translations-details";
import type { Locale } from "@/i18n/config";
import { pickLocalized, type LocalizedMap } from "@/i18n/localized";
import { getServerLocale } from "@/i18n/server";
import type { Database } from "../database.types";
import { createSupabasePublicClient } from "../server";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];

function localizeProduct(
  product: Product,
  translations: LocalizedMap<ProductTranslationFields> | null | undefined,
  locale: Locale
): Product {
  const highlights = pickLocalized(
    translations,
    locale,
    "highlights",
    product.highlights
  );
  const localizedOptions = pickLocalized(
    translations,
    locale,
    "options",
    localizeProductOptions(product.options, locale)
  );
  const localizedAccordions = pickLocalized(
    translations,
    locale,
    "accordions",
    localizeProductAccordions(product.slug, product.accordions, locale)
  );

  return {
    ...product,
    name: pickLocalized(translations, locale, "name", product.name),
    subtitle: pickLocalized(translations, locale, "subtitle", product.subtitle),
    categoryLabel: pickLocalized(
      translations,
      locale,
      "category_label",
      product.categoryLabel
    ),
    subcategory: pickLocalized(
      translations,
      locale,
      "subcategory",
      product.subcategory
    ),
    description: pickLocalized(
      translations,
      locale,
      "description",
      product.description
    ),
    highlights: [
      highlights?.[0] ?? product.highlights[0] ?? "",
      highlights?.[1] ?? product.highlights[1] ?? "",
      highlights?.[2] ?? product.highlights[2] ?? "",
    ],
    options: localizedOptions,
    accordions: localizedAccordions,
  };
}

function mapProductRow(row: ProductRow, locale: Locale): Product {
  const base: Product = {
    slug: row.slug,
    name: row.name,
    subtitle: row.subtitle,
    category: row.category,
    categoryLabel: row.category_label,
    subcategory: row.subcategory,
    price: row.price,
    badge: row.badge ?? undefined,
    isBestSeller: row.is_best_seller,
    isNewArrival: row.is_new_arrival,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    description: row.description,
    highlights: [
      row.highlights?.[0] ?? "",
      row.highlights?.[1] ?? "",
      row.highlights?.[2] ?? "",
    ],
    images: (row.images ?? []) as ProductImage[],
    options: (row.options ?? []) as ProductOptionGroup[],
    accordions: (row.accordions ?? []) as ProductAccordion[],
  };

  return localizeProduct(
    base,
    row.translations ?? PRODUCT_TRANSLATIONS[row.slug],
    locale
  );
}

const getProductsByLocale = cache(async (locale: Locale): Promise<Product[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return PRODUCTS.map((p) =>
      localizeProduct(p, PRODUCT_TRANSLATIONS[p.slug], locale)
    );
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return PRODUCTS.map((p) =>
      localizeProduct(p, PRODUCT_TRANSLATIONS[p.slug], locale)
    );
  }

  const remoteProducts = data
    .filter((row) => ACTIVE_PRODUCT_CATEGORIES.has(row.category))
    .map((row) => mapProductRow(row, locale));
  const remoteSlugs = new Set(remoteProducts.map((p) => p.slug));
  const missingLocal = PRODUCTS.filter((p) => !remoteSlugs.has(p.slug)).map(
    (p) => localizeProduct(p, PRODUCT_TRANSLATIONS[p.slug], locale)
  );
  return [...remoteProducts, ...missingLocal];
});

export async function getProducts(locale?: Locale): Promise<Product[]> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getProductsByLocale(resolvedLocale);
}

const getProductBySlugAndLocale = cache(
  async (slug: string, locale: Locale): Promise<Product | undefined> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      const local = PRODUCTS.find((p) => p.slug === slug);
      return local
        ? localizeProduct(local, PRODUCT_TRANSLATIONS[local.slug], locale)
        : undefined;
    }

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error || !data || !ACTIVE_PRODUCT_CATEGORIES.has(data.category)) {
      const local = PRODUCTS.find((p) => p.slug === slug);
      return local
        ? localizeProduct(local, PRODUCT_TRANSLATIONS[local.slug], locale)
        : undefined;
    }

    return mapProductRow(data, locale);
  }
);

export async function getProductBySlug(
  slug: string,
  locale?: Locale
): Promise<Product | undefined> {
  const resolvedLocale = locale ?? (await getServerLocale());
  return getProductBySlugAndLocale(slug, resolvedLocale);
}

export async function getProductsByCategory(
  category: string,
  locale?: Locale
): Promise<Product[]> {
  const all = await getProducts(locale);
  if (category === "all") return all;
  if (category === "best-sellers") return all.filter((p) => p.isBestSeller);
  if (category === "new-arrivals") return all.filter((p) => p.isNewArrival);
  return all.filter((p) => p.category === category);
}

export async function getProductsBySlugs(
  slugs: string[],
  locale?: Locale
): Promise<Product[]> {
  const all = await getProducts(locale);
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is Product => Boolean(p));
}

export async function getCategoryCounts() {
  const all = await getProducts();
  return {
    all: all.length,
    tracksuits: all.filter((p) => p.category === "tracksuits").length,
    jackets: all.filter((p) => p.category === "jackets").length,
    jerseys: all.filter((p) => p.category === "jerseys").length,
    bags: all.filter((p) => p.category === "bags").length,
    fleece: all.filter((p) => p.category === "fleece").length,
    pants: all.filter((p) => p.category === "pants").length,
    sneakers: all.filter((p) => p.category === "sneakers").length,
    skates: all.filter((p) => p.category === "skates").length,
    bikes: all.filter((p) => p.category === "bikes").length,
    "best-sellers": all.filter((p) => p.isBestSeller).length,
    "new-arrivals": all.filter((p) => p.isNewArrival).length,
  };
}
