import type { Metadata } from "next";
import { FaqAccordion } from "@/features/faq/FaqAccordion";
import { getFaqItems } from "@/lib/supabase/queries/faq";
import { getProductsBySlugs } from "@/lib/supabase/queries/products";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Pick what it is about: Fuel, Train, Lift or your order.",
};

export default async function FaqPage() {
  const [faqs, askedProducts] = await Promise.all([
    getFaqItems(),
    getProductsBySlugs(["whey-isolate", "training-tee"]),
  ]);

  return <FaqAccordion faqs={faqs} askedProducts={askedProducts} />;
}
