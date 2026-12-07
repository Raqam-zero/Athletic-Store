import type { Metadata } from "next";
import { CartView } from "@/features/cart/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "Review your CHALK cart, free shipping progress over $60, order notes, and express checkout.",
};

export default function CartPage() {
  return <CartView />;
}
