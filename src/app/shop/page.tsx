import type { Metadata } from "next";
import { ShopCatalog } from "@/features/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Sixteen essentials across fuel, train and lift.",
};

export default function ShopPage() {
  return <ShopCatalog initialCategory="all" />;
}
