import { cache } from "react";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import { createSupabasePublicClient } from "../server";

export const getFaqItems = cache(async (): Promise<FaqItem[]> => {
  const supabase = createSupabasePublicClient();
  if (!supabase) return FAQ_ITEMS;

  const { data, error } = await supabase
    .from("faqs")
    .select("category, question, answer")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FAQ_ITEMS;

  return data.map((row) => ({
    category: row.category,
    question: row.question,
    answer: row.answer,
  }));
});
