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
import {
  getCategoryCards,
  getHeroSlides,
  getPhotoBlockFrames,
  getStandardCards,
} from "@/lib/supabase/queries/home";
import { getProducts } from "@/lib/supabase/queries/products";
import { getReviews } from "@/lib/supabase/queries/reviews";
import { getJournalArticles } from "@/lib/supabase/queries/journal";

const DROP_SLUGS = [
  "training-shorts",
  "training-cap",
  "heavyweight-hoodie",
  "sleeveless-tee",
];

const NEW_ARRIVAL_SLUGS = [
  "protein-shake-12-pack",
  "energy-drink-12-pack",
  "insulated-bottle",
  "cast-kettlebell",
  "resistance-bands",
  "training-gloves",
];

export default async function HomePage() {
  const [
    heroSlides,
    categoryCards,
    standardCards,
    photoFrames,
    products,
    reviews,
    articles,
  ] = await Promise.all([
    getHeroSlides(),
    getCategoryCards(),
    getStandardCards(),
    getPhotoBlockFrames(),
    getProducts(),
    getReviews(),
    getJournalArticles(),
  ]);

  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const bestSellers = products.filter((p) => p.isBestSeller);
  const dropProducts = DROP_SLUGS.map((s) => bySlug.get(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const newArrivals = NEW_ARRIVAL_SLUGS.map((s) => bySlug.get(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <>
      <HeroSlider slides={heroSlides} />
      <ManifestoSection />
      <CategoryGrid categories={categoryCards} totalProducts={products.length} />
      <BestSellersCarousel products={bestSellers} />
      <TrainingDropSection products={dropProducts} />
      <StandardSection cards={standardCards} />
      <JustLandedSection products={newArrivals} />
      <PhotoBlockSection frames={photoFrames} />
      <ReviewsCarousel reviews={reviews} />
      <JournalPreviewSection articles={articles} />
      <NewsletterSection />
    </>
  );
}
