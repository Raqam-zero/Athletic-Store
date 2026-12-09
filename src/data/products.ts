export type ProductCategory =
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

  // ===================== WINDBREAKER TRACKSUITS (5) =====================
  {
    slug: "jet-black-hooded-tracksuit",
    name: "Jet Black 3-Stripe Hooded Tracksuit",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Windbreaker Sets",
    price: 82,
    subtitle: "Hooded woven shell · 2-piece set",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 418,
    description:
      "Lightweight water-repellent jet black hooded zip jacket with crisp white 3-stripe sleeves, paired with matching tapered track pants for outdoor warmups and daily street wear.",
    highlights: ["Wind-resistant woven shell", "Full-zip drawstring hood", "Tapered elastic cuffs"],
    options: [
      { label: "Color", values: ["Jet Black / White"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/jet-black-hooded-tracksuit-1.webp", alt: "Jet Black 3-Stripe Hooded Tracksuit flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/jet-black-hooded-tracksuit-2.webp", alt: "Jet Black 3-Stripe Hooded Tracksuit worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Breathable ripstop-woven polyester shell with soft mesh interior lining, full-length contrast zipper, adjustable hood drawcords, dual side pockets, and elasticated cuffs and hem.",
      },
      {
        title: "Fit and care",
        content:
          "Athletic regular fit with tapered leg opening. Machine wash cold gentle cycle and hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "charcoal-hooded-tracksuit",
    name: "Charcoal 3-Stripe Hooded Tracksuit",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Windbreaker Sets",
    price: 82,
    subtitle: "Hooded woven shell · 2-piece set",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 342,
    description:
      "Stealth charcoal grey hooded windbreaker tracksuit accented with matte black 3-stripes and tonal zipper. Built for crisp morning runs, travel and everyday movement.",
    highlights: ["Matte tonal 3-stripes", "Breathable mesh lining", "Lightweight all-season set"],
    options: [
      { label: "Color", values: ["Charcoal / Black"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/charcoal-hooded-tracksuit-1.webp", alt: "Charcoal 3-Stripe Hooded Tracksuit flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/charcoal-hooded-tracksuit-2.webp", alt: "Charcoal 3-Stripe Hooded Tracksuit worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Lightweight crinkle-woven shell with wind-blocking finish, black full-zip closure, adjustable hood drawcords, zippered hand pockets, and matching charcoal tapered track pants.",
      },
      {
        title: "Fit and care",
        content:
          "True-to-size athletic cut with comfortable stretch waist and elastic ankle cuffs. Machine wash cold inside out.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "crimson-hooded-tracksuit",
    name: "Crimson & Black 3-Stripe Hooded Tracksuit",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Windbreaker Sets",
    price: 84,
    subtitle: "Hooded woven shell · 2-piece set",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 276,
    description:
      "Bold crimson red hooded windbreaker jacket with white contrast zipper and 3-stripes, paired with tapered black track pants for standout athletic presence.",
    highlights: ["High-contrast crimson & black", "Wind-resistant shell", "Elastic waist & cuffs"],
    options: [
      { label: "Color", values: ["Crimson / Black"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/crimson-hooded-tracksuit-1.webp", alt: "Crimson & Black 3-Stripe Hooded Tracksuit flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/crimson-hooded-tracksuit-2.webp", alt: "Crimson & Black 3-Stripe Hooded Tracksuit worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Featherweight woven shell jacket in crimson red with white contrast zip, drawstring hood and side pockets, paired with black 3-stripe tapered track pants.",
      },
      {
        title: "Fit and care",
        content:
          "Regular athletic fit built for layering over tees. Machine wash cold with like colors and hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "sage-hooded-tracksuit",
    name: "Sage Green 3-Stripe Hooded Tracksuit",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Windbreaker Sets",
    price: 84,
    subtitle: "Hooded woven shell · 2-piece set",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 229,
    description:
      "Earthy sage-green hooded windbreaker tracksuit with crisp white 3-stripes and white full-length zipper, crafted for effortless transition from training to street.",
    highlights: ["Muted sage-green tone", "Crisp white contrast zip", "Quick-dry woven fabric"],
    options: [
      { label: "Color", values: ["Sage Green / White"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/sage-hooded-tracksuit-1.webp", alt: "Sage Green 3-Stripe Hooded Tracksuit flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/sage-hooded-tracksuit-2.webp", alt: "Sage Green 3-Stripe Hooded Tracksuit worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Quick-drying crinkle-woven shell with breathable mesh lining, full-zip white front closure, adjustable hood drawcords, and matching sage-green tapered track pants.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic silhouette with elasticated waist and ankle cuffs. Machine wash cold gentle cycle.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "silver-mist-hooded-tracksuit",
    name: "Silver Mist 3-Stripe Hooded Tracksuit",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Windbreaker Sets",
    price: 84,
    subtitle: "Hooded woven shell · 2-piece set",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 194,
    description:
      "Clean silver-mist light grey hooded tracksuit finished with sharp black 3-stripes, black drawcords and tonal elastic trim for a crisp minimalist athletic look.",
    highlights: ["Clean silver-mist finish", "Black contrast 3-stripes", "Breathable all-day shell"],
    options: [
      { label: "Color", values: ["Silver Mist / Black"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/silver-mist-hooded-tracksuit-1.webp", alt: "Silver Mist 3-Stripe Hooded Tracksuit flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/silver-mist-hooded-tracksuit-2.webp", alt: "Silver Mist 3-Stripe Hooded Tracksuit worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Lightweight water-repellent woven shell in silver mist grey with black 3-stripe detailing, black drawstrings, full-length zipper and matching tapered track pants.",
      },
      {
        title: "Fit and care",
        content:
          "True-to-size athletic fit. Machine wash cold with like colors and air dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },

  // ===================== WINTER JACKETS (5) =====================
  {
    slug: "petrol-thermal-puffer-jacket",
    name: "Petrol Blue Thermal Puffer Jacket",
    category: "jackets",
    categoryLabel: "Jackets",
    subcategory: "Puffer Jackets",
    price: 96,
    subtitle: "Insulated quilted fill · Hooded",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 318,
    description:
      "Deep petrol-blue insulated puffer jacket with high-loft baffled warmth, storm-ready hood, vertical zippered chest pocket and fleece-lined hand pockets for freezing commutes.",
    highlights: ["High-loft thermal fill", "Zippered chest pocket", "Water-repellent shell"],
    options: [
      { label: "Color", values: ["Petrol Blue"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/petrol-thermal-puffer-jacket-1.webp", alt: "Petrol Blue Thermal Puffer Jacket flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/petrol-thermal-puffer-jacket-2.webp", alt: "Petrol Blue Thermal Puffer Jacket worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Matte water-repellent ripstop outer shell packed with lightweight synthetic down insulation, sealed vertical chest zip pocket, insulated hood and dual side handwarmer pockets.",
      },
      {
        title: "Fit and care",
        content:
          "Regular winter fit with room for a hoodie underneath. Machine wash cold gentle cycle; tumble dry low with tennis balls to restore loft.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "midnight-navy-puffer-jacket",
    name: "Midnight Navy Insulated Puffer Jacket",
    category: "jackets",
    categoryLabel: "Jackets",
    subcategory: "Puffer Jackets",
    price: 96,
    subtitle: "Insulated quilted fill · Hooded",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 384,
    description:
      "Midnight navy quilted puffer jacket combining lightweight synthetic down warmth with a sleek matte finish, insulated storm hood and vertical zippered chest pocket.",
    highlights: ["Lightweight winter warmth", "Vertical chest zip pocket", "Windproof matte shell"],
    options: [
      { label: "Color", values: ["Midnight Navy"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/midnight-navy-puffer-jacket-1.webp", alt: "Midnight Navy Insulated Puffer Jacket flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/midnight-navy-puffer-jacket-2.webp", alt: "Midnight Navy Insulated Puffer Jacket worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Weather-resistant woven nylon shell with high-density synthetic fill, full-length storm zipper, secure chest zip pocket, and elasticated cuffs to lock out cold wind.",
      },
      {
        title: "Fit and care",
        content:
          "True-to-size athletic winter silhouette. Machine wash cold on delicate cycle and dry flat.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "jet-black-puffer-jacket",
    name: "Jet Black Thermal Puffer Jacket",
    category: "jackets",
    categoryLabel: "Jackets",
    subcategory: "Puffer Jackets",
    price: 98,
    subtitle: "Insulated quilted fill · Hooded",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 452,
    description:
      "Essential matte jet-black winter puffer jacket engineered for cold-weather protection with quilted thermal baffles, structured hood and zippered chest storage.",
    highlights: ["Matte jet-black finish", "Quilted thermal baffles", "Secure chest & side pockets"],
    options: [
      { label: "Color", values: ["Jet Black"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/jet-black-puffer-jacket-1.webp", alt: "Jet Black Thermal Puffer Jacket flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/jet-black-puffer-jacket-2.webp", alt: "Jet Black Thermal Puffer Jacket worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Durable matte black windproof shell with recycled thermal insulation, high-zip chin guard, vertical zippered chest pocket and deep fleece-lined side pockets.",
      },
      {
        title: "Fit and care",
        content:
          "Modern regular fit designed for effortless daily layering. Machine wash cold gentle cycle.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "olive-3stripe-puffer-jacket",
    name: "Olive 3-Stripe Fleece-Lined Puffer Jacket",
    category: "jackets",
    categoryLabel: "Jackets",
    subcategory: "3-Stripe Puffers",
    price: 104,
    subtitle: "Fleece-lined hood · Heavyweight",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 246,
    description:
      "Heavyweight olive-green puffer jacket featuring crisp white 3-stripe sleeves, a plush brown fleece-lined adjustable hood and hook-and-loop storm cuffs for serious winter warmth.",
    highlights: ["Plush fleece-lined hood", "White 3-stripe sleeves", "Adjustable storm cuffs"],
    options: [
      { label: "Color", values: ["Olive Green / White"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/olive-3stripe-puffer-jacket-1.webp", alt: "Olive 3-Stripe Fleece-Lined Puffer Jacket flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/olive-3stripe-puffer-jacket-2.webp", alt: "Olive 3-Stripe Fleece-Lined Puffer Jacket worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Heavyweight water-repellent olive shell with thick baffled insulation, warm brown micro-fleece hood lining, white 3-stripe sleeve detailing and Velcro-adjustable cuffs.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed winter fit with toggle-adjustable hood and hem. Machine wash cold gentle cycle; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "glacier-white-puffer-jacket",
    name: "Glacier White 3-Stripe Down Puffer Jacket",
    category: "jackets",
    categoryLabel: "Jackets",
    subcategory: "3-Stripe Puffers",
    price: 106,
    subtitle: "Storm-flap shell · Heavyweight",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 208,
    description:
      "Crisp glacier-white hooded puffer jacket accented with bold black 3-stripes along the sleeves, a full wind-blocking front storm placket and adjustable hem toggles.",
    highlights: ["Wind-blocking storm placket", "Black contrast 3-stripes", "Adjustable cuffs & hem"],
    options: [
      { label: "Color", values: ["Glacier White / Black"] },
      { label: "Size", values: ["M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/glacier-white-puffer-jacket-1.webp", alt: "Glacier White 3-Stripe Down Puffer Jacket flat-lay studio view", width: 1000, height: 1000 },
      { src: "/images/products/glacier-white-puffer-jacket-2.webp", alt: "Glacier White 3-Stripe Down Puffer Jacket worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Stain- and water-resistant glacier-white shell with high-loft winter insulation, concealed storm-flap front closure, bungee-toggle hood and hem, and black 3-stripe sleeves.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic winter fit. Spot clean or machine wash cold separately on delicate cycle.",
      },
      SHIPPING_ACCORDION,
    ],
  },

  // ===================== FOOTBALL JERSEYS (3) =====================
  {
    slug: "al-ahly-home-jersey",
    name: "Al Ahly Home Match Jersey — Red & Gold",
    category: "jerseys",
    categoryLabel: "Jerseys",
    subcategory: "Match Kits",
    price: 54,
    subtitle: "Breathable AEROREADY · Official crest",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 640,
    description:
      "Iconic Al Ahly crimson-red home jersey accented with metallic gold 3-stripes, geometric honeycomb tonal pattern and woven 4-star club crest for matchday and everyday pride.",
    highlights: ["Sweat-wicking AEROREADY", "Woven club crest & stars", "Breathable mesh side panels"],
    options: [
      { label: "Color", values: ["Red / Gold"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/al-ahly-home-jersey-1.webp", alt: "Al Ahly Home Match Jersey Red and Gold flat-lay view", width: 1000, height: 1000 },
      { src: "/images/products/al-ahly-home-jersey-2.webp", alt: "Al Ahly Home Match Jersey Red and Gold worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "100% recycled lightweight polyester interlock with moisture-absorbing AEROREADY technology, ribbed crewneck, ventilated mesh side inserts, gold 3-stripe shoulders and woven Al Ahly crest.",
      },
      {
        title: "Fit and care",
        content:
          "Athletic fan-version regular fit. Machine wash cold inside out; do not iron over sponsors or crest.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "al-ahly-away-jersey",
    name: "Al Ahly Away Match Jersey — Black & Silver",
    category: "jerseys",
    categoryLabel: "Jerseys",
    subcategory: "Match Kits",
    price: 54,
    subtitle: "Breathable AEROREADY · Official crest",
    badge: "BEST SELLER",
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 512,
    description:
      "Stealth black Al Ahly away football jersey featuring slate-grey shoulder 3-stripes, sculpted silver-and-white side panels and the signature red-and-gold club crest.",
    highlights: ["Sweat-wicking AEROREADY", "Sculpted silver side panels", "Lightweight match knit"],
    options: [
      { label: "Color", values: ["Black / Silver"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/al-ahly-away-jersey-1.webp", alt: "Al Ahly Away Match Jersey Black and Silver flat-lay view", width: 1000, height: 1000 },
      { src: "/images/products/al-ahly-away-jersey-2.webp", alt: "Al Ahly Away Match Jersey Black and Silver worn by model", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Featherweight recycled polyester match jersey with AEROREADY moisture control, grey shoulder trim, breathable side mesh panels and embroidered Al Ahly crest.",
      },
      {
        title: "Fit and care",
        content:
          "True-to-size athletic cut engineered for pitch or street. Machine wash cold inside out and hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "al-ahly-third-jersey",
    name: "Al Ahly Third Match Jersey — Navy & Gold",
    category: "jerseys",
    categoryLabel: "Jerseys",
    subcategory: "Match Kits",
    price: 56,
    subtitle: "Breathable AEROREADY · Special wave kit",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 428,
    description:
      "Special-edition Al Ahly navy third jersey showcasing a tonal horizontal wave jacquard pattern, bright gold shoulder 3-stripes, gold side trim and monochrome navy-and-silver crest.",
    highlights: ["Tonal wave jacquard", "Gold 3-stripes & side trim", "Sweat-wicking AEROREADY"],
    options: [
      { label: "Color", values: ["Navy / Gold"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      { src: "/images/products/al-ahly-third-jersey-1.webp", alt: "Al Ahly Third Match Jersey Navy and Gold flat-lay view", width: 1000, height: 1000 },
      { src: "/images/products/al-ahly-third-jersey-2.webp", alt: "Al Ahly Third Match Jersey Navy and Gold worn by model front", width: 1000, height: 1000 },
      { src: "/images/products/al-ahly-third-jersey-3.webp", alt: "Al Ahly Third Match Jersey Navy and Gold with sleeve badge", width: 1000, height: 1000 },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Recycled polyester engineered wave-knit fabric with AEROREADY breathability, metallic gold accents, ribbed crewneck collar and high-density woven club crest.",
      },
      {
        title: "Fit and care",
        content:
          "Regular athletic fit. Machine wash cold gentle cycle inside out; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "spiderman-school-bag-set",
    name: "Spider-Man 3-Piece School Bag Set — Red & Navy",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "3-Piece Sets",
    price: 42,
    subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 214,
    description:
      "Complete 3-piece kids school set featuring a 3D molded Spider-Man hardshell backpack with embossed gamepad front pocket, matching insulated lunch bag, and zippered hard pencil case.",
    highlights: [
      "3-piece set: backpack, lunch bag & pencil case",
      "Water-resistant 3D EVA hardshell front",
      "Padded ergonomic shoulder straps & mesh bottle pockets",
    ],
    options: [
      { label: "Color", values: ["Red / Navy"] },
      { label: "Size", values: ["Standard (16\")"] },
    ],
    images: [
      {
        src: "/images/products/spiderman-school-bag-set-1.webp",
        alt: "Spider-Man 3-piece school backpack, lunch bag and pencil case flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/spiderman-school-bag-set-2.webp",
        alt: "Child wearing Spider-Man red and navy 3-piece school backpack and lunch bag",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Durable water-resistant 3D EVA molded front shell with high-density polyester body, dual main compartments, insulated foil-lined lunch bag, and matching hard-shell pencil pouch.",
      },
      {
        title: "Fit and care",
        content:
          "Sized for elementary & primary school students (16-inch height) with adjustable padded straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "captain-america-school-bag-set",
    name: "Captain America 3-Piece School Bag Set — Royal Blue",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "3-Piece Sets",
    price: 42,
    subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 186,
    description:
      "Action-packed royal-blue Captain America 3-piece school set with a glossy 3D hardshell backpack, shield-controller front pocket, insulated lunch tote, and matching pencil case.",
    highlights: [
      "3-piece set: backpack, lunch bag & pencil case",
      "Impact-resistant 3D molded front panel",
      "Breathable padded back & dual side bottle pockets",
    ],
    options: [
      { label: "Color", values: ["Royal Blue"] },
      { label: "Size", values: ["Standard (16\")"] },
    ],
    images: [
      {
        src: "/images/products/captain-america-school-bag-set-1.webp",
        alt: "Captain America 3-piece royal blue school backpack, lunch bag and pencil case flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/captain-america-school-bag-set-2.webp",
        alt: "Child wearing Captain America royal blue school backpack and carrying matching lunch bag",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Glossy 3D EVA hardshell superhero front with reinforced zippers, spacious book compartment, thermal-insulated lunch bag, and matching structured pencil case.",
      },
      {
        title: "Fit and care",
        content:
          "Sized for elementary & primary school students (16-inch height) with cushioned adjustable straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "unicorn-school-bag-set",
    name: "Unicorn 3-Piece School Bag Set — Mint & Magenta",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "3-Piece Sets",
    price: 40,
    subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 238,
    description:
      "Vibrant mint-and-magenta winged unicorn 3-piece school set including a lightweight 3D hardshell backpack with playful front pocket, matching insulated lunch bag, and zippered pencil case.",
    highlights: [
      "3-piece set: backpack, lunch bag & pencil case",
      "Lightweight 3D EVA hardshell graphic panel",
      "Padded shoulder straps & easy-glide double zips",
    ],
    options: [
      { label: "Color", values: ["Mint / Magenta"] },
      { label: "Size", values: ["Standard (16\")"] },
    ],
    images: [
      {
        src: "/images/products/unicorn-school-bag-set-1.webp",
        alt: "Unicorn mint and magenta 3-piece school backpack, lunch bag and pencil case flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/unicorn-school-bag-set-2.webp",
        alt: "Girl wearing Unicorn mint and magenta school backpack and holding matching lunch bag",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Water-resistant 3D EVA molded unicorn panel, roomy main sleeve for notebooks and folders, insulated wipe-clean lunch bag, and structured matching pencil case.",
      },
      {
        title: "Fit and care",
        content:
          "Sized for elementary & primary school students (16-inch height) with ergonomic padded straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "kuromi-school-bag-set",
    name: "Kuromi 3-Piece School Bag Set — Lavender & Pink",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "3-Piece Sets",
    price: 40,
    subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 205,
    description:
      "Pastel lavender-and-pink Kuromi 3-piece school set with iridescent trim, 3D hardshell backpack, matching insulated lunch bag, and coordinated hard-shell pencil case.",
    highlights: [
      "3-piece set: backpack, lunch bag & pencil case",
      "Iridescent pastel trim & 3D EVA hardshell",
      "Side mesh bottle holders & cushioned back panel",
    ],
    options: [
      { label: "Color", values: ["Lavender / Pink"] },
      { label: "Size", values: ["Standard (16\")"] },
    ],
    images: [
      {
        src: "/images/products/kuromi-school-bag-set-1.webp",
        alt: "Kuromi lavender and pink 3-piece school backpack, lunch bag and pencil case flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/kuromi-school-bag-set-2.webp",
        alt: "Girl wearing Kuromi lavender and pink school backpack and holding matching lunch bag",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Pastel water-resistant 3D EVA molded shell with iridescent piping, dual-compartment main body, insulated foil-lined lunch bag, and matching zippered pencil pouch.",
      },
      {
        title: "Fit and care",
        content:
          "Sized for elementary & primary school students (16-inch height) with adjustable padded shoulder straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "frozen-school-bag-set",
    name: "Frozen 3-Piece School Bag Set — Aqua & Purple",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "3-Piece Sets",
    price: 42,
    subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 249,
    description:
      "Icy aqua-and-purple Frozen (Elsa, Anna & Olaf) 3-piece school set featuring a glossy 3D hardshell backpack, matching thermal-insulated lunch bag, and structured zippered pencil case.",
    highlights: [
      "3-piece set: backpack, lunch bag & pencil case",
      "Glossy 3D EVA hardshell Elsa & Anna front",
      "Padded ergonomic straps & side mesh bottle pockets",
    ],
    options: [
      { label: "Color", values: ["Aqua / Purple"] },
      { label: "Size", values: ["Standard (16\")"] },
    ],
    images: [
      {
        src: "/images/products/frozen-school-bag-set-1.webp",
        alt: "Frozen Elsa and Anna aqua and purple 3-piece school backpack, lunch bag and pencil case",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/frozen-school-bag-set-2.webp",
        alt: "Girl wearing Frozen aqua and purple school backpack and holding matching lunch bag",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Water-resistant 3D EVA molded Frozen front panel with durable aqua-and-purple polyester body, spacious dual compartments, insulated lunch bag, and matching pencil case.",
      },
      {
        title: "Fit and care",
        content:
          "Sized for elementary & primary school students (16-inch height) with adjustable padded straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "sofia-school-bag-set",
    name: "Sofia the First 3-Piece School Bag Set — Purple & Pink",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "3-Piece Sets",
    price: 40,
    subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 192,
    description:
      "Royal purple-and-pink Sofia the First 3-piece school set with a 3D molded hardshell backpack, matching insulated lunch bag, and hard-shell zippered pencil case.",
    highlights: [
      "3-piece set: backpack, lunch bag & pencil case",
      "Water-resistant 3D EVA hardshell princess front",
      "Cushioned shoulder straps & side mesh bottle pockets",
    ],
    options: [
      { label: "Color", values: ["Purple / Pink"] },
      { label: "Size", values: ["Standard (16\")"] },
    ],
    images: [
      {
        src: "/images/products/sofia-school-bag-set-1.webp",
        alt: "Sofia the First purple and pink 3-piece school backpack, lunch bag and pencil case flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/sofia-school-bag-set-2.webp",
        alt: "Girl in purple princess dress standing beside Sofia the First 3-piece school bag set",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Glossy 3D EVA molded Sofia the First panel, roomy book and folder compartment, thermal foil-lined lunch bag, and coordinated structured pencil case.",
      },
      {
        title: "Fit and care",
        content:
          "Sized for elementary & primary school students (16-inch height) with adjustable padded shoulder straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "sand-fleece-tracksuit",
    name: "Heavyweight Fleece Hoodie Set — Sand Beige",
    category: "fleece",
    categoryLabel: "Fleece Sets",
    subcategory: "Winter Fleece",
    price: 74,
    subtitle: "380gsm brushed cotton · Hoodie & jogger set",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 164,
    description:
      "Minimalist heavyweight winter fleece tracksuit in warm sand beige. Includes a double-lined drawstring hoodie with kangaroo pocket and matching tapered joggers with ribbed cuffs and zip side pockets.",
    highlights: [
      "380gsm brushed-back cotton fleece",
      "Matching hoodie & tapered jogger set",
      "Zippered jogger pockets & metal-tip drawstrings",
    ],
    options: [
      { label: "Color", values: ["Sand Beige"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/sand-fleece-tracksuit-1.webp",
        alt: "Sand beige heavyweight fleece hoodie and jogger tracksuit set flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/sand-fleece-tracksuit-2.webp",
        alt: "Male model wearing sand beige heavyweight fleece hoodie and matching joggers",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "80% combed cotton / 20% recycled polyester 380gsm brushed winter fleece, double-layer hood, kangaroo front pocket, ribbed cuffs and hem, and zippered side pockets on joggers.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic fit. Machine wash cold inside out with similar colors; tumble dry low.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "cobalt-fleece-tracksuit",
    name: "Heavyweight Fleece Hoodie Set — Cobalt Blue",
    category: "fleece",
    categoryLabel: "Fleece Sets",
    subcategory: "Winter Fleece",
    price: 74,
    subtitle: "380gsm brushed cotton · Hoodie & jogger set",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 142,
    description:
      "Bold cobalt-blue heavyweight winter fleece tracksuit pairing a structured pullover hoodie with matching cuffed joggers for cold-weather warmups and everyday wear.",
    highlights: [
      "380gsm brushed-back cotton fleece",
      "Matching cobalt hoodie & tapered joggers",
      "Ribbed cuffs & reinforced seam stitching",
    ],
    options: [
      { label: "Color", values: ["Cobalt Blue"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/cobalt-fleece-tracksuit-1.webp",
        alt: "Cobalt blue heavyweight fleece hoodie and jogger tracksuit set flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/cobalt-fleece-tracksuit-2.webp",
        alt: "Male model wearing cobalt blue heavyweight fleece hoodie and matching joggers",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "80% combed cotton / 20% recycled polyester 380gsm brushed winter fleece with tonal drawstrings, kangaroo pocket, and elastic-waist tapered joggers.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic fit. Machine wash cold inside out with similar colors; tumble dry low.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "sky-black-fleece-tracksuit",
    name: "Heavyweight Fleece Hoodie Set — Sky Blue & Black",
    category: "fleece",
    categoryLabel: "Fleece Sets",
    subcategory: "Winter Fleece",
    price: 74,
    subtitle: "380gsm brushed cotton · Two-tone winter set",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 158,
    description:
      "Two-tone winter fleece set combining a soft sky-blue heavyweight pullover hoodie with jet-black cuffed fleece joggers for clean contrast and all-day warmth.",
    highlights: [
      "Two-tone sky-blue hoodie & black joggers",
      "380gsm soft brushed winter fleece",
      "Zippered jogger pockets & ribbed ankle cuffs",
    ],
    options: [
      { label: "Color", values: ["Sky Blue / Black"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/sky-black-fleece-tracksuit-1.webp",
        alt: "Sky blue fleece hoodie paired with black joggers flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/sky-black-fleece-tracksuit-2.webp",
        alt: "Male model wearing sky blue fleece hoodie and black joggers",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "380gsm cotton-blend brushed fleece sky-blue hoodie paired with matching-weight jet-black tapered joggers featuring drawstring waist and zippered pockets.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic fit. Machine wash cold inside out with similar colors; tumble dry low.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "white-black-fleece-tracksuit",
    name: "Heavyweight Fleece Hoodie Set — White & Black",
    category: "fleece",
    categoryLabel: "Fleece Sets",
    subcategory: "Winter Fleece",
    price: 74,
    subtitle: "380gsm brushed cotton · Monochrome winter set",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 171,
    description:
      "Crisp monochrome winter fleece tracksuit pairing a pure white heavyweight pullover hoodie with jet-black cuffed joggers — timeless off-duty and warmup essentials.",
    highlights: [
      "Monochrome white hoodie & black joggers",
      "380gsm brushed-back winter cotton fleece",
      "Double-lined hood & zippered jogger pockets",
    ],
    options: [
      { label: "Color", values: ["White / Black"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/white-black-fleece-tracksuit-1.webp",
        alt: "White heavyweight fleece hoodie paired with black joggers flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/white-black-fleece-tracksuit-2.webp",
        alt: "Male model wearing white heavyweight fleece hoodie and black joggers",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "380gsm brushed cotton-blend fleece white hoodie with metal-tip drawstrings and jet-black tapered joggers with elastic waist and ribbed cuffs.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic fit. Wash white top and black joggers separately in cold water; tumble dry low.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "forest-green-backpack",
    name: "Forest Green Multi-Pocket Backpack — Teddy Charm",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "Backpacks",
    price: 34,
    subtitle: "Water-repellent nylon · Multi-zip organizer",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 118,
    description:
      "Lightweight forest-green school backpack finished with contrast cream zippers, diagonal quick-access front pocket, lower organizer pouch, cute embroidered patch, and detachable plush teddy keychain.",
    highlights: [
      "Water-repellent lightweight nylon",
      "Diagonal + lower front zip pockets",
      "Detachable plush teddy bear keychain",
    ],
    options: [
      { label: "Color", values: ["Forest Green / Cream"] },
      { label: "Size", values: ["One Size (17\")"] },
    ],
    images: [
      {
        src: "/images/products/forest-green-backpack-1.webp",
        alt: "Forest green multi-pocket school backpack with cream zippers and teddy charm flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/forest-green-backpack-2.webp",
        alt: "Boy wearing forest green multi-pocket school backpack with teddy bear keychain",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Durable water-repellent nylon shell with contrast cream zip tracks, padded inner book sleeve, two front organizer pockets, side bottle holders, and removable plush charm.",
      },
      {
        title: "Fit and care",
        content:
          "17-inch everyday school capacity with adjustable padded straps. Spot clean with mild soap and damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "cat-dusty-rose-backpack",
    name: "CAT Classic School Backpack — Dusty Rose",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "Backpacks",
    price: 38,
    subtitle: "Heavy-duty canvas · Classic round badge",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 152,
    description:
      "Rugged dusty-rose CAT everyday school backpack crafted from abrasion-resistant woven canvas with bold circular CAT crest, spacious main compartment, front zip pocket, and headphone port.",
    highlights: [
      "Abrasion-resistant heavy-duty woven canvas",
      "Signature circular CAT front logo",
      "Front zip pocket & padded shoulder straps",
    ],
    options: [
      { label: "Color", values: ["Dusty Rose / Black"] },
      { label: "Size", values: ["One Size (17\")"] },
    ],
    images: [
      {
        src: "/images/products/cat-dusty-rose-backpack-1.webp",
        alt: "CAT classic dusty rose school backpack with black circular logo flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/cat-dusty-rose-backpack-2.webp",
        alt: "Boy wearing CAT dusty rose school backpack in studio",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "600D abrasion-resistant polyester canvas with reinforced bottom panel, roomy A4/laptop main compartment, zippered front utility pocket, and top grab handle.",
      },
      {
        title: "Fit and care",
        content:
          "17-inch standard school & campus capacity with cushioned adjustable straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "cat-charcoal-backpack",
    name: "CAT Utility School Backpack — Charcoal & Yellow",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "Backpacks",
    price: 38,
    subtitle: "600D ripstop · Slim utility silhouette",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 179,
    description:
      "Sleek charcoal-grey CAT Caterpillar backpack featuring high-contrast yellow embroidered branding, full-width horizontal zip pocket, and structured 600D utility fabric built for heavy textbooks.",
    highlights: [
      "Heavyweight 600D charcoal utility fabric",
      "Iconic yellow CAT & Caterpillar branding",
      "Structured slim profile for books & laptop",
    ],
    options: [
      { label: "Color", values: ["Charcoal / Yellow"] },
      { label: "Size", values: ["One Size (17\")"] },
    ],
    images: [
      {
        src: "/images/products/cat-charcoal-backpack-1.webp",
        alt: "CAT Caterpillar charcoal grey and yellow school backpack flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/cat-charcoal-backpack-2.webp",
        alt: "Boy wearing CAT Caterpillar charcoal grey and yellow backpack",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Heavy-duty 600D polyester shell, full-width zippered front organizer pocket, reinforced stitching, padded back panel, and internal 15-inch laptop/notebook divider.",
      },
      {
        title: "Fit and care",
        content:
          "17-inch everyday school & commute capacity with ergonomic shoulder straps. Wipe clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "golden-star-backpack",
    name: "Golden Star Sport Backpack + Pouch — Black & Silver",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "Backpacks",
    price: 36,
    subtitle: "Reflective camo · Includes detachable pencil pouch",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 134,
    description:
      "Sporty black-and-silver camo Golden Star school backpack with diagonal graphic stripe, oversized front pocket, side mesh pockets, and a matching clip-on silver zippered pencil pouch.",
    highlights: [
      "Includes matching clip-on pencil pouch",
      "Silver camo & diagonal Golden Star graphic",
      "Water-resistant athletic polyester shell",
    ],
    options: [
      { label: "Color", values: ["Black / Silver Camo"] },
      { label: "Size", values: ["One Size (17\")"] },
    ],
    images: [
      {
        src: "/images/products/golden-star-backpack-1.webp",
        alt: "Golden Star black and silver camo school backpack with clip-on pencil pouch flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/golden-star-backpack-2.webp",
        alt: "Boy wearing Golden Star black and silver camo school backpack",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Water-resistant black and silver-camo polyester body, spacious dual main compartments, front zip flap pocket, detachable side pencil case, and padded back.",
      },
      {
        title: "Fit and care",
        content:
          "17-inch school & sport capacity with adjustable padded straps. Spot clean with a damp cloth.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "mens-parachute-cargo-pants",
    name: "Men's Woven Parachute Cargo Pants",
    category: "pants",
    categoryLabel: "Cargo Pants",
    subcategory: "Parachute Cargo",
    price: 46,
    subtitle: "Ripstop woven nylon · Bungee ankle cuffs",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 147,
    description:
      "Lightweight woven ripstop parachute cargo pants with articulated knee darts, bellows side cargo pockets with toggle closures, elastic bungee-cord waist, and cinchable ankle toggles.",
    highlights: [
      "3 colorways: Olive, Burgundy & Charcoal",
      "Articulated knees & bellows cargo pockets",
      "Adjustable bungee waist & ankle toggles",
    ],
    options: [
      { label: "Color", values: ["Olive Green", "Burgundy", "Charcoal Grey"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/mens-parachute-cargo-pants-1.webp",
        alt: "Men's woven parachute cargo pants in olive green, burgundy and charcoal grey flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/mens-parachute-cargo-pants-2.webp",
        alt: "Male model wearing olive green woven parachute cargo pants",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Lightweight water-repellent 100% nylon crinkle ripstop with articulated knee pleats, flap cargo pockets, side hand pockets, and bungee-toggle waist and cuffs.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed straight parachute fit; cinch cuffs for a tapered jogger silhouette. Machine wash cold gentle cycle; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "womens-parachute-cargo-pants",
    name: "Women's Strap Parachute Cargo Pants",
    category: "pants",
    categoryLabel: "Cargo Pants",
    subcategory: "Parachute Cargo",
    price: 46,
    subtitle: "High-waist ripstop · Buckle cargo straps",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 163,
    description:
      "High-waisted women's woven parachute cargo pants accented with utilitarian buckle-strap thigh pockets, drawstring elastic waistband, and adjustable bungee ankle cuffs.",
    highlights: [
      "4 colorways: Olive, Charcoal, Blush & Black",
      "High-waist drawstring & buckle cargo straps",
      "Cinchable bungee ankle toggles",
    ],
    options: [
      { label: "Color", values: ["Olive Green", "Charcoal Grey", "Blush Pink", "Jet Black"] },
      { label: "Size", values: ["S", "M", "L", "XL"] },
    ],
    images: [
      {
        src: "/images/products/womens-parachute-cargo-pants-1.webp",
        alt: "Women's buckle-strap parachute cargo pants in charcoal, olive, blush pink and black flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/womens-parachute-cargo-pants-2.webp",
        alt: "Female model wearing olive green buckle-strap parachute cargo pants",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Breathable water-repellent crinkle nylon with high-rise smocked drawstring waist, utility buckle-strap cargo pockets, and adjustable toggle hems.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed high-waist parachute fit. Machine wash cold gentle cycle inside out; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "air-max-plus-3-navy",
    name: "Air Max Plus III — Midnight Navy & Silver",
    category: "sneakers",
    categoryLabel: "Sneakers",
    subcategory: "Tuned Air",
    price: 118,
    subtitle: "Tuned Air cushioning · Grid mesh & TPU cage",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 234,
    description:
      "Futuristic Air Max Plus III in midnight navy with metallic silver TPU speed lines, breathable grid-pattern mesh upper, aerodynamic heel clip, and visible Tuned Air heel and forefoot units.",
    highlights: [
      "Visible heel & forefoot Tuned Air units",
      "Metallic silver aerodynamic TPU cage",
      "Breathable navy grid mesh & crisp white midsole",
    ],
    options: [
      { label: "Color", values: ["Navy / Silver"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/air-max-plus-3-navy-1.webp",
        alt: "Air Max Plus III Midnight Navy and Silver side profile view",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/air-max-plus-3-navy-2.webp",
        alt: "Air Max Plus III Midnight Navy and Silver pair three-quarter studio view",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Breathable engineered mesh upper reinforced with molded TPU heel and midfoot overlays, dual-chamber Tuned Air midsole cushioning, and high-traction rubber outsole.",
      },
      {
        title: "Fit and care",
        content:
          "True to EU sizing with snug athletic collar support. Wipe clean with a soft brush and mild sneaker cleaner.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "air-max-plus-3-volt",
    name: "Air Max Plus III — Black & Volt Neon",
    category: "sneakers",
    categoryLabel: "Sneakers",
    subcategory: "Tuned Air",
    price: 118,
    subtitle: "Tuned Air cushioning · Stealth volt accents",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 198,
    description:
      "Stealth black Air Max Plus III energized with electric volt-green gradient mesh, volt heel cage accents, blacked-out Tuned Air midsole, and reflective grid detailing.",
    highlights: [
      "Electric volt gradient & heel cage accents",
      "Full blacked-out Tuned Air sole unit",
      "Structured TPU heel stabilizer",
    ],
    options: [
      { label: "Color", values: ["Black / Volt"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/air-max-plus-3-volt-1.webp",
        alt: "Air Max Plus III Black and Volt Neon side profile view",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/air-max-plus-3-volt-2.webp",
        alt: "Air Max Plus III Black and Volt Neon pair three-quarter studio view",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Grid-mesh and synthetic leather upper with neon volt gradient midfoot, molded TPU heel clip, Tuned Air cushioning pods, and durable waffle-lug rubber outsole.",
      },
      {
        title: "Fit and care",
        content:
          "True to EU sizing with supportive padded ankle collar. Spot clean with a damp cloth and soft brush.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "air-max-plus-3-black-white",
    name: "Air Max Plus III — Triple Black & White",
    category: "sneakers",
    categoryLabel: "Sneakers",
    subcategory: "Tuned Air",
    price: 118,
    subtitle: "Tuned Air cushioning · Monochrome essential",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 267,
    description:
      "Clean monochrome Air Max Plus III pairing an all-black leather and mesh upper with glossy tonal TPU ribs, mini white swoosh, and contrast white Tuned Air midsole.",
    highlights: [
      "Monochrome black upper & white Tuned Air midsole",
      "Glossy tonal TPU ribs & heel armor",
      "All-day responsive heel & forefoot cushioning",
    ],
    options: [
      { label: "Color", values: ["Black / White"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/air-max-plus-3-black-white-1.webp",
        alt: "Air Max Plus III Black and White side profile view",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/air-max-plus-3-black-white-2.webp",
        alt: "Air Max Plus III Black and White pair three-quarter studio view",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Breathable black mesh and synthetic leather overlays, sculpted glossy TPU heel clip, visible Tuned Air units in a crisp white midsole, and black rubber outsole.",
      },
      {
        title: "Fit and care",
        content:
          "True to EU sizing. Wipe clean with a damp cloth and mild soap; air dry away from direct heat.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "air-max-plus-3-crimson",
    name: "Air Max Plus III — Black, Crimson & White",
    category: "sneakers",
    categoryLabel: "Sneakers",
    subcategory: "Tuned Air",
    price: 118,
    subtitle: "Tuned Air cushioning · Bred motorsport edition",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 245,
    description:
      "High-impact black, white, and crimson-red Air Max Plus III featuring a bold red tongue, red-tinted visible Air chambers, white speed-line TPU cage, and crimson outsole tread.",
    highlights: [
      "Crimson-red tongue & tinted Tuned Air chambers",
      "Contrast white aerodynamic TPU ribs",
      "High-grip crimson & black rubber outsole",
    ],
    options: [
      { label: "Color", values: ["Black / Crimson"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/air-max-plus-3-crimson-1.webp",
        alt: "Air Max Plus III Black Crimson and White side profile view",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/air-max-plus-3-crimson-2.webp",
        alt: "Air Max Plus III Black Crimson and White pair three-quarter studio view",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Layered black mesh and synthetic leather upper, crimson tongue and lace loops, white TPU side and heel speed lines, and visible crimson-tinted Tuned Air midsole.",
      },
      {
        title: "Fit and care",
        content:
          "True to EU sizing. Clean gently with a soft brush and sneaker soap; air dry.",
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
  if (
    category === "fuel" ||
    category === "train" ||
    category === "lift" ||
    category === "tracksuits" ||
    category === "jackets" ||
    category === "jerseys" ||
    category === "bags" ||
    category === "fleece" ||
    category === "pants" ||
    category === "sneakers"
  ) {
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
    tracksuits: PRODUCTS.filter((p) => p.category === "tracksuits").length,
    jackets: PRODUCTS.filter((p) => p.category === "jackets").length,
    jerseys: PRODUCTS.filter((p) => p.category === "jerseys").length,
    bags: PRODUCTS.filter((p) => p.category === "bags").length,
    fleece: PRODUCTS.filter((p) => p.category === "fleece").length,
    pants: PRODUCTS.filter((p) => p.category === "pants").length,
    sneakers: PRODUCTS.filter((p) => p.category === "sneakers").length,
  };
}
