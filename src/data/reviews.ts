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
    handle: "@chris.lifts",
    role: "Verified buyer",
    quote:
      "“The vanilla whey tastes like actual vanilla. No chalky aftertaste, it mixes in a few shakes, and the label is short enough to read in the queue.”",
    productName: "Whey Isolate",
    productSlug: "whey-isolate",
    productPrice: "$48",
    productImage: "/images/products/whey-isolate-1.webp",
    portraitImage: "/images/reviews/review-1-chris.webp",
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
    productImage: "/images/products/training-tee-1.webp",
    portraitImage: "/images/reviews/review-2-leo.webp",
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
    productImage: "/images/products/electrolyte-mix-1.webp",
    portraitImage: "/images/reviews/review-3-ines.webp",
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
    productImage: "/images/products/heavyweight-hoodie-1.webp",
    portraitImage: "/images/reviews/review-4-maya.webp",
    portraitAlt: "Athlete wearing ATHLETIC Heavyweight Hoodie",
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
    productImage: "/images/products/hex-dumbbell-pair-1.webp",
    portraitImage: "/images/reviews/review-5-sara.webp",
    portraitAlt: "Athlete training with ATHLETIC Hex Dumbbell Pair",
    portraitWidth: 1254,
    portraitHeight: 1254,
  },
];
