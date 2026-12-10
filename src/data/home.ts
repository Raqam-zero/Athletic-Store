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
    | "tracksuits"
    | "jackets"
    | "jerseys"
    | "bags"
    | "fleece"
    | "pants"
    | "sneakers"
    | "skates"
    | "bikes";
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
      "Tracksuits, winter outerwear, match jerseys and performance sneakers built for everyday training and street style.",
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
      "Hooded 3-stripe tracksuits, heavyweight winter fleece sets and woven cargo pants built to move.",
    ctaLabel: "Shop tracksuits",
    ctaHref: "/shop/tracksuits",
    secondaryCtaLabel: "Shop best sellers",
    secondaryCtaHref: "/shop/best-sellers",
  },
  {
    id: "slide-3",
    image: "/images/hero/slide-3.webp",
    alt: "Athlete standing on a stadium running track",
    width: 2880,
    height: 1386,
    headline: "Matchday & street essentials",
    subtitle:
      "Breathable match jerseys and Tuned Air sneakers engineered for comfort from stadium stands to city streets.",
    ctaLabel: "Shop sneakers",
    ctaHref: "/shop/sneakers",
    secondaryCtaLabel: "Shop all",
    secondaryCtaHref: "/shop",
  },
  {
    id: "slide-4",
    image: "/images/hero/slide-4.webp",
    alt: "Athlete with a shaker resting on stadium steps",
    width: 2880,
    height: 1386,
    headline: "Cold-weather gear that lasts",
    subtitle:
      "Insulated puffer jackets, heavyweight 380gsm fleece sets and durable school backpacks built for daily wear.",
    ctaLabel: "Shop jackets",
    ctaHref: "/shop/jackets",
    secondaryCtaLabel: "Shop new arrivals",
    secondaryCtaHref: "/shop/new-arrivals",
  },
];

export const CATEGORY_CARDS: CategoryCardData[] = [
  {
    slug: "tracksuits",
    title: "TRACKSUITS",
    description: "Hooded 3-stripe windbreaker tracksuits built for outdoor training and street wear.",
    count: 7,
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
    count: 11,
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
    count: 5,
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
    count: 6,
    primaryImage: "/images/categories/sneakers-primary.webp",
    hoverImage: "/images/categories/sneakers-hover.webp",
    alt: "Air Max Plus III sneakers in crimson red and midnight navy",
    width: 1161,
    height: 1354,
  },
  {
    slug: "skates",
    title: "SKATES",
    description: "Cougar hard-boot inline skates with CNC alloy frames and high-rebound PU wheels.",
    count: 3,
    primaryImage: "/images/categories/skates-primary.webp",
    hoverImage: "/images/categories/skates-hover.webp",
    alt: "Cougar inline roller skates in black mint and cyan blue",
    width: 1161,
    height: 1354,
  },
  {
    slug: "bikes",
    title: "BIKES",
    description: '26" 21-speed mountain bikes with front suspension and dual mechanical disc brakes.',
    count: 1,
    primaryImage: "/images/categories/bikes-primary.webp",
    hoverImage: "/images/categories/bikes-hover.webp",
    alt: '26" 21-speed mountain bike in matte black and lime green',
    width: 1161,
    height: 1354,
  },
];

export const STANDARD_CARDS: StandardCardData[] = [
  {
    index: "01",
    metric: "90",
    caption: "days of wear-testing before new drops arrive",
    openTitle: "Built for real movement",
    openDescription:
      "Every tracksuit, jacket and sneaker line is vetted for comfort, breathability and everyday durability.",
    openTag: "Quality vetted",
    image: "/images/standard/card-01-90.webp",
    alt: "Athlete training with battle ropes",
    width: 1000,
    height: 1250,
  },
  {
    index: "02",
    metric: "9",
    caption: "curated sportswear and outdoor gear ranges",
    openTitle: "One store for every sport",
    openDescription:
      "From windbreaker tracksuits and winter fleece to Air Max sneakers, Cougar skates and mountain bikes.",
    openTag: "43+ products",
    image: "/images/standard/card-02-3.webp",
    alt: "Athlete with Athletic hydration bottle on the track",
    width: 1000,
    height: 1250,
  },
  {
    index: "03",
    metric: "380",
    caption: "gsm heavyweight cotton in our winter fleece",
    openTitle: "Heavyweight fabrics",
    openDescription:
      "Thick brushed cotton fleece and water-resistant woven shells with reinforced seams built for years.",
    openTag: "Reinforced seams",
    image: "/images/standard/card-03-280.webp",
    alt: "Athlete in a blue Athletic long-sleeve tee",
    width: 1000,
    height: 1250,
  },
  {
    index: "04",
    metric: "27",
    caption: "governorates covered with fast delivery across Egypt",
    openTitle: "In-store & nationwide",
    openDescription:
      "Visit our two branches in Kafr El-Sheikh or order online with Vodafone Cash, InstaPay or card.",
    openTag: "Egypt-wide shipping",
    image: "/images/standard/card-04-10.webp",
    alt: "Athlete carrying Athletic training gear",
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
