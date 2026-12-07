import React from "react";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { BestSellersCarousel } from "@/components/home/BestSellersCarousel";
import { TrainingDropSection } from "@/components/home/TrainingDropSection";
import { StandardSection } from "@/components/home/StandardSection";
import { JustLandedSection } from "@/components/home/JustLandedSection";
import { PhotoBlockSection } from "@/components/home/PhotoBlockSection";
import { ReviewsCarousel } from "@/components/home/ReviewsCarousel";
import { JournalPreviewSection } from "@/components/home/JournalPreviewSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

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
