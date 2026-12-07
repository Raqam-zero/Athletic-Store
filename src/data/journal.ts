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
    heroImage: "/images/journal/protein-hero.webp",
    heroWidth: 1920,
    heroHeight: 819,
    coverImage: "/images/journal/protein-cover.webp",
    coverWidth: 1000,
    coverHeight: 1250,
    inlineImage: "/images/journal/protein-inline.webp",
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
    heroImage: "/images/journal/sessions-hero.webp",
    heroWidth: 1942,
    heroHeight: 809,
    coverImage: "/images/journal/sessions-cover.webp",
    coverWidth: 1000,
    coverHeight: 1250,
    inlineImage: "/images/journal/sessions-inline.webp",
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
    heroImage: "/images/journal/home-gym-hero.webp",
    heroWidth: 1942,
    heroHeight: 809,
    coverImage: "/images/journal/home-gym-cover.webp",
    coverWidth: 1000,
    coverHeight: 1250,
    inlineImage: "/images/journal/home-gym-inline.webp",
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
