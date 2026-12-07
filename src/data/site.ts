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
  slug: "fuel" | "train" | "lift";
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

export interface ReviewItem {
  id: string;
  handle: string;
  role: string;
  quote: string;
  productName: string;
  productSlug: string;
  productPrice: string;
  productImage: string;
  portraitImage: string;
  portraitAlt: string;
  portraitWidth: number;
  portraitHeight: number;
}

export interface JournalArticle {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  heroImage: string;
  heroWidth: number;
  heroHeight: number;
  coverImage: string;
  coverWidth: number;
  coverHeight: number;
  inlineImage: string;
  inlineCaption: string;
  inlineWidth: number;
  inlineHeight: number;
  inShort: string[];
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  pullQuote: string;
  shortVersion: string;
  sources: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "fuel" | "train" | "lift" | "orders";
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/images/hero/slide-1.jpg",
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
    image: "/images/hero/slide-2.jpg",
    alt: "Athlete in a CHALK hoodie doing a lunge in the gym",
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
    image: "/images/hero/slide-3.jpg",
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
    image: "/images/hero/slide-4.jpg",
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
    primaryImage: "/images/categories/fuel-primary.jpg",
    hoverImage: "/images/categories/fuel-hover.jpg",
    alt: "Whey protein, creatine, protein bars and electrolytes on a table",
    width: 1161,
    height: 1354,
  },
  {
    slug: "train",
    title: "TRAIN",
    description: "Tees, shorts, shakers and bags for daily sessions.",
    count: 6,
    primaryImage: "/images/categories/train-primary.jpg",
    hoverImage: "/images/categories/train-hover.jpg",
    alt: "Gym bag, tee, socks, hoodie and bottle",
    width: 1161,
    height: 1354,
  },
  {
    slug: "lift",
    title: "LIFT",
    description: "Iron, mats and recovery tools for the home gym.",
    count: 5,
    primaryImage: "/images/categories/lift-primary.jpg",
    hoverImage: "/images/categories/lift-hover.jpg",
    alt: "Kettlebell, dumbbells, mat, foam roller and band",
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
    image: "/images/standard/card-01-90.jpg",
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
    image: "/images/standard/card-02-3.jpg",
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
    image: "/images/standard/card-03-280.jpg",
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
    image: "/images/standard/card-04-10.jpg",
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
    image: "/images/editorial/photo-block-1.jpg",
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
    image: "/images/editorial/photo-block-2.jpg",
    alt: "Athlete in a CHALK tee sitting in a dark studio",
    width: 1848,
    height: 851,
  },
  {
    id: "frame-3",
    counter: "03 / 03",
    headline: "MADE FOR THE WORK",
    ctaLabel: "SHOP ALL",
    ctaHref: "/shop",
    image: "/images/editorial/photo-block-3.jpg",
    alt: "Shaker and electrolyte sachets on a running track",
    width: 1859,
    height: 846,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    handle: "@chris.lifts",
    role: "Verified buyer",
    quote:
      "“The vanilla whey tastes like actual vanilla. No chalky aftertaste, it mixes in a few shakes, and the label is short enough to read in the queue.”",
    productName: "Whey Isolate",
    productSlug: "whey-isolate",
    productPrice: "$48",
    productImage: "/images/products/whey-isolate-1.jpg",
    portraitImage: "/images/reviews/review-1-chris.jpg",
    portraitAlt: "Customer sitting on a stadium running track",
    portraitWidth: 1000,
    portraitHeight: 1333,
  },
  {
    id: "review-2",
    handle: "@leo.trains",
    role: "Verified buyer",
    quote:
      "“The tee survived a hundred washes. It still holds its shape and the color hasn't faded. It's the one I pack for every session.”",
    productName: "Training Tee",
    productSlug: "training-tee",
    productPrice: "$35",
    productImage: "/images/products/training-tee-1.jpg",
    portraitImage: "/images/reviews/review-2-leo.jpg",
    portraitAlt: "Runner tying his shoe on a coastal road",
    portraitWidth: 1000,
    portraitHeight: 1333,
  },
  {
    id: "review-3",
    handle: "@ines.moves",
    role: "Verified buyer",
    quote:
      "“Electrolytes without the sugar crash. One scoop on a long ride and I finish stronger than I start. Lemon is my favorite.”",
    productName: "Electrolyte Mix",
    productSlug: "electrolyte-mix",
    productPrice: "$32",
    productImage: "/images/products/electrolyte-mix-1.jpg",
    portraitImage: "/images/reviews/review-3-ines.jpg",
    portraitAlt: "Customer stretching on a blue running track",
    portraitWidth: 1000,
    portraitHeight: 1333,
  },
  {
    id: "review-4",
    handle: "@maya.runs",
    role: "Verified buyer",
    quote:
      "“The hoodie I live in after training. Heavy, soft inside, and the ice blue goes with everything. I've worn it to every early session since it arrived.”",
    productName: "Heavyweight Hoodie",
    productSlug: "heavyweight-hoodie",
    productPrice: "$85",
    productImage: "/images/products/heavyweight-hoodie-1.jpg",
    portraitImage: "/images/reviews/review-4-maya.jpg",
    portraitAlt: "Athlete wearing CHALK Heavyweight Hoodie",
    portraitWidth: 1254,
    portraitHeight: 1254,
  },
  {
    id: "review-5",
    handle: "@sara.lifts",
    role: "Verified buyer",
    quote:
      "“My home gym starts here. The rubber hex doesn't roll and the grip doesn't slip, even with sweaty hands. Ten kilos was the right first pair.”",
    productName: "Hex Dumbbell Pair",
    productSlug: "hex-dumbbell-pair",
    productPrice: "$59",
    productImage: "/images/products/hex-dumbbell-pair-1.jpg",
    portraitImage: "/images/reviews/review-5-sara.jpg",
    portraitAlt: "Athlete training with CHALK Hex Dumbbell Pair",
    portraitWidth: 1254,
    portraitHeight: 1254,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "how-much-protein-do-you-really-need",
    category: "NUTRITION",
    readTime: "5 MIN",
    title: "HOW MUCH PROTEIN DO YOU REALLY NEED?",
    author: "Sam Carter",
    date: "November 4, 2026",
    excerpt:
      "Less than the internet says, more than most people eat. Here is how to find your number and reach it without counting every bite.",
    heroImage: "/images/journal/protein-hero.jpg",
    heroWidth: 1920,
    heroHeight: 819,
    coverImage: "/images/journal/protein-cover.jpg",
    coverWidth: 1000,
    coverHeight: 1250,
    inlineImage: "/images/journal/protein-inline.jpg",
    inlineCaption: "One scoop of Whey Isolate: 25 g of protein in ten seconds.",
    inlineWidth: 1536,
    inlineHeight: 1024,
    inShort: [
      "Aim for 1.6 to 2.2 g of protein per kg of body weight a day.",
      "Split it into 3 or 4 meals of 25 to 40 g.",
      "Get the daily total right before you think about timing.",
    ],
    intro:
      "Ask five people at the gym how much protein you need and you will get five answers, most of them too high. The research is calmer than the forums, and the method fits on a sticky note.",
    sections: [
      {
        heading: "Start with your body weight",
        paragraphs: [
          "Protein needs scale with your size, not with how hard the last session felt. A 2018 review of 49 studies found that muscle gains level off at around 1.6 g of protein per kilogram of body weight a day. A few people keep benefiting up to about 2.2 g. Past that, the studies stop finding extra muscle.",
          "At 75 kg, that means 120 to 165 g a day. If you train two or three times a week, stay near the low end. If you train hard most days, aim closer to the top.",
        ],
      },
      {
        heading: "Spread it over the day",
        paragraphs: [
          "Your body uses protein better in several servings than in one huge dinner. Three or four meals with 25 to 40 g each cover most people. Any one of these gives you about 25 g:",
        ],
        bullets: [
          "4 eggs",
          "80 g of cooked chicken breast",
          "250 g of Greek yogurt",
          "170 g of firm tofu",
          "1 scoop of Whey Isolate",
        ],
      },
      {
        heading: "Food first, powder for the gap",
        paragraphs: [
          "Protein powder is not magic, it is convenient. One scoop of whey isolate gives 25 g in ten seconds, about the same as a chicken breast. Use it where real food is hard: right after training, at work, on the road.",
        ],
      },
      {
        heading: "What you can stop worrying about",
        paragraphs: [
          "The 30 g limit: A 2023 study gave people 25 g or 100 g of protein after training, and the bigger dose kept muscle building going for longer. A large meal is not wasted, it just isn't necessary.",
          "Your kidneys: In healthy adults, a year of eating around 3 g per kg showed no harm in kidney markers. If you have kidney disease, talk to your doctor first.",
          "The 30-minute window: When the daily total is the same, timing barely changes the result. Have your shake when it suits you.",
        ],
      },
    ],
    pullQuote: "Hit the daily number first. Timing is the last five percent.",
    shortVersion:
      "Pick your number, split it into meals and check it for a week. If you are short every day, add one shake or one more serving at breakfast. That is the whole method.",
    sources: [
      "Morton et al., 2018, British Journal of Sports Medicine",
      "Trommelen et al., 2023, Cell Reports Medicine",
      "Antonio et al., 2016, Journal of Nutrition and Metabolism",
      "Schoenfeld et al., 2013, Journal of the International Society of Sports Nutrition",
    ],
  },
  {
    slug: "three-sessions-a-week-is-enough",
    category: "TRAINING",
    readTime: "4 MIN",
    title: "THREE SESSIONS A WEEK IS ENOUGH",
    author: "Sam Carter",
    date: "October 21, 2026",
    excerpt:
      "You do not need a six-day split to get stronger. Three focused full-body sessions give every muscle the work it needs—and four days to actually grow.",
    heroImage: "/images/journal/sessions-hero.jpg",
    heroWidth: 1942,
    heroHeight: 809,
    coverImage: "/images/journal/sessions-cover.jpg",
    coverWidth: 1000,
    coverHeight: 1250,
    inlineImage: "/images/journal/sessions-inline.jpg",
    inlineCaption: "Wednesday: reverse lunges with dumbbells, 3 sets of 10 on each leg.",
    inlineWidth: 1536,
    inlineHeight: 1024,
    inShort: [
      "Training each muscle twice a week beats once a week.",
      "Aim for roughly 10 hard sets per muscle group per week.",
      "Recovery, walking and seven hours of sleep build the muscle.",
    ],
    intro:
      "Most training plans fail because they are written for people whose job is going to the gym. Three focused sessions a week fit real life and deliver almost all of the strength and muscle most people are after.",
    sections: [
      {
        heading: "Twice a week per muscle is the sweet spot",
        paragraphs: [
          "A 2016 review compared training each muscle once a week with training it two or three times. Twice a week grew more muscle than once. Three full-body sessions give every muscle that dose without a split you have to remember.",
          "Strength follows the same rule. A 2018 review found that when the total work is the same, spreading it over more days adds little. What matters is how much hard work you do across the week, not how many days it takes.",
        ],
      },
      {
        heading: "Count sets, not days",
        paragraphs: [
          "Around 10 hard sets per muscle per week is a good target. A hard set ends one or two reps before you would fail. A simple week looks like this:",
        ],
        bullets: [
          "Monday: squat, push-up or bench, row, carry",
          "Wednesday: deadlift or hinge, overhead press, pull-up, lunge",
          "Friday: squat again, push, pull, core",
        ],
      },
      {
        heading: "What the other four days do",
        paragraphs: [
          "Muscle is built after the session, not during it. Walk, stretch, play a sport, do nothing. Sleep is the part most people skip: adults need at least seven hours a night, and short sleep shows up first in how your lifts feel.",
        ],
      },
      {
        heading: "When to add a fourth day",
        paragraphs: [
          "After a few months of steady progress, if you recover well and want more, add a fourth short session for the muscles you care about most. Until then, the fourth day is a nice-to-have, not the thing that makes it work.",
        ],
      },
    ],
    pullQuote: "Train hard three times. Recover the other four.",
    shortVersion:
      "Pick three days, train the whole body each time, push each set close to hard and sleep seven hours. Stay with it for twelve weeks before you change anything.",
    sources: [
      "Schoenfeld, Ogborn and Krieger, 2016, Sports Medicine",
      "Grgic et al., 2018, Sports Medicine",
      "Schoenfeld, Ogborn and Krieger, 2017, Journal of Sports Sciences",
      "Watson et al., 2015, Sleep",
    ],
  },
  {
    slug: "a-home-gym-for-under-300",
    category: "HOME GYM",
    readTime: "6 MIN",
    title: "A HOME GYM FOR UNDER $300",
    author: "Sam Carter",
    date: "October 7, 2026",
    excerpt:
      "Six pieces of kit, one corner of a room and every movement you need. Here is the list, the prices and the first session.",
    heroImage: "/images/journal/home-gym-hero.jpg",
    heroWidth: 1942,
    heroHeight: 809,
    coverImage: "/images/journal/home-gym-cover.jpg",
    coverWidth: 1000,
    coverHeight: 1250,
    inlineImage: "/images/journal/home-gym-inline.jpg",
    inlineCaption: "A single-cast kettlebell takes swings, carries and drops for years.",
    inlineWidth: 1536,
    inlineHeight: 1024,
    inShort: [
      "Start with a kettlebell, a pair of dumbbells, bands, a mat, a rope and a roller.",
      "Pick weights you can move 8 to 12 times with clean form.",
      "Add reps and load before you add equipment.",
    ],
    intro:
      "A home gym doesn't need a rack, a bench and a wall of plates. It needs enough load to make your legs, back and arms work, and enough floor to move on. Six things cover it, and they fit under a bed.",
    sections: [
      {
        heading: "What you actually need",
        paragraphs: [
          "Keep the list short and buy pieces that last ten years:",
        ],
        bullets: [
          "Cast Kettlebell, $54: swings, goblet squats, carries",
          "Hex Dumbbell Pair, $59: presses, rows, lunges",
          "Resistance Bands, $29: warm-ups, pull-aparts, glute work",
          "Foam Roller, $45: recovery on the rest days",
          "Training Gloves, $29: grip and wrist support for high-rep sessions",
          "Insulated Bottle, $36: cold water right beside your mat",
        ],
      },
      {
        heading: "Pick the right weight",
        paragraphs: [
          "Choose a weight you can lift 8 to 12 times with clean form, where the last two reps feel hard. For most people starting out, that means a 12 or 16 kg kettlebell and a 10 kg pair of dumbbells. Too light is a common mistake: you will outgrow it in a month.",
        ],
      },
      {
        heading: "One session, the whole body",
        paragraphs: [
          "Three rounds, one minute of rest between them—a complete 35-minute workout:",
        ],
        bullets: [
          "15 kettlebell swings",
          "10 goblet squats",
          "10 dumbbell rows each side",
          "10 dumbbell presses",
          "20 band pull-aparts",
          "60 seconds of brisk conditioning",
        ],
      },
      {
        heading: "When to buy more",
        paragraphs: [
          "When 12 reps feel easy on the kettlebell and the dumbbells, add reps first, then slow the lowering down, then buy the next weight. A heavier kettlebell is the first upgrade worth paying for. Kettlebell swing training on its own has been shown to improve both maximal and explosive strength.",
        ],
      },
    ],
    pullQuote: "Buy less. Lift more often.",
    shortVersion:
      "Six pieces of kit, under $300, three sessions a week. Spend the money you saved on a gym membership on food and sleep.",
    sources: [
      "World Health Organization, 2020, Guidelines on physical activity and sedentary behaviour",
      "American College of Sports Medicine, 2009, Progression models in resistance training",
      "Lake and Lauder, 2012, Journal of Strength and Conditioning Research",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  // Fuel
  {
    category: "fuel",
    question: "Whey Isolate or Plant Protein?",
    answer:
      "Whey Isolate gives you 25 g of fast-digesting grass-fed dairy protein with minimal lactose and a light, clean texture. If you avoid dairy entirely, pair our ready-to-drink options or plant-based meals to hit 1.6–2.2 g/kg daily.",
  },
  {
    category: "fuel",
    question: "Can I take electrolytes every day?",
    answer:
      "Yes. Our Electrolyte Mix has zero sugar and is balanced for active people who sweat regularly. Take one sachet in 500–750 ml of water around training or on hot days.",
  },
  {
    category: "fuel",
    question: "Is CHALK third-party tested?",
    answer:
      "Every single batch of CHALK Fuel is sent to three independent laboratories to verify protein content, heavy-metal safety and purity before it leaves our warehouse.",
  },
  {
    category: "fuel",
    question: "Can I return an opened tub?",
    answer:
      "Yes—all Fuel products are backed by our 30-day taste guarantee. If you don't enjoy the flavor or mixability, write to support@chalk.co within 30 days for a refund or flavor swap.",
  },
  {
    category: "fuel",
    question: "How should I store fuel products?",
    answer:
      "Keep tubs tightly sealed in a cool, dry cupboard away from direct sunlight and steam. Ready-to-drink shakes are shelf-stable until opened and taste best chilled.",
  },
  // Train
  {
    category: "train",
    question: "Which size should I take?",
    answer:
      "Training Tees and Shorts fit true to size with an athletic cut. The Heavyweight Hoodie has an intentional boxy fit—take your usual size for a relaxed drape or size down for a closer fit.",
  },
  {
    category: "train",
    question: "How do I wash the tees and hoodies?",
    answer:
      "Machine wash cold (30°C) inside out with similar colors and skip fabric softener. Hang dry tees and dry hoodies flat to keep the 240–450 gsm cotton structure crisp.",
  },
  {
    category: "train",
    question: "Does the Insulated Bottle keep ice overnight?",
    answer:
      "Yes. Double-wall vacuum-insulated 18/8 steel keeps water cold for up to 24 hours without sweating inside your gym bag.",
  },
  // Lift
  {
    category: "lift",
    question: "Which kettlebell weight should I start with?",
    answer:
      "Most beginners start with 8 kg for strict overhead pressing and 12 kg for two-hand swings and goblet squats. Experienced lifters usually start with 16 kg.",
  },
  {
    category: "lift",
    question: "What does the 10-year warranty cover?",
    answer:
      "Every Cast Kettlebell and Hex Dumbbell Pair is covered for 10 years against structural cracking, handle loosening or manufacturing defects under normal home-gym use.",
  },
  {
    category: "lift",
    question: "Will the dumbbells mark my floor?",
    answer:
      "No. Our Hex Dumbbell Pair uses virgin low-odor rubber coating designed to cushion drops and avoid black scuff marks on wood, tile or rubber mats.",
  },
  // Orders
  {
    category: "orders",
    question: "When will my order arrive?",
    answer:
      "Orders placed on business days dispatch within 24 hours. US delivery takes 2 to 5 business days and is free on orders over $60.",
  },
  {
    category: "orders",
    question: "Do you ship outside the US?",
    answer:
      "Yes, we ship internationally in 5 to 10 business days. Duties and local taxes are calculated transparently at checkout.",
  },
  {
    category: "orders",
    question: "How do I track my order?",
    answer:
      "As soon as your parcel leaves the warehouse, we email you a live carrier tracking link.",
  },
  {
    category: "orders",
    question: "Can I change or cancel my order?",
    answer:
      "Email support@chalk.co within two hours of placing your order and we'll update or cancel it before dispatch.",
  },
  {
    category: "orders",
    question: "Can I send something back?",
    answer:
      "Unworn apparel and unused equipment can be returned within 30 days in original condition. Fuel products are covered by our 30-day taste guarantee.",
  },
  {
    category: "orders",
    question: "Which payment methods do you accept?",
    answer:
      "We accept Visa, Mastercard, American Express, PayPal, Shop Pay, Apple Pay and Google Pay.",
  },
  {
    category: "orders",
    question: "How do I use a discount code?",
    answer:
      "Enter your welcome or promo code in the discount field at checkout—for example, subscribe to our newsletter for 15% off your first order.",
  },
];

export const MEGA_MENU_COLUMNS = [
  {
    title: "Fuel",
    href: "/shop/fuel",
    links: [
      { label: "Protein", href: "/shop/fuel" },
      { label: "Hydration", href: "/shop/fuel" },
      { label: "Energy", href: "/shop/fuel" },
      { label: "Snacks", href: "/shop/fuel" },
    ],
  },
  {
    title: "Train",
    href: "/shop/train",
    links: [
      { label: "Apparel", href: "/shop/train" },
      { label: "Hoodies & Tees", href: "/shop/train" },
      { label: "Shorts & Caps", href: "/shop/train" },
      { label: "Bottles & Gear", href: "/shop/train" },
    ],
  },
  {
    title: "Lift",
    href: "/shop/lift",
    links: [
      { label: "Equipment", href: "/shop/lift" },
      { label: "Recovery", href: "/shop/lift" },
      { label: "Best sellers", href: "/shop/best-sellers" },
      { label: "New arrivals", href: "/shop/new-arrivals" },
    ],
  },
];
