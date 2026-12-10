import React from "react";
import dynamic from "next/dynamic";
import { HeroSlider } from "@/features/home/HeroSlider";
import { ManifestoSection } from "@/features/home/ManifestoSection";
import { CategoryGrid } from "@/features/home/CategoryGrid";
import { BestSellersCarousel } from "@/features/home/BestSellersCarousel";
import {
  getCategoryCards,
  getHeroSlides,
  getPhotoBlockFrames,
  getStandardCards,
} from "@/lib/supabase/queries/home";
import { getProducts } from "@/lib/supabase/queries/products";
import { getReviews } from "@/lib/supabase/queries/reviews";
import { getJournalArticles } from "@/lib/supabase/queries/journal";

const TrainingDropSection = dynamic(() =>
  import("@/features/home/TrainingDropSection").then(
    (m) => m.TrainingDropSection
  )
);
const StandardSection = dynamic(() =>
  import("@/features/home/StandardSection").then((m) => m.StandardSection)
);
const JustLandedSection = dynamic(() =>
  import("@/features/home/JustLandedSection").then((m) => m.JustLandedSection)
);
const PhotoBlockSection = dynamic(() =>
  import("@/features/home/PhotoBlockSection").then((m) => m.PhotoBlockSection)
);
const ReviewsCarousel = dynamic(() =>
  import("@/features/home/ReviewsCarousel").then((m) => m.ReviewsCarousel)
);
const JournalPreviewSection = dynamic(() =>
  import("@/features/home/JournalPreviewSection").then(
    (m) => m.JournalPreviewSection
  )
);
const NewsletterSection = dynamic(() =>
  import("@/features/home/NewsletterSection").then((m) => m.NewsletterSection)
);

const DROP_SLUGS = [
  "adidas-trefoil-fleece-tracksuit",
  "white-mesh-running-sneakers",
  "matte-white-shaker-bottle",
  "camo-sport-clogs",
];

const NEW_ARRIVAL_SLUGS = [
  "adidas-trefoil-fleece-tracksuit",
  "white-mesh-running-sneakers",
  "matte-white-shaker-bottle",
  "camo-sport-clogs",
  "cougar-active-skates-black-mint",
  "air-max-plus-3-navy",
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
