import type { Metadata } from "next";
import { AboutStory } from "@/features/about/AboutStory";

export const metadata: Metadata = {
  title: "About",
  description:
    "CHALK makes what a training session needs and nothing else: what you drink, what you wear and what you lift.",
};

export default function AboutPage() {
  return <AboutStory />;
}
