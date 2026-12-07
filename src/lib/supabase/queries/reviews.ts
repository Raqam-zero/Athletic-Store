import { cache } from "react";
import { REVIEWS, type ReviewItem } from "@/data/reviews";
import type { Database } from "../database.types";
import { createSupabasePublicClient } from "../server";

type ReviewRow = Database["public"]["Tables"]["reviews"]["Row"];

function mapReviewRow(row: ReviewRow): ReviewItem {
  return {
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
  };
}

export const getReviews = cache(async (): Promise<ReviewItem[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return REVIEWS;

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return REVIEWS;

  return data.map(mapReviewRow);
});

export const getReviewByProductSlug = cache(
  async (productSlug: string): Promise<ReviewItem | undefined> => {
    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return REVIEWS.find((r) => r.productSlug === productSlug);
    }

    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("product_slug", productSlug)
      .maybeSingle();

    if (error || !data) {
      return REVIEWS.find((r) => r.productSlug === productSlug);
    }

    return mapReviewRow(data);
  }
);
