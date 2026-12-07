import React from "react";
import { HeroSlider } from "@/features/home/HeroSlider";
import { ManifestoSection } from "@/features/home/ManifestoSection";
import { CategoryGrid } from "@/features/home/CategoryGrid";
import { BestSellersCarousel } from "@/features/home/BestSellersCarousel";
import { TrainingDropSection } from "@/features/home/TrainingDropSection";
import { StandardSection } from "@/features/home/StandardSection";
import { JustLandedSection } from "@/features/home/JustLandedSection";
import { PhotoBlockSection } from "@/features/home/PhotoBlockSection";
import { ReviewsCarousel } from "@/features/home/ReviewsCarousel";
import { JournalPreviewSection } from "@/features/home/JournalPreviewSection";
import { NewsletterSection } from "@/features/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ManifestoSection />
      <CategoryGrid />
      <BestSellersCarousel />
      <TrainingDropSection />
      <StandardSection />
      <JustLandedSection />
      <PhotoBlockSection />
      <ReviewsCarousel />
      <JournalPreviewSection />
      <NewsletterSection />
    </>
  );
}
