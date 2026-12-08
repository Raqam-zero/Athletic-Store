export type ProductCategory = "fuel" | "train" | "lift";

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProductOptionGroup {
  label: string;
  values: string[];
}

export interface ProductAccordion {
  title: string;
  content: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  subcategory: string;
  price: number;
  subtitle: string;
  badge?: "NEW" | "BEST SELLER";
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrainingDrop?: boolean;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: [string, string, string];
  options: ProductOptionGroup[];
  images: ProductImage[];
  accordions: ProductAccordion[];
}

const SHIPPING_ACCORDION: ProductAccordion = {
  title: "Shipping and returns",
  content:
    "Orders ship within 24 hours on business days. Free US delivery on orders over $60 (2 to 5 business days). Fuel carries our 30-day taste guarantee, apparel and gear carry 30-day returns in original condition, and cast iron carries a 10-year warranty.",
};

export const PRODUCTS: Product[] = [
  // ===================== FUEL (5) =====================
  {
    slug: "whey-isolate",
    name: "Whey Isolate",
    category: "fuel",
    categoryLabel: "Fuel",
    subcategory: "Protein",
    price: 48,
    subtitle: "25 g protein a scoop",
    badge: "BEST SELLER",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 3120,
    description:
      "Grass-fed whey, cold-filtered and sweetened with monk fruit. Mixes smooth in water or milk, no clumps, no aftertaste.",
    highlights: ["Third-party tested", "No sucralose", "Gluten free"],
    options: [
      { label: "Flavor", values: ["Vanilla", "Chocolate", "Strawberry", "Salted Caramel"] },
      { label: "Size", values: ["30 servings", "60 servings"] },
    ],
    images: [
      { src: "/images/products/whey-isolate-1.webp", alt: "ATHLETIC Whey Isolate tub", width: 1254, height: 1254 },
      { src: "/images/products/whey-isolate-2.webp", alt: "ATHLETIC Whey Isolate held by athlete", width: 1254, height: 1254 },
      { src: "/images/products/whey-isolate-3.webp", alt: "ATHLETIC Whey Isolate detail view", width: 1000, height: 1000 },
      { src: "/images/products/whey-isolate-4.webp", alt: "ATHLETIC Whey Isolate prepared shake", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "25 g grass-fed cold-filtered whey protein isolate, 110 kcal, <1 g sugar, 5.5 g naturally occurring BCAAs per 30 g scoop. Independently tested by 3 third-party labs for heavy metals, purity and label accuracy.",
      },
      {
        title: "How to use",
        content:
          "Mix one level scoop (30 g) with 250–300 ml of cold water or milk and shake for 10 seconds. Take after training or anytime you need to close your daily protein gap.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "electrolyte-mix",
    name: "Electrolyte Mix",
    category: "fuel",
    categoryLabel: "Fuel",
    subcategory: "Hydration",
    price: 32,
    subtitle: "Zero sugar, 30 servings",
    badge: "BEST SELLER",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 2210,
    description:
      "Sodium, potassium and magnesium in the ratio you sweat them out. Zero sugar.",
    highlights: ["Zero sugar", "1000 mg sodium", "Informed Sport"],
    options: [{ label: "Flavor", values: ["Lemon", "Berry", "Watermelon"] }],
    images: [
      { src: "/images/products/electrolyte-mix-1.webp", alt: "ATHLETIC Electrolyte Mix box", width: 1254, height: 1254 },
      { src: "/images/products/electrolyte-mix-2.webp", alt: "ATHLETIC Electrolyte Mix in use", width: 1254, height: 1254 },
      { src: "/images/products/electrolyte-mix-3.webp", alt: "ATHLETIC Electrolyte Mix sachet", width: 1000, height: 1000 },
      { src: "/images/products/electrolyte-mix-4.webp", alt: "ATHLETIC Electrolyte Mix hydration bottle", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "1000 mg sodium, 200 mg potassium, and 60 mg magnesium malate per sachet. Zero sugar, zero artificial dyes, sweetened lightly with stevia leaf extract. Informed Sport certified.",
      },
      {
        title: "How to use",
        content:
          "Tear one sachet into 500–750 ml of cold water before or during heavy sweat sessions. Adjust water volume to taste.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "protein-bar-box",
    name: "Protein Bar Box",
    category: "fuel",
    categoryLabel: "Fuel",
    subcategory: "Snacks",
    price: 32,
    subtitle: "20 g protein, 12 bars",
    badge: "BEST SELLER",
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 1890,
    description:
      "Soft-baked bars with 20 g protein that taste like a snack, not a supplement.",
    highlights: ["20 g protein", "Low sugar", "12 bars"],
    options: [
      { label: "Flavor", values: ["Chocolate brownie", "Peanut", "Salted caramel", "Cookies"] },
    ],
    images: [
      { src: "/images/products/protein-bar-box-1.webp", alt: "ATHLETIC Protein Bar Box", width: 1254, height: 1254 },
      { src: "/images/products/protein-bar-box-2.webp", alt: "ATHLETIC Protein Bar in use", width: 1254, height: 1254 },
      { src: "/images/products/protein-bar-box-3.webp", alt: "ATHLETIC Protein Bar texture", width: 1000, height: 1000 },
      { src: "/images/products/protein-bar-box-4.webp", alt: "ATHLETIC Protein Bar gym bag pack", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "12 bars per box. Each 60 g bar delivers 20 g milk and whey protein, 210 kcal, 3 g sugar and 6 g prebiotic fiber with zero sugar alcohols.",
      },
      {
        title: "How to use",
        content:
          "Keep one in your gym bag, desk or glovebox for post-session recovery or an afternoon protein hit.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "energy-drink-12-pack",
    name: "Energy Drink 12-pack",
    category: "fuel",
    categoryLabel: "Fuel",
    subcategory: "Energy",
    price: 34,
    subtitle: "2 flavors",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.7,
    reviewCount: 180,
    description:
      "Sparkling energy with real fruit flavour and no sugar.",
    highlights: ["Zero sugar", "150 mg caffeine", "Sparkling"],
    options: [{ label: "Flavor", values: ["Citrus", "Berry"] }],
    images: [
      { src: "/images/products/energy-drink-12-pack-1.webp", alt: "ATHLETIC Energy Drink 12-pack", width: 1000, height: 1000 },
      { src: "/images/products/energy-drink-12-pack-2.webp", alt: "ATHLETIC Energy Drink lifestyle", width: 1200, height: 1200 },
      { src: "/images/products/energy-drink-12-pack-3.webp", alt: "ATHLETIC Energy Drink can detail", width: 1000, height: 1000 },
      { src: "/images/products/energy-drink-12-pack-4.webp", alt: "ATHLETIC Energy Drink chilled", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Case of 12 × 330 ml cans. 150 mg natural green-tea caffeine paired with 100 mg L-theanine for steady focus without the jitters or crash. 5 kcal per can.",
      },
      {
        title: "How to use",
        content:
          "Serve ice cold 20–30 minutes before training or whenever you want clean, crisp energy.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "protein-shake-12-pack",
    name: "Protein Shake 12-pack",
    category: "fuel",
    categoryLabel: "Fuel",
    subcategory: "Protein",
    price: 36,
    subtitle: "3 flavors",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.6,
    reviewCount: 140,
    description:
      "Ready-to-drink protein for the bag, the car and the walk home from the gym.",
    highlights: ["20 g protein", "Ready to drink", "Shelf stable"],
    options: [{ label: "Flavor", values: ["Chocolate", "Coffee", "Vanilla"] }],
    images: [
      { src: "/images/products/protein-shake-12-pack-1.webp", alt: "ATHLETIC Protein Shake 12-pack", width: 1000, height: 1000 },
      { src: "/images/products/protein-shake-12-pack-2.webp", alt: "ATHLETIC Protein Shake lifestyle", width: 1200, height: 1200 },
      { src: "/images/products/protein-shake-12-pack-3.webp", alt: "ATHLETIC Protein Shake bottle", width: 1000, height: 1000 },
      { src: "/images/products/protein-shake-12-pack-4.webp", alt: "ATHLETIC Protein Shake post training", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "12 × 330 ml bottles. Ultra-filtered milk protein delivering 20 g protein, 140 kcal, lactose-free and shelf-stable until opened.",
      },
      {
        title: "How to use",
        content:
          "Shake well and drink chilled straight from the bottle. No shaker or mixing required.",
      },
      SHIPPING_ACCORDION,
    ],
  },

  // ===================== TRAIN (6) =====================
  {
    slug: "training-tee",
    name: "Training Tee",
    category: "train",
    categoryLabel: "Train",
    subcategory: "Apparel",
    price: 35,
    subtitle: "4 colors",
    badge: "BEST SELLER",
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 1420,
    description:
      "A 240 gsm tee that holds its shape through squats, sprints and a hundred washes.",
    highlights: ["240 gsm cotton", "Regular fit", "Pre-shrunk"],
    options: [
      { label: "Color", values: ["Slate", "Black", "White", "Sage"] },
      { label: "Size", values: ["XS", "S", "M", "L", "XL"] },
    ],
    images: [
      { src: "/images/products/training-tee-1.webp", alt: "ATHLETIC Training Tee in Slate", width: 1254, height: 1254 },
      { src: "/images/products/training-tee-2.webp", alt: "ATHLETIC Training Tee in use", width: 1254, height: 1254 },
      { src: "/images/products/training-tee-3.webp", alt: "ATHLETIC Training Tee fabric detail", width: 1000, height: 1000 },
      { src: "/images/products/training-tee-4.webp", alt: "ATHLETIC Training Tee back fit", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "240 gsm combed cotton-elastane jersey (95% cotton, 5% elastane). Reinforced double-stitched collar rib and underarm gusset for overhead range of motion.",
      },
      {
        title: "Fit and care",
        content:
          "True-to-size athletic regular fit. Machine wash cold at 30°C with similar colors; hang dry to keep collar and print crisp.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "heavyweight-hoodie",
    name: "Heavyweight Hoodie",
    category: "train",
    categoryLabel: "Train",
    subcategory: "Apparel",
    price: 85,
    subtitle: "2 colors",
    badge: "NEW",
    isBestSeller: true,
    isNewArrival: true,
    isTrainingDrop: true,
    rating: 4.9,
    reviewCount: 210,
    description:
      "A 450 gsm hoodie with a boxy fit, built for cold warm-ups and colder walks home.",
    highlights: ["450 gsm", "Boxy fit", "Brushed inside"],
    options: [
      { label: "Color", values: ["Ice", "Graphite"] },
      { label: "Size", values: ["S", "M", "L", "XL"] },
    ],
    images: [
      { src: "/images/products/heavyweight-hoodie-1.webp", alt: "ATHLETIC Heavyweight Hoodie in Ice", width: 1254, height: 1254 },
      { src: "/images/products/heavyweight-hoodie-2.webp", alt: "ATHLETIC Heavyweight Hoodie worn", width: 1254, height: 1254 },
      { src: "/images/products/heavyweight-hoodie-3.webp", alt: "ATHLETIC Heavyweight Hoodie stitch detail", width: 1000, height: 1000 },
      { src: "/images/products/heavyweight-hoodie-4.webp", alt: "ATHLETIC Heavyweight Hoodie studio", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "450 gsm organic heavyweight cotton fleece with brushed interior, double-lined structured hood, dropped shoulders and deep kangaroo pocket.",
      },
      {
        title: "Fit and care",
        content:
          "Slightly boxy relaxed fit—take your normal size or size down for a closer silhouette. Cold wash inside out; dry flat.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "training-shorts",
    name: "Training Shorts",
    category: "train",
    categoryLabel: "Train",
    subcategory: "Apparel",
    price: 45,
    subtitle: "3 colors",
    isTrainingDrop: true,
    rating: 4.8,
    reviewCount: 760,
    description:
      "Four-way stretch shorts with a mid-thigh cut and a zip pocket for keys.",
    highlights: ["4-way stretch", "Zip pocket", "Mid-thigh length"],
    options: [
      { label: "Color", values: ["Black", "Navy", "Olive drab"] },
      { label: "Size", values: ["S", "M", "L", "XL"] },
    ],
    images: [
      { src: "/images/products/training-shorts-1.webp", alt: "ATHLETIC Training Shorts in Black", width: 1000, height: 1000 },
      { src: "/images/products/training-shorts-2.webp", alt: "ATHLETIC Training Shorts worn in training", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Lightweight 155 gsm 4-way stretch woven nylon-elastane blend with split hem, internal silicone-tipped drawcord and YKK rear zip pocket.",
      },
      {
        title: "Fit and care",
        content:
          "7-inch mid-thigh inseam, unlined. Machine wash cold, do not use fabric softener.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "sleeveless-tee",
    name: "Sleeveless Tee",
    category: "train",
    categoryLabel: "Train",
    subcategory: "Apparel",
    price: 30,
    subtitle: "2 colors",
    isTrainingDrop: true,
    rating: 4.7,
    reviewCount: 380,
    description:
      "A sleeveless tee with dropped armholes that moves with you on pull days.",
    highlights: ["Dropped armhole", "Breathable", "Relaxed fit"],
    options: [
      { label: "Color", values: ["Black", "White"] },
      { label: "Size", values: ["S", "M", "L", "XL"] },
    ],
    images: [
      { src: "/images/products/sleeveless-tee-1.webp", alt: "ATHLETIC Sleeveless Tee in Black", width: 1000, height: 1000 },
      { src: "/images/products/sleeveless-tee-2.webp", alt: "ATHLETIC Sleeveless Tee worn in training", width: 1200, height: 1200 },
      { src: "/images/products/sleeveless-tee-3.webp", alt: "ATHLETIC Sleeveless Tee fabric", width: 1000, height: 1000 },
      { src: "/images/products/sleeveless-tee-4.webp", alt: "ATHLETIC Sleeveless Tee detail", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "220 gsm breathable combed cotton jersey with bound armholes and understated chest wordmark. Pre-shrunk and garment-washed.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic fit with slightly dropped armholes. Machine wash cold; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "training-cap",
    name: "Training Cap",
    category: "train",
    categoryLabel: "Train",
    subcategory: "Apparel",
    price: 28,
    subtitle: "3 colors",
    isTrainingDrop: true,
    rating: 4.7,
    reviewCount: 320,
    description:
      "A six-panel cap in washed cotton twill with an adjustable strap.",
    highlights: ["Washed cotton", "Adjustable", "One size"],
    options: [{ label: "Color", values: ["Black", "Stone", "Sage"] }],
    images: [
      { src: "/images/products/training-cap-1.webp", alt: "ATHLETIC Training Cap in Black", width: 1000, height: 1000 },
      { src: "/images/products/training-cap-2.webp", alt: "ATHLETIC Training Cap in use", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Unstructured 6-panel crown in brushed cotton twill with moisture-wicking internal sweatband, embroidered ATHLETIC logo and matte metal buckle.",
      },
      {
        title: "Fit and care",
        content:
          "One size fits most (55–61 cm adjustable). Spot clean or gentle hand wash cold.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "insulated-bottle",
    name: "Insulated Bottle",
    category: "train",
    categoryLabel: "Train",
    subcategory: "Gear",
    price: 36,
    subtitle: "Gear",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.7,
    reviewCount: 260,
    description:
      "Double-wall steel that keeps water cold for 24 hours.",
    highlights: ["Cold 24 h", "750 ml", "Carry loop"],
    options: [{ label: "Color", values: ["Graphite"] }],
    images: [
      { src: "/images/products/insulated-bottle-1.webp", alt: "ATHLETIC Insulated Bottle in Graphite", width: 1000, height: 1000 },
      { src: "/images/products/insulated-bottle-2.webp", alt: "ATHLETIC Insulated Bottle lifestyle", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "18/8 food-grade vacuum-insulated stainless steel with grippy matte powder coat, wide ice-cube mouth and leak-proof stainless carry loop cap.",
      },
      {
        title: "Care",
        content:
          "Top-rack dishwasher safe; hand wash recommended to preserve the matte finish.",
      },
      SHIPPING_ACCORDION,
    ],
  },

  // ===================== LIFT (5) =====================
  {
    slug: "cast-kettlebell",
    name: "Cast Kettlebell",
    category: "lift",
    categoryLabel: "Lift",
    subcategory: "Equipment",
    price: 54,
    subtitle: "3 weights",
    badge: "NEW",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 330,
    description:
      "A single-piece cast iron kettlebell with a smooth, wide handle.",
    highlights: ["Cast iron", "Flat base", "Wide handle"],
    options: [{ label: "Weight", values: ["8 kg", "12 kg", "16 kg"] }],
    images: [
      { src: "/images/products/cast-kettlebell-1.webp", alt: "ATHLETIC Cast Kettlebell", width: 1000, height: 1000 },
      { src: "/images/products/cast-kettlebell-2.webp", alt: "ATHLETIC Cast Kettlebell in use", width: 1200, height: 1200 },
      { src: "/images/products/cast-kettlebell-3.webp", alt: "ATHLETIC Cast Kettlebell handle grip", width: 1000, height: 1000 },
      { src: "/images/products/cast-kettlebell-4.webp", alt: "ATHLETIC Cast Kettlebell base", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Gravity-cast single-piece virgin iron with precision-machined flat base and matte textured powder coat engineered to hold gym chalk.",
      },
      {
        title: "How to train",
        content:
          "Built for swings, goblet squats, Turkish get-ups, cleans and farmer carries. Backed by our 10-year structural iron warranty.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "hex-dumbbell-pair",
    name: "Hex Dumbbell Pair",
    category: "lift",
    categoryLabel: "Lift",
    subcategory: "Equipment",
    price: 59,
    subtitle: "3 weights",
    badge: "BEST SELLER",
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 640,
    description:
      "Rubber hex dumbbells with knurled steel handles. They don't roll.",
    highlights: ["Sold as a pair", "Rubber coated", "Knurled grip"],
    options: [{ label: "Weight", values: ["5 kg", "10 kg", "15 kg"] }],
    images: [
      { src: "/images/products/hex-dumbbell-pair-1.webp", alt: "ATHLETIC Hex Dumbbell Pair", width: 1254, height: 1254 },
      { src: "/images/products/hex-dumbbell-pair-2.webp", alt: "ATHLETIC Hex Dumbbell Pair in use", width: 1254, height: 1254 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Sold as a matched pair. Low-odor virgin rubber hex heads protect home floors while medium-knurl chromed solid steel handles stay locked in sweaty hands.",
      },
      {
        title: "How to train",
        content:
          "Ideal for presses, rows, split squats, lunges and renegade rows without rolling away between sets. Covered by our 10-year warranty.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "foam-roller",
    name: "Foam Roller",
    category: "lift",
    categoryLabel: "Lift",
    subcategory: "Recovery",
    price: 45,
    subtitle: "Firm density",
    badge: "BEST SELLER",
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 540,
    description:
      "A firm foam roller for quads, back and calves after training.",
    highlights: ["Firm density", "33 cm", "Hollow core"],
    options: [{ label: "Texture", values: ["Grid"] }],
    images: [
      { src: "/images/products/foam-roller-1.webp", alt: "ATHLETIC Foam Roller", width: 1254, height: 1254 },
      { src: "/images/products/foam-roller-2.webp", alt: "ATHLETIC Foam Roller in use", width: 778, height: 972 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "33 cm × 14 cm high-density EVA outer grid wrapped around a rigid ABS hollow core rated up to 220 kg without flattening.",
      },
      {
        title: "How to train",
        content:
          "Spend 60–90 seconds per muscle group pre-session to open thoracic mobility or post-session on quads, glutes and calves.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "resistance-bands",
    name: "Resistance Bands",
    category: "lift",
    categoryLabel: "Lift",
    subcategory: "Equipment",
    price: 29,
    subtitle: "4 options",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.6,
    reviewCount: 350,
    description:
      "Fabric booty bands that don't roll up or snap.",
    highlights: ["Fabric", "Non-slip", "3 levels"],
    options: [{ label: "Resistance", values: ["Set", "Light", "Medium", "Heavy"] }],
    images: [
      { src: "/images/products/resistance-bands-1.webp", alt: "ATHLETIC Resistance Bands set", width: 1000, height: 1000 },
      { src: "/images/products/resistance-bands-2.webp", alt: "ATHLETIC Resistance Bands lifestyle", width: 1200, height: 1200 },
      { src: "/images/products/resistance-bands-3.webp", alt: "ATHLETIC Resistance Bands texture", width: 1000, height: 1000 },
      { src: "/images/products/resistance-bands-4.webp", alt: "ATHLETIC Resistance Bands training", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Woven cotton-elastic blend with twin internal silicone grip strips so bands stay flat during squats, lateral walks and hip thrusts.",
      },
      {
        title: "How to train",
        content:
          "Use Light for warm-ups and band pull-aparts, Medium for glute bridges, and Heavy for squat activation. Includes mesh carry bag.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "training-gloves",
    name: "Training Gloves",
    category: "lift",
    categoryLabel: "Lift",
    subcategory: "Equipment",
    price: 29,
    subtitle: "3 colors",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 760,
    description:
      "Open-finger gloves with a padded palm and a wrist wrap.",
    highlights: ["Padded palm", "Wrist wrap", "Breathable mesh"],
    options: [
      { label: "Color", values: ["Black", "Stone", "Sage"] },
      { label: "Size", values: ["S", "M", "L", "XL"] },
    ],
    images: [
      { src: "/images/products/training-gloves-1.webp", alt: "ATHLETIC Training Gloves in Black", width: 1000, height: 1000 },
      { src: "/images/products/training-gloves-2.webp", alt: "ATHLETIC Training Gloves in use", width: 1200, height: 1200 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Microfiber suede palm with targeted high-density foam zones, breathable stretch mesh back and supportive hook-and-loop wrist wrap.",
      },
      {
        title: "Fit and care",
        content:
          "Snug anatomical fit with pull tabs for quick removal. Hand wash cold and air dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "best-sellers") return PRODUCTS.filter((p) => p.isBestSeller);
  if (category === "new-arrivals") return PRODUCTS.filter((p) => p.isNewArrival);
  if (category === "fuel" || category === "train" || category === "lift") {
    return PRODUCTS.filter((p) => p.category === category);
  }
  return PRODUCTS;
}

export function getCategoryCounts() {
  return {
    all: PRODUCTS.length,
    fuel: PRODUCTS.filter((p) => p.category === "fuel").length,
    train: PRODUCTS.filter((p) => p.category === "train").length,
    lift: PRODUCTS.filter((p) => p.category === "lift").length,
  };
}
