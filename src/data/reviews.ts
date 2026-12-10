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

export const REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    handle: "@omar.runs",
    role: "Verified buyer",
    quote:
      "“The charcoal hooded tracksuit fits clean, blocks the wind on early runs, and still looks sharp after months of washing.”",
    productName: "Charcoal 3-Stripe Hooded Tracksuit",
    productSlug: "charcoal-hooded-tracksuit",
    productPrice: "$72",
    productImage: "/images/products/charcoal-hooded-tracksuit-1.webp",
    portraitImage: "/images/reviews/review-1-chris.webp",
    portraitAlt: "Customer sitting on a stadium running track",
    portraitWidth: 1000,
    portraitHeight: 1333,
  },
  {
    id: "review-2",
    handle: "@karim.kicks",
    role: "Verified buyer",
    quote:
      "“The Air Max Plus III cushioning feels unreal all day. Crimson colorway pops in person and the delivery to Cairo took two days.”",
    productName: "Air Max Plus III — Crimson & Black",
    productSlug: "air-max-plus-3-crimson",
    productPrice: "$89",
    productImage: "/images/products/air-max-plus-3-crimson-1.webp",
    portraitImage: "/images/reviews/review-2-leo.webp",
    portraitAlt: "Runner tying his shoe on a coastal road",
    portraitWidth: 1000,
    portraitHeight: 1333,
  },
  {
    id: "review-3",
    handle: "@youssef.skates",
    role: "Verified buyer",
    quote:
      "“Cougar inline skates roll super smooth on asphalt. The hard boot locks your ankle in and the CNC aluminum frame feels rock solid.”",
    productName: "Cougar Active Inline Skates — Black & Mint",
    productSlug: "cougar-active-skates-black-mint",
    productPrice: "$79",
    productImage: "/images/products/cougar-active-skates-black-mint-1.webp",
    portraitImage: "/images/reviews/review-3-ines.webp",
    portraitAlt: "Customer stretching on a blue running track",
    portraitWidth: 1000,
    portraitHeight: 1333,
  },
  {
    id: "review-4",
    handle: "@maya.winter",
    role: "Verified buyer",
    quote:
      "“The heavyweight fleece set is what I live in all winter. Thick 380gsm cotton inside, great fit, and zero pilling after washes.”",
    productName: "Adidas Trefoil Fleece Tracksuit — Charcoal",
    productSlug: "adidas-trefoil-fleece-tracksuit",
    productPrice: "$68",
    productImage: "/images/products/adidas-trefoil-fleece-tracksuit-1.webp",
    portraitImage: "/images/reviews/review-4-maya.webp",
    portraitAlt: "Athlete wearing ATHLETIC fleece tracksuit",
    portraitWidth: 1254,
    portraitHeight: 1254,
  },
  {
    id: "review-5",
    handle: "@tarek.rides",
    role: "Verified buyer",
    quote:
      "“Picked up the 26\" mountain bike from the Kafr El-Sheikh branch — smooth 21-speed shifting, strong disc brakes, and awesome black & lime finish.”",
    productName: '26" 21-Speed Mountain Bike — Matte Black & Lime',
    productSlug: "mountain-bike-26-black-lime",
    productPrice: "$219",
    productImage: "/images/products/mountain-bike-26-black-lime-1.webp",
    portraitImage: "/images/reviews/review-5-sara.webp",
    portraitAlt: "Athlete training with ATHLETIC gear",
    portraitWidth: 1254,
    portraitHeight: 1254,
  },
];
