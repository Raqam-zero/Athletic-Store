import type { Metadata } from "next";
import { AboutStory } from "@/features/about/AboutStory";
import { getProducts } from "@/lib/supabase/queries/products";

export const metadata: Metadata = {
  title: "About",
  description:
    "ATHLETIC makes what a training session needs and nothing else: what you drink, what you wear and what you lift.",
};

export default async function AboutPage() {
  const products = await getProducts();
  return <AboutStory productCount={products.length} />;
}
