import { cache } from "react";
import {
  PRODUCTS,
  type Product,
  type ProductAccordion,
  type ProductImage,
  type ProductOptionGroup,
} from "@/data/products";
import type { Database } from "../database.types";
import { createSupabasePublicClient } from "../server";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];

function mapProductRow(row: ProductRow): Product {
  return {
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
}

export const getProducts = cache(async (): Promise<Product[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return PRODUCTS;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return PRODUCTS;
  }

  return data.map(mapProductRow);
});

export const getProductBySlug = cache(
  async (slug: string): Promise<Product | undefined> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return PRODUCTS.find((p) => p.slug === slug);
    }

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error || !data) {
      return PRODUCTS.find((p) => p.slug === slug);
    }

    return mapProductRow(data);
  }
);

export const getProductsByCategory = cache(
  async (category: string): Promise<Product[]> => {
    const all = await getProducts();
    if (category === "all") return all;
    if (category === "best-sellers") return all.filter((p) => p.isBestSeller);
    if (category === "new-arrivals") return all.filter((p) => p.isNewArrival);
    return all.filter((p) => p.category === category);
  }
);

export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  const all = await getProducts();
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is Product => Boolean(p));
}

export async function getCategoryCounts() {
  const all = await getProducts();
  return {
    all: all.length,
    fuel: all.filter((p) => p.category === "fuel").length,
    train: all.filter((p) => p.category === "train").length,
    lift: all.filter((p) => p.category === "lift").length,
    "best-sellers": all.filter((p) => p.isBestSeller).length,
    "new-arrivals": all.filter((p) => p.isNewArrival).length,
  };
}
