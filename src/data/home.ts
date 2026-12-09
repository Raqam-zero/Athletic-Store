export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface CategoryCardData {
  slug:
    | "fuel"
    | "train"
    | "lift"
    | "tracksuits"
    | "jackets"
    | "jerseys"
    | "bags"
    | "fleece"
    | "pants"
    | "sneakers";
  title: string;
  description: string;
  count: number;
  primaryImage: string;
  hoverImage: string;
  alt: string;
  width: number;
  height: number;
}

export interface StandardCardData {
  index: string;
  metric: string;
  caption: string;
  openTitle: string;
  openDescription: string;
  openTag: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface PhotoBlockFrame {
  id: string;
  counter: string;
  headline: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/images/hero/slide-1.webp",
    alt: "Athlete lacing his running shoes on a red track",
    width: 1816,
    height: 866,
    headline: "Built for the whole session",
    subtitle:
      "Protein, training apparel and cast iron with plain labels and tested batches — everyday gear for people who train.",
    ctaLabel: "Shop all",
    ctaHref: "/shop",
    secondaryCtaLabel: "Shop new arrivals",
    secondaryCtaHref: "/shop/new-arrivals",
  },
  {
    id: "slide-2",
    image: "/images/hero/slide-2.webp",
    alt: "Athlete in a ATHLETIC hoodie doing a lunge in the gym",
    width: 1810,
    height: 869,
    headline: "The training drop",
    subtitle:
      "Heavyweight cotton hoodies, breathable tees and movement-ready shorts built to hold up through every session.",
    ctaLabel: "Shop apparel",
    ctaHref: "/shop/train",
    secondaryCtaLabel: "Shop best sellers",
    secondaryCtaHref: "/shop/best-sellers",
  },
  {
    id: "slide-3",
    image: "/images/hero/slide-3.webp",
    alt: "Athlete standing on a stadium running track",
    width: 2880,
    height: 1386,
    headline: "Clean fuel, plain labels",
    subtitle:
      "Grass-fed whey isolate, zero-sugar electrolytes and ready-to-drink shakes with every batch tested.",
    ctaLabel: "Shop fuel",
    ctaHref: "/shop/fuel",
    secondaryCtaLabel: "Shop all",
    secondaryCtaHref: "/shop",
  },
  {
    id: "slide-4",
    image: "/images/hero/slide-4.webp",
    alt: "Athlete with a shaker resting on stadium steps",
    width: 2880,
    height: 1386,
    headline: "Home-gym iron that lasts",
    subtitle:
      "Single-piece cast kettlebells, knurled hex dumbbells and everyday recovery gear engineered for years of work.",
    ctaLabel: "Shop lift",
    ctaHref: "/shop/lift",
    secondaryCtaLabel: "Shop new arrivals",
    secondaryCtaHref: "/shop/new-arrivals",
  },
];

export const CATEGORY_CARDS: CategoryCardData[] = [
  {
    slug: "fuel",
    title: "FUEL",
    description: "Protein, hydration and energy with labels you can read.",
    count: 5,
    primaryImage: "/images/categories/fuel-primary.webp",
    hoverImage: "/images/categories/fuel-hover.webp",
    alt: "Whey protein, creatine, protein bars and electrolytes on a table",
    width: 1161,
    height: 1354,
  },
  {
    slug: "train",
    title: "TRAIN",
    description: "Tees, shorts, shakers and bags for daily sessions.",
    count: 6,
    primaryImage: "/images/categories/train-primary.webp",
    hoverImage: "/images/categories/train-hover.webp",
    alt: "Gym bag, tee, socks, hoodie and bottle",
    width: 1161,
    height: 1354,
  },
  {
    slug: "lift",
    title: "LIFT",
    description: "Iron, mats and recovery tools for the home gym.",
    count: 5,
    primaryImage: "/images/categories/lift-primary.webp",
    hoverImage: "/images/categories/lift-hover.webp",
    alt: "Kettlebell, dumbbells, mat, foam roller and band",
    width: 1161,
    height: 1354,
  },
  {
    slug: "tracksuits",
    title: "TRACKSUITS",
    description: "Hooded 3-stripe windbreaker tracksuits built for outdoor training and street wear.",
    count: 5,
    primaryImage: "/images/categories/tracksuits-primary.webp",
    hoverImage: "/images/categories/tracksuits-hover.webp",
    alt: "Hooded 3-stripe windbreaker tracksuits in charcoal grey and crimson red",
    width: 1161,
    height: 1354,
  },
  {
    slug: "jackets",
    title: "JACKETS",
    description: "Insulated winter puffer jackets built for cold commutes and outdoor sessions.",
    count: 5,
    primaryImage: "/images/categories/jackets-primary.webp",
    hoverImage: "/images/categories/jackets-hover.webp",
    alt: "Insulated hooded winter puffer jackets in olive green and glacier white",
    width: 1161,
    height: 1354,
  },
  {
    slug: "jerseys",
    title: "JERSEYS",
    description: "Matchday football kits engineered with sweat-wicking AEROREADY fabric.",
    count: 3,
    primaryImage: "/images/categories/jerseys-primary.webp",
    hoverImage: "/images/categories/jerseys-hover.webp",
    alt: "Al Ahly Home red and Away black matchday football jerseys",
    width: 1161,
    height: 1354,
  },
  {
    slug: "bags",
    title: "SCHOOL BAGS",
    description: "3-piece 3D hardshell kids school sets with matching lunch bag and pencil case.",
    count: 10,
    primaryImage: "/images/categories/bags-primary.webp",
    hoverImage: "/images/categories/bags-hover.webp",
    alt: "Kids 3-piece 3D hardshell school backpack sets with lunch bag and pencil case",
    width: 1161,
    height: 1354,
  },
  {
    slug: "fleece",
    title: "FLEECE SETS",
    description: "Heavyweight 380gsm brushed cotton hoodie and jogger sets for winter warmth.",
    count: 4,
    primaryImage: "/images/categories/fleece-primary.webp",
    hoverImage: "/images/categories/fleece-hover.webp",
    alt: "Men's heavyweight fleece hoodie and jogger tracksuit sets in sand beige and cobalt blue",
    width: 1161,
    height: 1354,
  },
  {
    slug: "pants",
    title: "CARGO PANTS",
    description: "Lightweight woven parachute cargo track pants with bungee cuffs for men and women.",
    count: 2,
    primaryImage: "/images/categories/pants-primary.webp",
    hoverImage: "/images/categories/pants-hover.webp",
    alt: "Men's and women's woven olive parachute cargo track pants",
    width: 1161,
    height: 1354,
  },
  {
    slug: "sneakers",
    title: "SNEAKERS",
    description: "Air Max Plus III performance sneakers with visible Tuned Air cushioning.",
    count: 4,
    primaryImage: "/images/categories/sneakers-primary.webp",
    hoverImage: "/images/categories/sneakers-hover.webp",
    alt: "Air Max Plus III sneakers in crimson red and midnight navy",
    width: 1161,
    height: 1354,
  },
];

export const STANDARD_CARDS: StandardCardData[] = [
  {
    index: "01",
    metric: "90",
    caption: "days of training before anything launches",
    openTitle: "90-day wear test",
    openDescription:
      "Nothing launches until our own team has put it through ninety days of real sessions.",
    openTag: "Athlete feedback",
    image: "/images/standard/card-01-90.webp",
    alt: "Athlete training with battle ropes",
    width: 1000,
    height: 1250,
  },
  {
    index: "02",
    metric: "3",
    caption: "independent labs test every batch of fuel",
    openTitle: "Full labels",
    openDescription:
      "Every ingredient and every gram is on the label. Lab results for each batch are online.",
    openTag: "Lab results online",
    image: "/images/standard/card-02-3.webp",
    alt: "Athlete opening an electrolyte sachet next to a bottle",
    width: 1000,
    height: 1250,
  },
  {
    index: "03",
    metric: "280",
    caption: "gsm cotton in every tee and hoodie",
    openTitle: "280 gsm cotton",
    openDescription:
      "Heavyweight cotton and four-way stretch, double-stitched where kit usually gives up.",
    openTag: "Double-stitched",
    image: "/images/standard/card-03-280.webp",
    alt: "Athlete in a blue long-sleeve tee",
    width: 1000,
    height: 1250,
  },
  {
    index: "04",
    metric: "10",
    caption: "year warranty on every piece of iron",
    openTitle: "Single-cast iron",
    openDescription:
      "Single-cast iron with a powder coat that takes chalk, sweat and drops for years.",
    openTag: "10-year warranty",
    image: "/images/standard/card-04-10.webp",
    alt: "Athlete carrying a cast kettlebell",
    width: 1000,
    height: 1250,
  },
];

export const PHOTO_BLOCK_FRAMES: PhotoBlockFrame[] = [
  {
    id: "frame-1",
    counter: "01 / 03",
    headline: "MADE FOR THE WORK",
    ctaLabel: "SHOP ALL",
    ctaHref: "/shop",
    image: "/images/editorial/photo-block-1.webp",
    alt: "Woman running on asphalt in evening light",
    width: 1848,
    height: 851,
  },
  {
    id: "frame-2",
    counter: "02 / 03",
    headline: "MADE FOR THE WORK",
    ctaLabel: "SHOP ALL",
    ctaHref: "/shop",
    image: "/images/editorial/photo-block-2.webp",
    alt: "Athlete in a ATHLETIC tee sitting in a dark studio",
    width: 1848,
    height: 851,
  },
  {
    id: "frame-3",
    counter: "03 / 03",
    headline: "MADE FOR THE WORK",
    ctaLabel: "SHOP ALL",
    ctaHref: "/shop",
    image: "/images/editorial/photo-block-3.webp",
    alt: "Shaker and electrolyte sachets on a running track",
    width: 1859,
    height: 846,
  },
];
