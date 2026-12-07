import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Questions, answered. Everything about CHALK Fuel, Train, Lift and orders.",
};

export default function FaqPage() {
  return <FaqAccordion />;
}
