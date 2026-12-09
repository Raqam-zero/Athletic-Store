import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopCatalog } from "@/features/shop/ShopCatalog";
import { getCategoryCounts, getProducts } from "@/lib/supabase/queries/products";

const VALID_CATEGORIES = [
  "fuel",
  "train",
  "lift",
  "tracksuits",
  "jackets",
  "jerseys",
  "bags",
  "fleece",
  "pants",
  "sneakers",
  "best-sellers",
  "new-arrivals",
] as const;

const TITLES: Record<string, string> = {
  fuel: "Fuel",
  train: "Train",
  lift: "Lift",
  tracksuits: "Tracksuits",
  jackets: "Jackets",
  jerseys: "Jerseys",
  bags: "School Bags",
  fleece: "Fleece Sets",
  pants: "Cargo Pants",
  sneakers: "Sneakers",
  "best-sellers": "Best sellers",
  "new-arrivals": "New arrivals",
};

export function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  return {
    title: TITLES[category] ?? "Shop",
  };
}

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (
    !VALID_CATEGORIES.includes(category as (typeof VALID_CATEGORIES)[number])
  ) {
    notFound();
  }

  const [products, counts] = await Promise.all([
    getProducts(),
    getCategoryCounts(),
  ]);

  return (
    <ShopCatalog
      initialCategory={category}
      products={products}
      counts={counts}
    />
  );
}
