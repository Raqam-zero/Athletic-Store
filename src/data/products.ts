export type ProductCategory =
  | "tracksuits"
  | "jackets"
  | "jerseys"
  | "bags"
  | "fleece"
  | "pants"
  | "sneakers"
  | "skates"
  | "bikes";

export const ACTIVE_PRODUCT_CATEGORIES = new Set<string>([
  "tracksuits",
  "jackets",
  "jerseys",
  "bags",
  "fleece",
  "pants",
  "sneakers",
  "skates",
  "bikes",
]);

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
  {
    slug: "adidas-trefoil-fleece-tracksuit",
    name: "Adidas Trefoil Fleece Tracksuit — Jet Black",
    category: "fleece",
    categoryLabel: "Fleece Sets",
    subcategory: "Winter Fleece",
    price: 84,
    subtitle: "Brushed cotton fleece · Hoodie & cuffed joggers",
    badge: "BEST SELLER",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 284,
    description:
      "Iconic jet-black Adidas Originals Trefoil fleece tracksuit featuring a heavyweight pullover hoodie with bold white chest Trefoil print and matching tapered fleece joggers.",
    highlights: [
      "Heavyweight brushed cotton-blend fleece",
      "Iconic white Trefoil chest & hip branding",
      "Kangaroo pocket & tapered ribbed cuffs",
    ],
    options: [
      { label: "Color", values: ["Jet Black"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/adidas-trefoil-fleece-tracksuit-1.webp",
        alt: "Adidas Originals black Trefoil fleece hoodie flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/adidas-trefoil-fleece-tracksuit-2.webp",
        alt: "Adidas Originals black Trefoil fleece joggers flat-lay",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/adidas-trefoil-fleece-tracksuit-3.webp",
        alt: "Athlete wearing full black Adidas Trefoil fleece tracksuit on gym bench",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "80% cotton / 20% recycled polyester heavyweight brushed fleece with bold screen-printed Trefoil logo, double-layer drawstring hood, and elastic-waist joggers.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed athletic fit. Machine wash cold inside out; do not iron over logo; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "white-mesh-running-sneakers",
    name: "Essential Mesh Running Sneakers — Pure White",
    category: "sneakers",
    categoryLabel: "Sneakers",
    subcategory: "Running",
    price: 68,
    subtitle: "Lightweight EVA midsole · Breathable mesh",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 162,
    description:
      "Clean pure-white everyday running and gym sneakers built with breathable open-mesh panels, tonal synthetic overlays, cushioned charcoal collar lining, and featherlight sculpted EVA midsole.",
    highlights: [
      "Breathable open-mesh & tonal overlays",
      "Featherlight cushioned EVA midsole",
      "Padded charcoal collar & heel pull tab",
    ],
    options: [
      { label: "Color", values: ["Pure White"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/white-mesh-running-sneakers-1.webp",
        alt: "Pure white breathable mesh everyday running sneakers pair",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Breathable engineered mesh upper with supportive synthetic mudguard, soft charcoal textile collar lining, cushioned EVA foam midsole, and durable rubber tread.",
      },
      {
        title: "Fit and care",
        content:
          "True to EU sizing for daily training and walking. Wipe clean with a damp cloth and mild soap.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "camo-sport-clogs",
    name: "LiteRide Camo Recovery Clogs — Slate & Black",
    category: "sneakers",
    categoryLabel: "Sneakers",
    subcategory: "Sport Clogs",
    price: 44,
    subtitle: "Perforated foam · Pivoting heel strap",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 193,
    description:
      "Ultra-lightweight post-workout recovery clogs in slate-blue and charcoal camouflage featuring breathable 360-degree perforated uppers, massaging footbed nubs, and a pivoting heel strap.",
    highlights: [
      "360° breathable perforated foam upper",
      "Cushioned recovery footbed & pivoting strap",
      "Waterproof, quick-rinse post-gym comfort",
    ],
    options: [
      { label: "Color", values: ["Slate Camo / Black"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/camo-sport-clogs-1.webp",
        alt: "Slate and black camouflage perforated recovery sport clogs",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Soft molded closed-cell foam with slate camo print, massaging textured footbed, pivoting backstrap for locked-in or slip-on wear, and non-marking outsole.",
      },
      {
        title: "Fit and care",
        content:
          "Relaxed roomy fit. Rinse with cool water and mild soap; keep out of extreme direct heat.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "grey-camo-polo-tracksuit",
    name: "Summer Camo Polo Tracksuit — Grey & Light Grey",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Summer Sets",
    price: 58,
    subtitle: "Breathable piqué polo · Matching summer joggers",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 128,
    description:
      "Two-piece summer athletic set pairing a short-sleeve grey micro-camo polo with crisp white contrast collar and cuffs alongside lightweight light-grey drawstring joggers.",
    highlights: [
      "Breathable summer micro-camo piqué polo",
      "Crisp white contrast collar & sleeve trim",
      "Lightweight light-grey drawstring joggers",
    ],
    options: [
      { label: "Color", values: ["Grey Camo / Light Grey"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/grey-camo-polo-tracksuit-1.webp",
        alt: "Grey camo short-sleeve polo and light grey summer jogger set flat-lay",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Breathable cotton-poly micro-piqué polo shirt with contrast white ribbed collar and cuff trim, paired with lightweight summer-weight tapered joggers.",
      },
      {
        title: "Fit and care",
        content:
          "Regular athletic fit. Machine wash cold with like colors; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "burgundy-camo-polo-tracksuit",
    name: "Summer Camo Polo Tracksuit — Burgundy & Black",
    category: "tracksuits",
    categoryLabel: "Tracksuits",
    subcategory: "Summer Sets",
    price: 58,
    subtitle: "Breathable piqué polo · Matching black joggers",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 135,
    description:
      "Two-piece summer tracksuit pairing a burgundy micro-camo short-sleeve polo with crisp white collar and sleek jet-black lightweight joggers for warm-weather comfort.",
    highlights: [
      "Burgundy micro-camo breathable polo",
      "Crisp white collar & embroidered chest crest",
      "Lightweight jet-black tapered joggers",
    ],
    options: [
      { label: "Color", values: ["Burgundy Camo / Black"] },
      { label: "Size", values: ["S", "M", "L", "XL", "XXL"] },
    ],
    images: [
      {
        src: "/images/products/burgundy-camo-polo-tracksuit-1.webp",
        alt: "Burgundy camo short-sleeve polo and black summer jogger set flat-lay",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Lightweight breathable cotton-blend piqué polo with white contrast collar and matching summer-weight jet-black drawstring joggers.",
      },
      {
        title: "Fit and care",
        content:
          "Regular athletic fit. Machine wash cold inside out; hang dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "matte-white-shaker-bottle",
    name: "Matte White Gym Shaker Bottle — 700ml",
    category: "bags",
    categoryLabel: "School Bags",
    subcategory: "Accessories",
    price: 18,
    subtitle: "BPA-free · Leak-proof flip cap & measurement scale",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 210,
    description:
      "Minimalist matte-white 700ml gym shaker bottle with embossed ml/oz volume markings, integrated carry loop, and leak-proof snap-lock flip spout for smooth mixing anywhere.",
    highlights: [
      "700ml / 24oz embossed measurement scale",
      "Leak-proof snap-lock flip cap & carry loop",
      "BPA-free, odor-resistant & dishwasher safe",
    ],
    options: [
      { label: "Color", values: ["Matte White"] },
      { label: "Size", values: ["700 ml"] },
    ],
    images: [
      {
        src: "/images/products/matte-white-shaker-bottle-1.webp",
        alt: "Minimalist matte white 700ml gym shaker bottle with flip cap",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Food-grade BPA-free polypropylene body with matte finish, embossed oz/ml markings, twist-tight lid, snap-lock drinking spout, and integrated carry loop.",
      },
      {
        title: "Fit and care",
        content:
          "Fits standard car and gym cup holders. Top-rack dishwasher safe; rinse promptly after shakes.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "cougar-active-skates-black-mint",
    name: "Cougar Active Inline Skates — Black, White & Mint",
    category: "skates",
    categoryLabel: "Skates",
    subcategory: "Inline Skates",
    price: 96,
    subtitle: "Aluminum frame · Dual micro-buckles & PU wheels",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 174,
    description:
      "Hard-boot Cougar Active urban inline skates in matte black with crisp white dual ratchet buckles, CNC aluminum frame, mint-hub high-rebound PU wheels, and ABEC-7 speed bearings.",
    highlights: [
      "Hard-shell vented boot with dual micro-buckles",
      "CNC white aluminum frame & ABEC-7 bearings",
      "High-rebound 80mm PU wheels with mint hubs",
    ],
    options: [
      { label: "Color", values: ["Black / White / Mint"] },
      { label: "Size", values: ["38–41", "42–45"] },
    ],
    images: [
      {
        src: "/images/products/cougar-active-skates-black-mint-1.webp",
        alt: "Cougar Active black white and mint inline roller skates pair",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Impact-resistant molded PP shell, removable breathable mesh liner, lace + dual white ratchet buckle closure, CNC aluminum frame, and 80mm 85A PU wheels.",
      },
      {
        title: "Fit and care",
        content:
          "Snug supportive ankle fit. Wipe shell clean after outdoor sessions and rotate wheels periodically for even wear.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "cougar-future-skates-cyan",
    name: "Cougar Future Inline Skates — Cyan & Yellow",
    category: "skates",
    categoryLabel: "Skates",
    subcategory: "Inline Skates",
    price: 88,
    subtitle: "Adjustable fit · Rear heel brake & ABEC-7",
    badge: "NEW",
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 148,
    description:
      "Vibrant cyan-blue Cougar Future inline skates with neon yellow laces, comic-graphic padded inner cuff, locking memory buckles, matching cyan frame, and detachable rear heel brake.",
    highlights: [
      "Vibrant cyan hard-shell boot & yellow laces",
      "Dual locking buckles + detachable heel brake",
      "Smooth-rolling translucent cyan PU wheels",
    ],
    options: [
      { label: "Color", values: ["Cyan / Yellow"] },
      { label: "Size", values: ["34–37", "38–41"] },
    ],
    images: [
      {
        src: "/images/products/cougar-future-skates-cyan-1.webp",
        alt: "Cougar Future cyan blue and yellow inline roller skate side profile",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "Vented cyan molded shell, plush graphic comfort liner, triple closure (laces, 45° power strap, cuff buckle), reinforced frame, ABEC-7 bearings, and rear brake.",
      },
      {
        title: "Fit and care",
        content:
          "Push-button size-adjustable range for growing skaters. Clean with damp cloth; avoid wet puddles to protect bearings.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "cougar-sgs-pro-skates-black",
    name: "Cougar SGS Pro Inline Skates — Stealth Black & Mint",
    category: "skates",
    categoryLabel: "Skates",
    subcategory: "Freeskate",
    price: 108,
    subtitle: "87.5mm speed wheels · CNC black alloy frame",
    badge: "NEW",
    isNewArrival: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 161,
    description:
      "Pro-grade Cougar SGS freeskates in stealth matte black with mint graphic accents, oversized 87.5mm high-speed PU wheels, rigid CNC black aluminum frame, and shock-absorbing heel pad.",
    highlights: [
      "Pro CNC black aluminum frame (87.5mm setup)",
      "Shock-absorbing heel & replaceable side slider",
      "Triple-lock cuff buckle, 45° ratchet & laces",
    ],
    options: [
      { label: "Color", values: ["Black / Mint"] },
      { label: "Size", values: ["40", "41", "42", "43", "44", "45"] },
    ],
    images: [
      {
        src: "/images/products/cougar-sgs-pro-skates-black-1.webp",
        alt: "Cougar SGS Pro stealth black and mint freeskate inline roller skate",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          "High-density vented freeskate shell with replaceable lateral sliders, CNC extruded black alloy frame, 87.5mm high-rebound PU wheels, and precision ABEC-9 bearings.",
      },
      {
        title: "Fit and care",
        content:
          "True to EU sizing with heat-moldable comfort liner. Check axle bolts before riding and keep bearings dry.",
      },
      SHIPPING_ACCORDION,
    ],
  },
  {
    slug: "mountain-bike-26-black-lime",
    name: '26" 21-Speed Mountain Bike — Matte Black & Lime',
    subtitle: "21-speed SunRun drivetrain · Front suspension · Dual disc brakes",
    category: "bikes",
    categoryLabel: "Bikes",
    subcategory: "Mountain Bikes",
    price: 219,
    rating: 4.9,
    reviewCount: 27,
    isBestSeller: false,
    isNewArrival: true,
    description:
      'Built for trails, city streets, and weekend climbs, this 26" mountain bike pairs a matte black steel frame with neon lime accents, a front suspension fork, front and rear mechanical disc brakes, and a crisp 21-speed SunRun drivetrain.',
    highlights: [
      "21-speed SunRun Scarus 3x7 drivetrain",
      "Front suspension fork & mechanical disc brakes",
      '26" all-terrain knobby tires with front mudguard',
    ],
    options: [
      { label: "Color", values: ["Matte Black / Lime"] },
      { label: "Size", values: ['26"'] },
    ],
    images: [
      {
        src: "/images/products/mountain-bike-26-black-lime-1.webp",
        alt: '26" 21-speed mountain bike in matte black and lime green',
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/mountain-bike-26-black-lime-2.webp",
        alt: "Close-up of SunRun Scarus 3-speed front derailleur and triple crankset",
        width: 1000,
        height: 1000,
      },
      {
        src: "/images/products/mountain-bike-26-black-lime-3.webp",
        alt: "Close-up of SunRun 7-speed rear derailleur and freewheel cassette",
        width: 1000,
        height: 1000,
      },
    ],
    accordions: [
      {
        title: "Details",
        content:
          '26-inch all-terrain mountain bike with reinforced matte black and lime frame, telescopic front suspension fork, front and rear mechanical disc brakes, SunRun 3x7 (21-speed) geared drivetrain, alloy rims, and splash guard.',
      },
      {
        title: "Fit and care",
        content:
          '26" wheel size suits riders approximately 155–185 cm tall with an adjustable quick-release saddle. Keep the chain lightly lubricated and check brake cable tension and tire pressure regularly.',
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
    category === "tracksuits" ||
    category === "jackets" ||
    category === "jerseys" ||
    category === "bags" ||
    category === "fleece" ||
    category === "pants" ||
    category === "sneakers" ||
    category === "skates" ||
    category === "bikes"
  ) {
    return PRODUCTS.filter((p) => p.category === category);
  }
  return PRODUCTS;
}

export function getCategoryCounts() {
  return {
    all: PRODUCTS.length,
    tracksuits: PRODUCTS.filter((p) => p.category === "tracksuits").length,
    jackets: PRODUCTS.filter((p) => p.category === "jackets").length,
    jerseys: PRODUCTS.filter((p) => p.category === "jerseys").length,
    bags: PRODUCTS.filter((p) => p.category === "bags").length,
    fleece: PRODUCTS.filter((p) => p.category === "fleece").length,
    pants: PRODUCTS.filter((p) => p.category === "pants").length,
    sneakers: PRODUCTS.filter((p) => p.category === "sneakers").length,
    skates: PRODUCTS.filter((p) => p.category === "skates").length,
    bikes: PRODUCTS.filter((p) => p.category === "bikes").length,
  };
}
