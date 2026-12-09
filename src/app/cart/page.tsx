import type { Metadata } from "next";
import { CartView } from "@/features/cart/CartView";
import { getProductsBySlugs } from "@/lib/supabase/queries/products";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your ATHLETIC cart, free shipping progress and checkout.",
};

const PAIRS_SLUGS = [
  "al-ahly-home-jersey",
  "air-max-plus-3-black-white",
  "sand-fleece-tracksuit",
  "cat-charcoal-backpack",
];

export default async function CartPage() {
  const pairsProducts = await getProductsBySlugs(PAIRS_SLUGS);
  return <CartView pairsProducts={pairsProducts} />;
}
