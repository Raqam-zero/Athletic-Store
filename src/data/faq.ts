export interface FaqItem {
  question: string;
  answer: string;
  category: "fuel" | "train" | "lift" | "orders";
}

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
    question: "Is ATHLETIC third-party tested?",
    answer:
      "Every single batch of ATHLETIC Fuel is sent to three independent laboratories to verify protein content, heavy-metal safety and purity before it leaves our warehouse.",
  },
  {
    category: "fuel",
    question: "Can I return an opened tub?",
    answer:
      "Yes—all Fuel products are backed by our 30-day taste guarantee. If you don't enjoy the flavor or mixability, write to atleticstore1988@gmail.com within 30 days for a refund or flavor swap.",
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
      "Email atleticstore1988@gmail.com within two hours of placing your order and we'll update or cancel it before dispatch.",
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
