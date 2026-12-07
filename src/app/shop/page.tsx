import type { Metadata } from "next";
import { ShopCatalog } from "@/features/shop/ShopCatalog";
import { getCategoryCounts, getProducts } from "@/lib/supabase/queries/products";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Sixteen products to fuel, train and lift.",
};

export default async function ShopPage() {
  const [products, counts] = await Promise.all([
    getProducts(),
    getCategoryCounts(),
  ]);

  return (
    <ShopCatalog initialCategory="all" products={products} counts={counts} />
  );
}
