import type { LocalizedMap } from "@/i18n/localized";
import type { ProductAccordion, ProductOptionGroup } from "./products";
import type { JournalArticle } from "./journal";

export interface ProductTranslationFields {
  name: string;
  subtitle: string;
  category_label: string;
  subcategory: string;
  description: string;
  highlights: [string, string, string];
  options?: ProductOptionGroup[];
  accordions?: ProductAccordion[];
}

export interface HeroSlideTranslationFields {
  headline: string;
  subtitle: string;
  cta_label: string;
  secondary_cta_label: string;
  alt?: string;
}

export interface CategoryCardTranslationFields {
  title: string;
  description: string;
  alt?: string;
}

export interface StandardCardTranslationFields {
  caption: string;
  open_title: string;
  open_description: string;
  open_tag: string;
  alt?: string;
}

export interface PhotoBlockTranslationFields {
  headline: string;
  cta_label: string;
  alt?: string;
}

export interface ReviewTranslationFields {
  role: string;
  quote: string;
  product_name: string;
  portrait_alt?: string;
}

export interface JournalTranslationFields {
  title: string;
  category: string;
  read_time: string;
  excerpt: string;
  pull_quote: string;
  short_version: string;
  date?: string;
  inline_caption?: string;
  in_short?: string[];
  intro?: string;
  sections?: JournalArticle["sections"];
}

export interface FaqTranslationFields {
  question: string;
  answer: string;
}

export const HERO_SLIDE_TRANSLATIONS: Record<
  string,
  LocalizedMap<HeroSlideTranslationFields>
> = {
  "slide-1": {
    en: {
      headline: "Built for the whole session",
      subtitle:
        "Protein, training apparel and cast iron with plain labels and tested batches — everyday gear for people who train.",
      cta_label: "Shop all",
      secondary_cta_label: "Shop new arrivals",
    },
    ar: {
      headline: "مصمّم لجلسة التدريب الكاملة",
      subtitle:
        "بروتين، ملابس تدريب وأوزان حديد بملصقات واضحة ودفعات مفحوصة — معدات يومية لكل من يتدرّب.",
      cta_label: "تسوق الكل",
      secondary_cta_label: "وصل حديثاً",
    },
    fr: {
      headline: "Conçu pour toute la séance",
      subtitle:
        "Protéines, vêtements d'entraînement et fonte aux étiquettes claires et lots testés — l'essentiel au quotidien.",
      cta_label: "Tout voir",
      secondary_cta_label: "Nouveautés",
    },
    de: {
      headline: "Für die gesamte Einheit gebaut",
      subtitle:
        "Protein, Trainingsbekleidung und Gusseisen mit klaren Etiketten und geprüften Chargen — Alltagsequipment für Sportler.",
      cta_label: "Alles shoppen",
      secondary_cta_label: "Neuheiten",
    },
  },
  "slide-2": {
    en: {
      headline: "The training drop",
      subtitle:
        "Heavyweight cotton hoodies, breathable tees and movement-ready shorts built to hold up through every session.",
      cta_label: "Shop apparel",
      secondary_cta_label: "Shop best sellers",
    },
    ar: {
      headline: "إصدار ملابس التدريب",
      subtitle:
        "هوديز قطنية ثقيلة، تيشيرتات مسامية وشورتات مرنة مصممة لتتحمّل كل جلسة تدريب.",
      cta_label: "تسوق الملابس",
      secondary_cta_label: "الأكثر مبيعاً",
    },
    fr: {
      headline: "Le drop entraînement",
      subtitle:
        "Sweats en coton épais, t-shirts respirants et shorts taillés pour le mouvement, faits pour durer.",
      cta_label: "Voir les vêtements",
      secondary_cta_label: "Meilleures ventes",
    },
    de: {
      headline: "Der Training-Drop",
      subtitle:
        "Schwere Baumwoll-Hoodies, atmungsaktive Shirts und bewegliche Shorts — gemacht für jede Einheit.",
      cta_label: "Bekleidung shoppen",
      secondary_cta_label: "Bestseller",
    },
  },
  "slide-3": {
    en: {
      headline: "Clean fuel, plain labels",
      subtitle:
        "Grass-fed whey isolate, zero-sugar electrolytes and ready-to-drink shakes with every batch tested.",
      cta_label: "Shop fuel",
      secondary_cta_label: "Shop all",
    },
    ar: {
      headline: "تغذية نظيفة بملصقات صريحة",
      subtitle:
        "واي أيزوليت نقي، إلكترولايت بدون سكر ومشروبات بروتين جاهزة، كل دفعة مفحوصة مخبرياً.",
      cta_label: "تسوق المكملات",
      secondary_cta_label: "تسوق الكل",
    },
    fr: {
      headline: "Nutrition pure, étiquettes simples",
      subtitle:
        "Isolat de whey nourri à l'herbe, électrolytes sans sucre et shakes prêts à boire, chaque lot testé.",
      cta_label: "Voir la nutrition",
      secondary_cta_label: "Tout voir",
    },
    de: {
      headline: "Klare Energie, klare Etiketten",
      subtitle:
        "Weide-Whey-Isolat, zuckerfreie Elektrolyte und fertige Shakes — jede Charge unabhängig getestet.",
      cta_label: "Fuel shoppen",
      secondary_cta_label: "Alles shoppen",
    },
  },
  "slide-4": {
    en: {
      headline: "Home-gym iron that lasts",
      subtitle:
        "Single-piece cast kettlebells, knurled hex dumbbells and everyday recovery gear engineered for years of work.",
      cta_label: "Shop lift",
      secondary_cta_label: "Shop new arrivals",
    },
    ar: {
      headline: "أوزان جيم منزلي تدوم لسنوات",
      subtitle:
        "كيتل بيل مصبوب قطعة واحدة، دمبلز سداسية بمقبض ثابت وأدوات استشفاء مصممة لسنوات من العمل.",
      cta_label: "تسوق الأوزان",
      secondary_cta_label: "وصل حديثاً",
    },
    fr: {
      headline: "De la fonte faite pour durer",
      subtitle:
        "Kettlebells coulés d'une pièce, haltères hexagonaux moletés et accessoires de récupération conçus pour des années.",
      cta_label: "Voir l'équipement",
      secondary_cta_label: "Nouveautés",
    },
    de: {
      headline: "Home-Gym-Eisen fürs Leben",
      subtitle:
        "Einteilige Gusseisen-Kettlebells, gerändelte Hex-Hanteln und Recovery-Tools für jahrelanges Training.",
      cta_label: "Lift shoppen",
      secondary_cta_label: "Neuheiten",
    },
  },
};

export const CATEGORY_CARD_TRANSLATIONS: Record<
  string,
  LocalizedMap<CategoryCardTranslationFields>
> = {
  fuel: {
    en: {
      title: "FUEL",
      description: "Protein, hydration and energy with labels you can read.",
    },
    ar: {
      title: "المكملات",
      description: "بروتين وترطيب وطاقة بملصقات واضحة يمكنك قراءتها.",
    },
    fr: {
      title: "NUTRITION",
      description: "Protéines, hydratation et énergie aux étiquettes lisibles.",
    },
    de: {
      title: "FUEL",
      description: "Protein, Hydration und Energie mit lesbaren Etiketten.",
    },
  },
  train: {
    en: {
      title: "TRAIN",
      description: "Tees, shorts, shakers and bags for daily sessions.",
    },
    ar: {
      title: "الملابس",
      description: "تيشيرتات وشورتات وزجاجات وحقائب لجلسات التدريب اليومية.",
    },
    fr: {
      title: "ENTRAÎNEMENT",
      description: "T-shirts, shorts, gourdes et sacs pour chaque séance.",
    },
    de: {
      title: "TRAIN",
      description: "Shirts, Shorts, Flaschen und Taschen für tägliche Einheiten.",
    },
  },
  lift: {
    en: {
      title: "LIFT",
      description: "Iron, mats and recovery tools for the home gym.",
    },
    ar: {
      title: "الأوزان",
      description: "أوزان حديد وحبال مقاومة وأدوات استشفاء للجيم المنزلي.",
    },
    fr: {
      title: "FORCE",
      description: "Fonte, tapis et outils de récupération pour la maison.",
    },
    de: {
      title: "LIFT",
      description: "Eisen, Matten und Recovery-Tools fürs Home-Gym.",
    },
  },
  tracksuits: {
    en: {
      title: "TRACKSUITS",
      description:
        "Hooded 3-stripe windbreaker tracksuits built for outdoor training and street wear.",
    },
    ar: {
      title: "ترنجات رياضية",
      description:
        "ترنجات وتربروف بكابتشو و3 خطوط رياضية خفيفة ومقاومة للهواء للتمرين والخروج.",
    },
    fr: {
      title: "SURVÊTEMENTS",
      description:
        "Survêtements coupe-vent à capuche et 3 bandes conçus pour l'entraînement et la ville.",
    },
    de: {
      title: "TRAININGSANZÜGE",
      description:
        "Windbreaker-Trainingsanzüge mit Kapuze und 3 Streifen für Outdoor-Training und Alltag.",
    },
  },
  jackets: {
    en: {
      title: "JACKETS",
      description:
        "Insulated winter puffer jackets built for cold commutes and outdoor sessions.",
    },
    ar: {
      title: "جاكيتات شتوي",
      description:
        "جاكيتات بافر شتوية مبطّنة ومقاومة للبرد والهواء للتمارين والخروج اليومي.",
    },
    fr: {
      title: "VESTES D'HIVER",
      description:
        "Doudounes d'hiver isolantes conçues pour affronter le froid au quotidien.",
    },
    de: {
      title: "WINTERJACKEN",
      description:
        "Isolierte Winter-Pufferjacken für kalte Tage, Arbeitsweg und Outdoor-Training.",
    },
  },
  jerseys: {
    en: {
      title: "JERSEYS",
      description:
        "Matchday football kits engineered with sweat-wicking AEROREADY fabric.",
    },
    ar: {
      title: "تيشيرتات كورة",
      description:
        "تيشيرتات كرة قدم رسمية بخامات مسامية طاردة للعرق للمباريات والتشجيع اليومي.",
    },
    fr: {
      title: "MAILLOTS",
      description:
        "Maillots de football respirants dotés de la technologie AEROREADY.",
    },
    de: {
      title: "TRIKOTS",
      description:
        "Atmungsaktive Fußballtrikots mit schweißableitender AEROREADY-Technologie.",
    },
  },
  bags: {
    en: {
      title: "SCHOOL BAGS",
      description:
        "3-piece 3D hardshell kids school sets with matching lunch bag and pencil case.",
    },
    ar: {
      title: "شنط مدارس",
      description:
        "أطقم شنط مدرسية 3 قطع بتصميم 3D متين تشمل شنطة الظهر ولانش باج ومقلمة متناسقة.",
    },
    fr: {
      title: "SACS D’ÉCOLE",
      description:
        "Ensembles scolaires 3 pièces rigides 3D avec sac à dos, sac goûter et trousse assortis.",
    },
    de: {
      title: "SCHULRUCKSÄCKE",
      description:
        "3-teilige 3D-Hartschalen-Schulsets mit Rucksack, Lunchbag und passendem Mäppchen.",
    },
  },
  fleece: {
    en: {
      title: "FLEECE SETS",
      description:
        "Heavyweight 380gsm brushed cotton hoodie and jogger sets for winter warmth.",
    },
    ar: {
      title: "ترنجات شتوي",
      description:
        "ترنجات قطن ميلتون ثقيلة 380 جرام مبطّنة من الداخل بتصميم هودي وبنطلون جوجر.",
    },
    fr: {
      title: "ENSEMBLES MOLLETON",
      description:
        "Ensembles sweat à capuche et jogging en molleton épais 380 g/m² pour l’hiver.",
    },
    de: {
      title: "FLEECE-SETS",
      description:
        "Schwere 380-gsm-Fleece-Sets aus Hoodie und Jogger für maximale Winterwärme.",
    },
  },
  pants: {
    en: {
      title: "CARGO PANTS",
      description:
        "Lightweight woven parachute cargo track pants with bungee cuffs for men and women.",
    },
    ar: {
      title: "بناطيل ترنج",
      description:
        "بناطيل باراشوت كارجو خفيفة مقاومة للماء بأربطة سفلية قابلة للتعديل للرجال والنساء.",
    },
    fr: {
      title: "PANTALONS CARGO",
      description:
        "Pantalons parachute cargo légers à chevilles réglables pour homme et femme.",
    },
    de: {
      title: "CARGO-HOSEN",
      description:
        "Leichte gewebte Parachute-Cargo-Hosen mit verstellbaren Bündchen für Damen und Herren.",
    },
  },
  sneakers: {
    en: {
      title: "SNEAKERS",
      description:
        "Air Max Plus III performance sneakers with visible Tuned Air cushioning.",
    },
    ar: {
      title: "كوتشيات",
      description:
        "كوتشيات Air Max Plus III الرياضية بتوسيد هوائي Tuned Air وتصميم عصري مريح.",
    },
    fr: {
      title: "BASKETS",
      description:
        "Baskets Air Max Plus III dotées d’un amorti Tuned Air visible et d’une cage TPU.",
    },
    de: {
      title: "SNEAKER",
      description:
        "Air Max Plus III Performance-Sneaker mit sichtbarer Tuned-Air-Dämpfung.",
    },
  },
  skates: {
    en: {
      title: "SKATES",
      description:
        "Cougar hard-boot inline skates with CNC alloy frames and high-rebound PU wheels.",
    },
    ar: {
      title: "اسكيت",
      description:
        "أحذية اسكيت Cougar احترافية بهيكل صلب وشاسيه ألمنيوم CNC وعجلات PU عالية الثبات.",
    },
    fr: {
      title: "ROLLERS",
      description:
        "Rollers Cougar à coque rigide, platine aluminium CNC et roues PU haut rebond.",
    },
    de: {
      title: "INLINESKATES",
      description:
        "Cougar Hartschalen-Inlineskates mit CNC-Aluminiumschiene und PU-Rollen.",
    },
  },
  bikes: {
    en: {
      title: "BIKES",
      description:
        '26" 21-speed mountain bikes with front suspension and dual mechanical disc brakes.',
    },
    ar: {
      title: "دراجات",
      description:
        'دراجات جبلية مقاس 26 بوصة بـ 21 سرعة ومساعد أمامي وفرامل ديسك أمامية وخلفية.',
    },
    fr: {
      title: "VÉLOS",
      description:
        'VTT 26" à 21 vitesses avec suspension avant et freins à disque mécaniques.',
    },
    de: {
      title: "FAHRRÄDER",
      description:
        '26"-Mountainbikes mit 21 Gängen, Federgabel und mechanischen Scheibenbremsen.',
    },
  },
};

export const STANDARD_CARD_TRANSLATIONS: Record<
  string,
  LocalizedMap<StandardCardTranslationFields>
> = {
  "01": {
    en: {
      caption: "days of wear-testing before new drops arrive",
      open_title: "Built for real movement",
      open_description:
        "Every tracksuit, jacket and sneaker line is vetted for comfort, breathability and everyday durability.",
      open_tag: "Quality vetted",
    },
    ar: {
      caption: "يوماً من فحص الجودة والراحة قبل كل إصدار جديد",
      open_title: "مصممة للحركة اليومية",
      open_description:
        "نختار كل ترنج وجاكيت وكوتشي بعناية لضمان الراحة والتهوية والمتانة في التمرين والخروج اليومي.",
      open_tag: "جودة مفحوصة",
    },
    fr: {
      caption: "jours de test qualité avant chaque nouvelle collection",
      open_title: "Conçu pour le mouvement",
      open_description:
        "Chaque survêtement, veste et basket est vérifié pour son confort, sa respirabilité et sa durabilité.",
      open_tag: "Qualité vérifiée",
    },
    de: {
      caption: "Tage Qualitätstest vor jedem neuen Drop",
      open_title: "Gemacht für Bewegung",
      open_description:
        "Jeder Trainingsanzug, jede Jacke und jeder Sneaker wird auf Komfort, Atmungsaktivität und Haltbarkeit geprüft.",
      open_tag: "Geprüfte Qualität",
    },
  },
  "02": {
    en: {
      caption: "curated sportswear and outdoor gear ranges",
      open_title: "One store for every sport",
      open_description:
        "From windbreaker tracksuits and winter fleece to Air Max sneakers, Cougar skates and mountain bikes.",
      open_tag: "43+ products",
    },
    ar: {
      caption: "تصنيفات رياضية مختارة في متجر واحد",
      open_title: "متجر واحد لكل رياضة",
      open_description:
        "من الترنجات الشتوية والجاكيتات إلى كوتشيات Air Max واسكيت Cougar والدراجات الجبلية.",
      open_tag: "+43 منتجاً",
    },
    fr: {
      caption: "gammes de sportswear et d’équipements sélectionnées",
      open_title: "Une boutique pour chaque sport",
      open_description:
        "Des survêtements et ensembles molleton aux baskets Air Max, rollers Cougar et VTT.",
      open_tag: "43+ produits",
    },
    de: {
      caption: "kuratierte Sportswear- und Outdoor-Linien",
      open_title: "Ein Store für jeden Sport",
      open_description:
        "Von Trainingsanzügen und Winter-Fleece bis zu Air Max Sneakern, Cougar Skates und Mountainbikes.",
      open_tag: "43+ Produkte",
    },
  },
  "03": {
    en: {
      caption: "gsm heavyweight cotton in our winter fleece",
      open_title: "Heavyweight fabrics",
      open_description:
        "Thick brushed cotton fleece and water-resistant woven shells with reinforced seams built for years.",
      open_tag: "Reinforced seams",
    },
    ar: {
      caption: "جرام/م² قطن ميلتون ثقيل في الترنجات الشتوية",
      open_title: "خامات ثقيلة ومتينة",
      open_description:
        "قطن ميلتون مبطّن وخامات مقاومة للهواء والماء مع خياطة معزّزة تدوم لسنوات.",
      open_tag: "خياطة معزّزة",
    },
    fr: {
      caption: "g/m² de molleton épais sur nos ensembles d’hiver",
      open_title: "Tissus haute densité",
      open_description:
        "Molleton brossé épais et matières déperlantes avec coutures renforcées conçues pour durer.",
      open_tag: "Coutures renforcées",
    },
    de: {
      caption: "g/m² schweres Fleece in unseren Winter-Sets",
      open_title: "Schwere Stoffe",
      open_description:
        "Dickes gebürstetes Baumwollfleece und wetterfeste Gewebe mit verstärkten Nähten für viele Saisons.",
      open_tag: "Verstärkte Nähte",
    },
  },
  "04": {
    en: {
      caption: "governorates covered with fast delivery across Egypt",
      open_title: "In-store & nationwide",
      open_description:
        "Visit our two branches in Kafr El-Sheikh or order online with Vodafone Cash, InstaPay or card.",
      open_tag: "Egypt-wide shipping",
    },
    ar: {
      caption: "محافظة يغطيها التوصيل السريع في جميع أنحاء مصر",
      open_title: "في الفروع وأونلاين",
      open_description:
        "زُر فرعينا في كفر الشيخ أو اطلب أونلاين مع دفع مرن عبر فودافون كاش أو إنستا باي أو الكارت البنكي.",
      open_tag: "توصيل لكل المحافظات",
    },
    fr: {
      caption: "gouvernorats desservis partout en Égypte",
      open_title: "En boutique et en ligne",
      open_description:
        "Visitez nos deux boutiques à Kafr El-Sheikh ou commandez en ligne via Vodafone Cash, InstaPay ou carte.",
      open_tag: "Livraison nationale",
    },
    de: {
      caption: "Gouvernements mit schneller Lieferung in ganz Ägypten",
      open_title: "Vor Ort & landesweit",
      open_description:
        "Besuche unsere zwei Filialen in Kafr El-Sheikh oder bestelle online mit Vodafone Cash, InstaPay oder Karte.",
      open_tag: "Ägyptenweiter Versand",
    },
  },
};

export const PHOTO_BLOCK_TRANSLATIONS: Record<
  string,
  LocalizedMap<PhotoBlockTranslationFields>
> = {
  "frame-1": {
    en: { headline: "MADE FOR THE WORK", cta_label: "SHOP ALL" },
    ar: { headline: "صُمّم للعمل الجاد", cta_label: "تسوق الكل" },
    fr: { headline: "FAIT POUR L'EFFORT", cta_label: "TOUT VOIR" },
    de: { headline: "GEMACHT FÜR DIE ARBEIT", cta_label: "ALLES SHOPPEN" },
  },
  "frame-2": {
    en: { headline: "MADE FOR THE WORK", cta_label: "SHOP ALL" },
    ar: { headline: "صُمّم للعمل الجاد", cta_label: "تسوق الكل" },
    fr: { headline: "FAIT POUR L'EFFORT", cta_label: "TOUT VOIR" },
    de: { headline: "GEMACHT FÜR DIE ARBEIT", cta_label: "ALLES SHOPPEN" },
  },
  "frame-3": {
    en: { headline: "MADE FOR THE WORK", cta_label: "SHOP ALL" },
    ar: { headline: "صُمّم للعمل الجاد", cta_label: "تسوق الكل" },
    fr: { headline: "FAIT POUR L'EFFORT", cta_label: "TOUT VOIR" },
    de: { headline: "GEMACHT FÜR DIE ARBEIT", cta_label: "ALLES SHOPPEN" },
  },
};

export const PRODUCT_TRANSLATIONS: Record<
  string,
  LocalizedMap<ProductTranslationFields>
> = {
  "whey-isolate": {
    en: {
      name: "Whey Isolate",
      subtitle: "25 g protein a scoop",
      category_label: "Fuel",
      subcategory: "Protein",
      description:
        "Cold-filtered grass-fed whey protein isolate delivering 25 g of complete protein per scoop with zero gums, artificial dyes or filler blends.",
      highlights: [
        "25 g grass-fed whey isolate",
        "1 g sugar, 110 kcal per scoop",
        "Third-party tested every batch",
      ],
    },
    ar: {
      name: "واي أيزوليت",
      subtitle: "25 جم بروتين لكل سكوب",
      category_label: "المكملات",
      subcategory: "بروتين",
      description:
        "بروتين واي أيزوليت نقي مُرشّح على البارد يمنحك 25 جرام بروتين كامل لكل سكوب بدون أصماغ أو ألوان صناعية أو حشوات.",
      highlights: [
        "25 جم واي أيزوليت نقي",
        "1 جم سكر و110 سعرة لكل سكوب",
        "مفحوص مخبرياً لكل دفعة",
      ],
    },
    fr: {
      name: "Isolat de Whey",
      subtitle: "25 g de protéines par dose",
      category_label: "Nutrition",
      subcategory: "Protéines",
      description:
        "Isolat de whey filtré à froid issu de lait de pâturage : 25 g de protéines complètes par dose, sans gommes ni colorants.",
      highlights: [
        "25 g d'isolat de whey",
        "1 g de sucre, 110 kcal par dose",
        "Chaque lot testé en laboratoire",
      ],
    },
    de: {
      name: "Whey Isolat",
      subtitle: "25 g Protein pro Portion",
      category_label: "Fuel",
      subcategory: "Protein",
      description:
        "Kaltfiltriertes Weide-Whey-Isolat mit 25 g vollwertigem Protein pro Portion — ohne Verdickungsmittel, Farbstoffe oder Füllstoffe.",
      highlights: [
        "25 g Weide-Whey-Isolat",
        "1 g Zucker, 110 kcal pro Portion",
        "Jede Charge unabhängig geprüft",
      ],
    },
  },
  "electrolyte-mix": {
    en: {
      name: "Electrolyte Mix",
      subtitle: "Zero sugar, 30 servings",
      category_label: "Fuel",
      subcategory: "Hydration",
      description:
        "Daily hydration formulated for heavy sweat sessions: balanced sodium, potassium and magnesium with crisp real-fruit citrus flavor and zero sugar.",
      highlights: [
        "1,000 mg sodium · 200 mg potassium",
        "Zero sugar, zero artificial sweeteners",
        "30 single-serve sachets",
      ],
    },
    ar: {
      name: "مزيج الإلكترولايت",
      subtitle: "بدون سكر، 30 حصة",
      category_label: "المكملات",
      subcategory: "ترطيب",
      description:
        "ترطيب يومي مصمم لجلسات التعرق الشديد: توازن دقيق للصوديوم والبوتاسيوم والمغنيسيوم بنكهة حمضيات طبيعية وبدون سكر.",
      highlights: [
        "1000 ملجم صوديوم · 200 ملجم بوتاسيوم",
        "بدون سكر أو محليات صناعية",
        "30 كيساً فردياً جاهزاً",
      ],
    },
    fr: {
      name: "Mix Électrolytes",
      subtitle: "Zéro sucre, 30 doses",
      category_label: "Nutrition",
      subcategory: "Hydratation",
      description:
        "Hydratation quotidienne conçue pour l'effort : sodium, potassium et magnésium équilibrés aux arômes naturels d'agrumes, sans sucre.",
      highlights: [
        "1 000 mg sodium · 200 mg potassium",
        "Zéro sucre, sans édulcorants artificiels",
        "30 sachets individuels",
      ],
    },
    de: {
      name: "Elektrolyt-Mix",
      subtitle: "Ohne Zucker, 30 Portionen",
      category_label: "Fuel",
      subcategory: "Hydration",
      description:
        "Tägliche Hydration für schweißtreibende Einheiten: ausgewogenes Natrium, Kalium und Magnesium mit frischem Zitrusgeschmack, komplett zuckerfrei.",
      highlights: [
        "1.000 mg Natrium · 200 mg Kalium",
        "Ohne Zucker und künstliche Süßstoffe",
        "30 praktische Einzelsticks",
      ],
    },
  },
  "protein-bar-box": {
    en: {
      name: "Protein Bar Box",
      subtitle: "20 g protein, 12 bars",
      category_label: "Fuel",
      subcategory: "Snacks",
      description:
        "Soft-baked whole-food protein bars made with whey isolate, roasted nuts and dark cocoa — 20 g protein without the chalky wax coating.",
      highlights: [
        "20 g complete protein per bar",
        "12 bars per box",
        "No palm oil or sugar alcohols",
      ],
    },
    ar: {
      name: "صندوق ألواح البروتين",
      subtitle: "20 جم بروتين، 12 لوحاً",
      category_label: "المكملات",
      subcategory: "وجبات خفيفة",
      description:
        "ألواح بروتين مخبوزة طرية من واي أيزوليت والمكسرات المحمصة والكاكاو الداكن — 20 جم بروتين بطعم طبيعي غني.",
      highlights: [
        "20 جم بروتين كامل في كل لوح",
        "12 لوحاً في الصندوق",
        "بدون زيت نخيل أو كحوليات سكرية",
      ],
    },
    fr: {
      name: "Boîte Barres Protéinées",
      subtitle: "20 g de protéines, 12 barres",
      category_label: "Nutrition",
      subcategory: "Snacks",
      description:
        "Barres protéinées moelleuses à l'isolat de whey, noix grillées et cacao noir — 20 g de protéines sans goût pâteux.",
      highlights: [
        "20 g de protéines par barre",
        "12 barres par boîte",
        "Sans huile de palme ni polyols",
      ],
    },
    de: {
      name: "Protein-Riegel-Box",
      subtitle: "20 g Protein, 12 Riegel",
      category_label: "Fuel",
      subcategory: "Snacks",
      description:
        "Weich gebackene Proteinriegel aus Whey-Isolat, gerösteten Nüssen und dunklem Kakao — 20 g Protein ohne wachsige Glasur.",
      highlights: [
        "20 g Protein pro Riegel",
        "12 Riegel pro Box",
        "Ohne Palmöl oder Zuckeralkohole",
      ],
    },
  },
  "energy-drink-12-pack": {
    en: {
      name: "Energy Drink 12-pack",
      subtitle: "2 flavors",
      category_label: "Fuel",
      subcategory: "Energy",
      description:
        "Crisp sparkling pre-session drink powered by 150 mg natural green-tea caffeine, L-theanine and B-vitamins for steady focus with zero crash.",
      highlights: [
        "150 mg natural caffeine + L-theanine",
        "Zero sugar, 5 kcal per can",
        "12 × 330 ml cans",
      ],
    },
    ar: {
      name: "عبوة مشروب الطاقة (12 علبة)",
      subtitle: "نكهتان",
      category_label: "المكملات",
      subcategory: "طاقة",
      description:
        "مشروب فوار منعش قبل التمرين بـ 150 ملجم كافيين طبيعي من الشاي الأخضر مع L-theanine لتركيز ثابت بدون هبوط.",
      highlights: [
        "150 ملجم كافيين طبيعي + L-theanine",
        "بدون سكر، 5 سعرات فقط للعلبة",
        "12 علبة × 330 مل",
      ],
    },
    fr: {
      name: "Boisson Énergisante (12)",
      subtitle: "2 saveurs",
      category_label: "Nutrition",
      subcategory: "Énergie",
      description:
        "Boisson pétillante pré-séance à base de 150 mg de caféine naturelle de thé vert et L-théanine pour une concentration stable.",
      highlights: [
        "150 mg caféine naturelle + L-théanine",
        "Zéro sucre, 5 kcal par canette",
        "12 canettes de 330 ml",
      ],
    },
    de: {
      name: "Energy Drink 12er-Pack",
      subtitle: "2 Sorten",
      category_label: "Fuel",
      subcategory: "Energie",
      description:
        "Spritziger Pre-Session-Drink mit 150 mg natürlichem Grüntee-Koffein und L-Theanin für ruhigen Fokus ohne Crash.",
      highlights: [
        "150 mg natürliches Koffein + L-Theanin",
        "Ohne Zucker, 5 kcal pro Dose",
        "12 × 330 ml Dosen",
      ],
    },
  },
  "protein-shake-12-pack": {
    en: {
      name: "Protein Shake 12-pack",
      subtitle: "3 flavors",
      category_label: "Fuel",
      subcategory: "Protein",
      description:
        "Ready-to-drink cold-filtered milk protein shakes with 26 g protein and 160 kcal — grab from the fridge straight after your session.",
      highlights: [
        "26 g protein per bottle",
        "Shelf-stable, best served chilled",
        "12 × 330 ml bottles",
      ],
    },
    ar: {
      name: "عبوة شيك البروتين (12 زجاجة)",
      subtitle: "3 نكهات",
      category_label: "المكملات",
      subcategory: "بروتين",
      description:
        "مشروب بروتين جاهز للشرب بـ 26 جم بروتين و160 سعرة حرارية — مثالي مباشرة بعد نهاية التمرين.",
      highlights: [
        "26 جم بروتين لكل زجاجة",
        "جاهز للشرب ويُفضّل بارداً",
        "12 زجاجة × 330 مل",
      ],
    },
    fr: {
      name: "Shake Protéiné (12)",
      subtitle: "3 saveurs",
      category_label: "Nutrition",
      subcategory: "Protéines",
      description:
        "Shakes protéinés prêts à boire avec 26 g de protéines et 160 kcal — prêts dès la sortie de la séance.",
      highlights: [
        "26 g de protéines par bouteille",
        "Conservation ambiante, délicieux frais",
        "12 bouteilles de 330 ml",
      ],
    },
    de: {
      name: "Protein-Shake 12er-Pack",
      subtitle: "3 Sorten",
      category_label: "Fuel",
      subcategory: "Protein",
      description:
        "Trinkfertige Protein-Shakes mit 26 g Protein und 160 kcal — direkt gekühlt nach dem Training griffbereit.",
      highlights: [
        "26 g Protein pro Flasche",
        "Ungekühlt haltbar, gekühlt am besten",
        "12 × 330 ml Flaschen",
      ],
    },
  },
  "training-tee": {
    en: {
      name: "Training Tee",
      subtitle: "4 colors",
      category_label: "Train",
      subcategory: "Apparel",
      description:
        "240 gsm combed cotton-stretch athletic tee with gusseted underarms and double-stitched seams built to keep its structure wash after wash.",
      highlights: [
        "240 gsm combed cotton blend",
        "Athletic cut, true to size",
        "Pre-shrunk & double-stitched",
      ],
    },
    ar: {
      name: "تيشيرت التدريب",
      subtitle: "4 ألوان",
      category_label: "الملابس",
      subcategory: "ملابس",
      description:
        "تيشيرت رياضي من قطن ممشط 240 جرام مع مرونة عالية وخياطة مزدوجة تحافظ على شكله بعد عشرات الغسلات.",
      highlights: [
        "قطن ممشط 240 جرام/م²",
        "قصة رياضية بمقاس مضبوط",
        "مقاوم للانكماش وخياطة مزدوجة",
      ],
    },
    fr: {
      name: "T-shirt d'Entraînement",
      subtitle: "4 coloris",
      category_label: "Entraînement",
      subcategory: "Vêtements",
      description:
        "T-shirt athlétique en coton peigné stretch 240 g/m² à coutures doublées, conçu pour garder sa tenue lavage après lavage.",
      highlights: [
        "Coton peigné 240 g/m²",
        "Coupe athlétique, taille normale",
        "Prérétréci et double couture",
      ],
    },
    de: {
      name: "Training-Shirt",
      subtitle: "4 Farben",
      category_label: "Train",
      subcategory: "Bekleidung",
      description:
        "240 g/m² gekämmter Baumwoll-Stretch mit doppelt vernähten Nähten — behält Schnitt und Form nach jeder Wäsche.",
      highlights: [
        "240 g/m² gekämmte Baumwolle",
        "Athletischer Schnitt, fällt normal aus",
        "Vorgeschrumpft & doppelt vernäht",
      ],
    },
  },
  "heavyweight-hoodie": {
    en: {
      name: "Heavyweight Hoodie",
      subtitle: "2 colors",
      category_label: "Train",
      subcategory: "Apparel",
      description:
        "450 gsm brushed loopback fleece hoodie with a clean double-layer hood, dropped shoulders and dense ribbed cuffs for cold warmups and rest days.",
      highlights: [
        "450 gsm heavyweight cotton fleece",
        "Structured boxy drape",
        "Double-layer hood, zero drawstrings",
      ],
    },
    ar: {
      name: "هودي قطن ثقيل",
      subtitle: "لونان",
      category_label: "الملابس",
      subcategory: "ملابس",
      description:
        "هودي من صوف القطن الثقيل 450 جرام بقبعة مزدوجة الطبقات وأساور متينة للإحماء في الأيام الباردة وبعد التمرين.",
      highlights: [
        "قطن ثقيل 450 جرام/م²",
        "قصة مريحة ومتماسكة",
        "قبعة مزدوجة بدون أربطة زائدة",
      ],
    },
    fr: {
      name: "Sweat à Capuche Épais",
      subtitle: "2 coloris",
      category_label: "Entraînement",
      subcategory: "Vêtements",
      description:
        "Molleton épais 450 g/m² à capuche doublée, épaules tombantes et poignets côtelés pour l'échauffement et la récupération.",
      highlights: [
        "Molleton de coton 450 g/m²",
        "Coupe boxy structurée",
        "Capuche doublée sans cordon",
      ],
    },
    de: {
      name: "Heavyweight Hoodie",
      subtitle: "2 Farben",
      category_label: "Train",
      subcategory: "Bekleidung",
      description:
        "450 g/m² schwerer Baumwoll-Fleece mit doppellagiger Kapuze und festen Bündchen für kühle Warm-ups und Ruhetage.",
      highlights: [
        "450 g/m² schwerer Baumwoll-Fleece",
        "Strukturierter Boxy-Schnitt",
        "Doppellagige Kapuze ohne Kordel",
      ],
    },
  },
  "training-shorts": {
    en: {
      name: "Training Shorts",
      subtitle: "3 colors",
      category_label: "Train",
      subcategory: "Apparel",
      description:
        "7-inch four-way stretch woven shorts with a lie-flat waistband, laser-perforated side vents and a secure zip pocket for keys and phone.",
      highlights: [
        "7-inch unlined athletic cut",
        "Four-way stretch quick-dry weave",
        "Hidden zip side pocket",
      ],
    },
    ar: {
      name: "شورت التدريب",
      subtitle: "3 ألوان",
      category_label: "الملابس",
      subcategory: "ملابس",
      description:
        "شورت تدريب مرن في أربعة اتجاهات بطول 7 إنش مع خصر مريح وتهوية جانبية وجيب بسحاب آمن للمفاتيح والهاتف.",
      highlights: [
        "طول 7 إنش بقصة رياضية",
        "قماش سريع الجفاف ومرن رباعياً",
        "جيب جانبي مخفي بسحاب",
      ],
    },
    fr: {
      name: "Short d'Entraînement",
      subtitle: "3 coloris",
      category_label: "Entraînement",
      subcategory: "Vêtements",
      description:
        "Short tissé stretch 4 directions (18 cm) avec taille plate, aérations latérales et poche zippée sécurisée.",
      highlights: [
        "Coupe athlétique 18 cm",
        "Tissu stretch séchage rapide",
        "Poche latérale zippée discrète",
      ],
    },
    de: {
      name: "Training-Shorts",
      subtitle: "3 Farben",
      category_label: "Train",
      subcategory: "Bekleidung",
      description:
        "7-Zoll 4-Wege-Stretch-Shorts mit flachem Bund, seitlicher Belüftung und versteckter Reißverschlusstasche.",
      highlights: [
        "7-Zoll athletischer Schnitt",
        "Schnelltrocknender 4-Wege-Stretch",
        "Versteckte Reißverschlusstasche",
      ],
    },
  },
  "sleeveless-tee": {
    en: {
      name: "Sleeveless Tee",
      subtitle: "2 colors",
      category_label: "Train",
      subcategory: "Apparel",
      description:
        "Structured sleeveless training top cut from the same 240 gsm cotton-stretch jersey for unrestricted overhead pressing and warm-weather runs.",
      highlights: [
        "240 gsm breathable cotton jersey",
        "Clean-bound armholes",
        "Zero-twist side seams",
      ],
    },
    ar: {
      name: "تيشيرت بدون أكمام",
      subtitle: "لونان",
      category_label: "الملابس",
      subcategory: "ملابس",
      description:
        "تيشيرت تدريب بدون أكمام من نفس قطن 240 جرام المرن لحرية حركة كاملة في تمارين الضغط والطقس الحار.",
      highlights: [
        "قطن مسامي 240 جرام/م²",
        "فتحات أكتاف متقنة الحياكة",
        "درزات جانبية ثابتة لا تلتف",
      ],
    },
    fr: {
      name: "T-shirt Sans Manches",
      subtitle: "2 coloris",
      category_label: "Entraînement",
      subcategory: "Vêtements",
      description:
        "Haut sans manches structuré en jersey coton stretch 240 g/m² pour une liberté totale sur les mouvements au-dessus de la tête.",
      highlights: [
        "Jersey coton respirant 240 g/m²",
        "Emmanchures nettes et renforcées",
        "Coutures latérales anti-torsion",
      ],
    },
    de: {
      name: "Ärmelloses Shirt",
      subtitle: "2 Farben",
      category_label: "Train",
      subcategory: "Bekleidung",
      description:
        "Strukturiertes ärmelloses Trainingstop aus 240 g/m² Baumwoll-Stretch für volle Bewegungsfreiheit über Kopf.",
      highlights: [
        "240 g/m² atmungsaktiver Jersey",
        "Sauber eingefasste Armausschnitte",
        "Verdrehungsfreie Seitennähte",
      ],
    },
  },
  "training-cap": {
    en: {
      name: "Training Cap",
      subtitle: "3 colors",
      category_label: "Train",
      subcategory: "Gear",
      description:
        "Six-panel unstructured performance cap in lightweight water-repellent ripstop with a moisture-wicking sweatband and matte metal clasp.",
      highlights: [
        "Featherweight ripstop nylon",
        "Quick-dry inner sweatband",
        "Adjustable low-profile strap",
      ],
    },
    ar: {
      name: "كاب التدريب",
      subtitle: "3 ألوان",
      category_label: "الملابس",
      subcategory: "معدات",
      description:
        "كاب رياضي خفيف الوزن من نسيج ريبستوب مقاوم للرطوبة مع شريط داخلي ماص للعرق ومشبك معدني مطفي.",
      highlights: [
        "نايلون ريبستوب فائق الخفة",
        "شريط داخلي سريع الجفاف للعرق",
        "حزام قابل للتعديل بانسيابية",
      ],
    },
    fr: {
      name: "Casquette d'Entraînement",
      subtitle: "3 coloris",
      category_label: "Entraînement",
      subcategory: "Équipement",
      description:
        "Casquette technique légère en ripstop déperlant avec bandeau anti-transpiration et boucle métal mate.",
      highlights: [
        "Nylon ripstop ultra-léger",
        "Bandeau intérieur séchage rapide",
        "Sangle réglable profil bas",
      ],
    },
    de: {
      name: "Training-Cap",
      subtitle: "3 Farben",
      category_label: "Train",
      subcategory: "Zubehör",
      description:
        "Leichte Performance-Cap aus wasserabweisendem Ripstop mit feuchtigkeitsableitendem Schweißband und matter Metallschließe.",
      highlights: [
        "Federleichtes Ripstop-Nylon",
        "Schnelltrocknendes Schweißband",
        "Verstellbarer flacher Riemen",
      ],
    },
  },
  "insulated-bottle": {
    en: {
      name: "Insulated Bottle",
      subtitle: "Gear",
      category_label: "Train",
      subcategory: "Gear",
      description:
        "750 ml double-wall vacuum-insulated 18/8 stainless steel bottle with a leak-proof chug cap and grippy matte powder coat.",
      highlights: [
        "24 h cold · 12 h hot insulation",
        "750 ml 18/8 stainless steel",
        "Dishwasher safe & leak-proof",
      ],
    },
    ar: {
      name: "زجاجة حرارية معزولة",
      subtitle: "معدات",
      category_label: "الملابس",
      subcategory: "معدات",
      description:
        "زجاجة ستانلس ستيل 18/8 سعة 750 مل معزولة بجدار مزدوج تحفظ البرودة 24 ساعة مع غطاء محكم ضد التسرب.",
      highlights: [
        "بارد 24 ساعة · ساخن 12 ساعة",
        "ستانلس ستيل 18/8 سعة 750 مل",
        "مانعة للتسرب وآمنة لغسالة الصحون",
      ],
    },
    fr: {
      name: "Gourde Isotherme",
      subtitle: "Équipement",
      category_label: "Entraînement",
      subcategory: "Équipement",
      description:
        "Gourde 750 ml en acier inoxydable 18/8 à double paroi sous vide, bouchon étanche et finition poudre antidérapante.",
      highlights: [
        "24 h froid · 12 h chaud",
        "Acier inoxydable 18/8 – 750 ml",
        "Étanche et passe au lave-vaisselle",
      ],
    },
    de: {
      name: "Isolierflasche",
      subtitle: "Zubehör",
      category_label: "Train",
      subcategory: "Zubehör",
      description:
        "750 ml doppelwandige Vakuumflasche aus 18/8 Edelstahl mit auslaufsicherem Deckel und griffiger Pulverbeschichtung.",
      highlights: [
        "24 Std. kalt · 12 Std. heiß",
        "750 ml 18/8 Edelstahl",
        "Auslaufsicher & spülmaschinenfest",
      ],
    },
  },
  "cast-kettlebell": {
    en: {
      name: "Cast Kettlebell",
      subtitle: "3 weights",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Single-piece gravity-cast iron kettlebell with a machined flat base and matte powder coat textured to hold chalk cleanly without tearing palms.",
      highlights: [
        "Single-piece cast iron (zero welds)",
        "Matte chalk-friendly powder coat",
        "10-year structural warranty",
      ],
    },
    ar: {
      name: "كيتل بيل حديد مصبوب",
      subtitle: "3 أوزان",
      category_label: "الأوزان",
      subcategory: "معدات",
      description:
        "كيتل بيل من الحديد المصبوب قطعة واحدة بقاعدة مسطحة متزنة وطلاء مطفي يتماسك مع الطباشير دون إيذاء اليدين.",
      highlights: [
        "حديد مصبوب قطعة واحدة بدون لحام",
        "طلاء مطفي مناسب للطباشير",
        "ضمان هيكلي لمدة 10 سنوات",
      ],
    },
    fr: {
      name: "Kettlebell en Fonte",
      subtitle: "3 poids",
      category_label: "Force",
      subcategory: "Équipement",
      description:
        "Kettlebell en fonte coulée d'un seul bloc, base usinée plate et revêtement poudre mat qui accroche la magnésie.",
      highlights: [
        "Fonte monobloc sans soudure",
        "Revêtement mat compatible magnésie",
        "Garantie structurelle 10 ans",
      ],
    },
    de: {
      name: "Gusseisen-Kettlebell",
      subtitle: "3 Gewichte",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Aus einem Stück gegossene Eisen-Kettlebell mit planem Boden und matter Pulverbeschichtung für perfekten Griff mit Kreide.",
      highlights: [
        "Einteiliges Gusseisen (ohne Schweißnaht)",
        "Matte kreidefreundliche Beschichtung",
        "10 Jahre Strukturgarantie",
      ],
    },
  },
  "hex-dumbbell-pair": {
    en: {
      name: "Hex Dumbbell Pair",
      subtitle: "3 weights",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Matched pair of anti-roll hex dumbbells wrapped in low-odor virgin rubber with medium-knurled chrome steel handles.",
      highlights: [
        "Sold as a matched pair",
        "Floor-safe virgin rubber heads",
        "Medium-knurled ergonomic steel grip",
      ],
    },
    ar: {
      name: "زوج دمبلز سداسي",
      subtitle: "3 أوزان",
      category_label: "الأوزان",
      subcategory: "معدات",
      description:
        "زوج دمبلز سداسي مانع للتدحرج مغلف بمطاط نقي آمن على الأرضيات مع مقبض فولاذي محبّب لثبات مثالي.",
      highlights: [
        "يُباع كزوج متطابق",
        "رؤوس مطاطية آمنة على الأرضيات",
        "مقبض فولاذي مريح مانع للانزلاق",
      ],
    },
    fr: {
      name: "Paire d'Haltères Hexagonaux",
      subtitle: "3 poids",
      category_label: "Force",
      subcategory: "Équipement",
      description:
        "Paire d'haltères hexagonaux anti-roulement en caoutchouc vierge sans odeur et poignées en acier chromé moleté.",
      highlights: [
        "Vendus par paire assortie",
        "Caoutchouc vierge protecteur de sol",
        "Poignée acier moletée ergonomique",
      ],
    },
    de: {
      name: "Hex-Hantel-Paar",
      subtitle: "3 Gewichte",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Abgestimmtes Paar rollfester Hex-Kurzhanteln mit geruchsarmem Vollgummi und ergonomisch gerändeltem Stahlgriff.",
      highlights: [
        "Als abgestimmtes Paar geliefert",
        "Bodenschonende Gummiummantelung",
        "Mittelstark gerändelter Stahlgriff",
      ],
    },
  },
  "foam-roller": {
    en: {
      name: "Foam Roller",
      subtitle: "Firm density",
      category_label: "Lift",
      subcategory: "Recovery",
      description:
        "High-density molded EPP foam roller engineered to stay firm after hundreds of post-session mobility routines without flattening.",
      highlights: [
        "Firm high-density EPP core",
        "45 cm full-back length",
        "Wipe-clean matte finish",
      ],
    },
    ar: {
      name: "أسطوانة الاستشفاء (فوم رولر)",
      subtitle: "كثافة ثابتة",
      category_label: "الأوزان",
      subcategory: "استشفاء",
      description:
        "أسطوانة فوم عالية الكثافة مصممة للحفاظ على صلابتها بعد مئات جلسات الإطالة وفك الشد العضلي.",
      highlights: [
        "قلب EPP عالي الكثافة والثبات",
        "طول 45 سم لتغطية الظهر بالكامل",
        "سطح مطفي سهل التنظيف",
      ],
    },
    fr: {
      name: "Rouleau de Massage",
      subtitle: "Densité ferme",
      category_label: "Force",
      subcategory: "Récupération",
      description:
        "Rouleau en mousse EPP haute densité conçu pour rester ferme après des centaines de séances de mobilité.",
      highlights: [
        "Noyau EPP ferme haute densité",
        "Longueur 45 cm pour tout le dos",
        "Surface mate facile à nettoyer",
      ],
    },
    de: {
      name: "Faszienrolle",
      subtitle: "Hohe Dichte",
      category_label: "Lift",
      subcategory: "Recovery",
      description:
        "Hochdichte EPP-Faszienrolle, die auch nach hunderten Mobility-Einheiten formstabil und fest bleibt.",
      highlights: [
        "Fester hochdichter EPP-Kern",
        "45 cm Länge für den gesamten Rücken",
        "Abwischbare matte Oberfläche",
      ],
    },
  },
  "resistance-bands": {
    en: {
      name: "Resistance Bands",
      subtitle: "4 options",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Layered natural-latex loop bands for pull-up assistance, banded squats and shoulder warmups without snapping or rolling.",
      highlights: [
        "Continuous-layer natural latex",
        "Color-coded resistance levels",
        "Includes cotton carry pouch",
      ],
    },
    ar: {
      name: "أحزمة المقاومة",
      subtitle: "4 خيارات",
      category_label: "الأوزان",
      subcategory: "معدات",
      description:
        "أحزمة مقاومة متعددة الطبقات من اللاتكس الطبيعي لتمارين العقلة والسكوات وإحماء الأكتاف بدون انقطاع أو التفاف.",
      highlights: [
        "لاتكس طبيعي متعدد الطبقات",
        "مستويات مقاومة واضحة",
        "تشمل حقيبة حمل قطنية",
      ],
    },
    fr: {
      name: "Bandes de Résistance",
      subtitle: "4 niveaux",
      category_label: "Force",
      subcategory: "Équipement",
      description:
        "Élastiques en latex naturel multicouche pour tractions assistées, squats et échauffement des épaules.",
      highlights: [
        "Latex naturel multicouche durable",
        "Niveaux de résistance calibrés",
        "Pochette de transport en coton incluse",
      ],
    },
    de: {
      name: "Widerstandsbänder",
      subtitle: "4 Stärken",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Mehrschichtige Naturlatex-Bänder für Klimmzug-Hilfe, Kniebeugen und Schulter-Warm-ups ohne Einrollen.",
      highlights: [
        "Mehrschichtiger Naturlatex",
        "Klare Widerstandsstufen",
        "Inklusive Baumwoll-Beutel",
      ],
    },
  },
  "training-gloves": {
    en: {
      name: "Training Gloves",
      subtitle: "3 colors",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Minimalist fingerless lifting gloves with perforated suede palms and a breathable mesh back that protects calluses without losing bar feel.",
      highlights: [
        "Perforated suede palm grip",
        "Quick-pull removal tabs",
        "Breathable stretch mesh back",
      ],
    },
    ar: {
      name: "قفازات التدريب",
      subtitle: "3 ألوان",
      category_label: "الأوزان",
      subcategory: "معدات",
      description:
        "قفازات رفع أوزان بسيطة براحة يد من الشامواه المثقّب وظهر شبكي مسامي لحماية اليدين مع إحساس كامل بالبار.",
      highlights: [
        "راحة يد شامواه مثقّب للثبات",
        "ألسنة سحب سريعة للخلع",
        "ظهر شبكي مرن ومسامي",
      ],
    },
    fr: {
      name: "Gants d'Entraînement",
      subtitle: "3 coloris",
      category_label: "Force",
      subcategory: "Équipement",
      description:
        "Gants de musculation minimalistes à paume en daim perforé et dos mesh respirant pour protéger les mains sans perdre le contact.",
      highlights: [
        "Paume en daim perforé antidérapant",
        "Languettes de retrait rapide",
        "Dos en mesh stretch respirant",
      ],
    },
    de: {
      name: "Trainingshandschuhe",
      subtitle: "3 Farben",
      category_label: "Lift",
      subcategory: "Equipment",
      description:
        "Minimalistische Trainingshandschuhe mit perforierter Wildleder-Innenhand und atmungsaktivem Mesh für direktes Hantelgefühl.",
      highlights: [
        "Perforierte Wildleder-Innenhand",
        "Ausziehhilfen an den Fingern",
        "Atmungsaktiver Stretch-Mesh-Rücken",
      ],
    },
  },
  "jet-black-hooded-tracksuit": {
    en: {
      name: "Jet Black 3-Stripe Hooded Tracksuit",
      subtitle: "Hooded woven shell · 2-piece set",
      category_label: "Tracksuits",
      subcategory: "Windbreaker Sets",
      description:
        "Lightweight water-repellent jet black hooded zip jacket with crisp white 3-stripe sleeves, paired with matching tapered track pants for outdoor warmups and daily street wear.",
      highlights: [
        "Wind-resistant woven shell",
        "Full-zip drawstring hood",
        "Tapered elastic cuffs",
      ],
    },
    ar: {
      name: "ترنج وتربروف بكابتشو — أسود",
      subtitle: "خامة وتربروف خفيفة · طقم قطعتين",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات وتربروف",
      description:
        "جاكيت وتربروف أسود بكابتشو وسوستة كاملة مع 3 خطوط بيضاء على الأكمام، مصحوب ببنطلون رياضي مطابق بقصّة مريحة للتمارين الخارجية والخروج اليومي.",
      highlights: [
        "خامة مقاومة للهواء والرذاذ",
        "كابتشو برباط وسوستة كاملة",
        "أساور ووسط مطاطي محكم",
      ],
    },
    fr: {
      name: "Survêtement Coupe-Vent 3 Bandes — Noir",
      subtitle: "Toile coupe-vent à capuche · 2 pièces",
      category_label: "Survêtements",
      subcategory: "Ensembles Coupe-Vent",
      description:
        "Veste zippée noire déperlante à capuche et 3 bandes blanches sur les manches, assortie d'un pantalon fuselé pour l'entraînement et la ville.",
      highlights: [
        "Toile légère coupe-vent",
        "Capuche à cordon et zip intégral",
        "Chevilles et poignets élastiqués",
      ],
    },
    de: {
      name: "3-Streifen Windbreaker-Trainingsanzug — Schwarz",
      subtitle: "Gewebte Kapuzen-Shell · 2-teiliges Set",
      category_label: "Trainingsanzüge",
      subcategory: "Windbreaker-Sets",
      description:
        "Leichte wasserabweisende Kapuzenjacke in Tiefschwarz mit weißen 3-Streifen, kombiniert mit passender Trainingshose für Warm-ups und Alltag.",
      highlights: [
        "Windabweisendes Gewebe",
        "Kapuze mit Kordelzug & Vollzip",
        "Elastische Bündchen",
      ],
    },
  },
  "charcoal-hooded-tracksuit": {
    en: {
      name: "Charcoal 3-Stripe Hooded Tracksuit",
      subtitle: "Hooded woven shell · 2-piece set",
      category_label: "Tracksuits",
      subcategory: "Windbreaker Sets",
      description:
        "Stealth charcoal grey hooded windbreaker tracksuit accented with matte black 3-stripes and tonal zipper. Built for crisp morning runs, travel and everyday movement.",
      highlights: [
        "Matte tonal 3-stripes",
        "Breathable mesh lining",
        "Lightweight all-season set",
      ],
    },
    ar: {
      name: "ترنج وتربروف بكابتشو — رمادي فحمي",
      subtitle: "خامة وتربروف خفيفة · طقم قطعتين",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات وتربروف",
      description:
        "ترنج وتربروف رمادي فحمي أنيق بـ 3 خطوط سوداء مطفية وسوستة متناسقة، مثالي للجري الصباحي والسفر والحركة اليومية طوال العام.",
      highlights: [
        "3 خطوط سوداء مطفية أنيقة",
        "بطانة شبكية للتهوية",
        "طقم خفيف مناسب لكل الفصول",
      ],
    },
    fr: {
      name: "Survêtement Coupe-Vent 3 Bandes — Anthracite",
      subtitle: "Toile coupe-vent à capuche · 2 pièces",
      category_label: "Survêtements",
      subcategory: "Ensembles Coupe-Vent",
      description:
        "Survêtement coupe-vent gris anthracite rehaussé de 3 bandes noires mates et zip ton sur ton pour la course matinale et le quotidien.",
      highlights: [
        "3 bandes noires mates",
        "Doublure en mesh respirant",
        "Ensemble léger toutes saisons",
      ],
    },
    de: {
      name: "3-Streifen Windbreaker-Trainingsanzug — Anthrazit",
      subtitle: "Gewebte Kapuzen-Shell · 2-teiliges Set",
      category_label: "Trainingsanzüge",
      subcategory: "Windbreaker-Sets",
      description:
        "Schlichter Windbreaker-Trainingsanzug in Anthrazit mit matten schwarzen 3-Streifen für Morgenläufe, Reisen und tägliches Training.",
      highlights: [
        "Matte schwarze 3-Streifen",
        "Atmungsaktives Mesh-Futter",
        "Leichtes Ganzjahres-Set",
      ],
    },
  },
  "crimson-hooded-tracksuit": {
    en: {
      name: "Crimson & Black 3-Stripe Hooded Tracksuit",
      subtitle: "Hooded woven shell · 2-piece set",
      category_label: "Tracksuits",
      subcategory: "Windbreaker Sets",
      description:
        "Bold crimson red hooded windbreaker jacket with white contrast zipper and 3-stripes, paired with tapered black track pants for standout athletic presence.",
      highlights: [
        "High-contrast crimson & black",
        "Wind-resistant shell",
        "Elastic waist & cuffs",
      ],
    },
    ar: {
      name: "ترنج وتربروف بكابتشو — أحمر × أسود",
      subtitle: "خامة وتربروف خفيفة · طقم قطعتين",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات وتربروف",
      description:
        "جاكيت وتربروف أحمر جريء بسوستة بيضاء و3 خطوط رياضية مع بنطلون أسود متناسق لإطلالة رياضية قوية وحضور لافت.",
      highlights: [
        "تباين قوي بين الأحمر والأسود",
        "خامة مقاومة للرياح",
        "وسط وأساور مطاطية مريحة",
      ],
    },
    fr: {
      name: "Survêtement Coupe-Vent 3 Bandes — Rouge & Noir",
      subtitle: "Toile coupe-vent à capuche · 2 pièces",
      category_label: "Survêtements",
      subcategory: "Ensembles Coupe-Vent",
      description:
        "Veste coupe-vent rouge vif à capuche, zip blanc contrasté et 3 bandes, associée à un pantalon noir fuselé au style affirmé.",
      highlights: [
        "Contraste rouge et noir marqué",
        "Toile coupe-vent légère",
        "Taille et poignets élastiqués",
      ],
    },
    de: {
      name: "3-Streifen Windbreaker-Trainingsanzug — Rot & Schwarz",
      subtitle: "Gewebte Kapuzen-Shell · 2-teiliges Set",
      category_label: "Trainingsanzüge",
      subcategory: "Windbreaker-Sets",
      description:
        "Markante rote Windbreaker-Kapuzenjacke mit weißem Reißverschluss und 3-Streifen, kombiniert mit schmaler schwarzer Trainingshose.",
      highlights: [
        "Kontraststarkes Rot & Schwarz",
        "Windabweisende Shell",
        "Elastischer Bund & Bündchen",
      ],
    },
  },
  "sage-hooded-tracksuit": {
    en: {
      name: "Sage Green 3-Stripe Hooded Tracksuit",
      subtitle: "Hooded woven shell · 2-piece set",
      category_label: "Tracksuits",
      subcategory: "Windbreaker Sets",
      description:
        "Earthy sage-green hooded windbreaker tracksuit with crisp white 3-stripes and white full-length zipper, crafted for effortless transition from training to street.",
      highlights: [
        "Muted sage-green tone",
        "Crisp white contrast zip",
        "Quick-dry woven fabric",
      ],
    },
    ar: {
      name: "ترنج وتربروف بكابتشو — أخضر ميرمية",
      subtitle: "خامة وتربروف خفيفة · طقم قطعتين",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات وتربروف",
      description:
        "ترنج وتربروف بلون أخضر ميرمية هادئ مع 3 خطوط بيضاء وسوستة أمامية بيضاء، خفيف وسريع الجفاف يناسب التمرين والشارع.",
      highlights: [
        "لون أخضر ميرمية عصري",
        "سوستة وخطوط بيضاء واضحة",
        "قماش سريع الجفاف ومسامي",
      ],
    },
    fr: {
      name: "Survêtement Coupe-Vent 3 Bandes — Vert Sauge",
      subtitle: "Toile coupe-vent à capuche · 2 pièces",
      category_label: "Survêtements",
      subcategory: "Ensembles Coupe-Vent",
      description:
        "Survêtement coupe-vent vert sauge à capuche, 3 bandes blanches et zip blanc, pensé pour passer sans effort du sport à la rue.",
      highlights: [
        "Teinte vert sauge moderne",
        "Zip blanc contrasté",
        "Tissu léger à séchage rapide",
      ],
    },
    de: {
      name: "3-Streifen Windbreaker-Trainingsanzug — Salbeigrün",
      subtitle: "Gewebte Kapuzen-Shell · 2-teiliges Set",
      category_label: "Trainingsanzüge",
      subcategory: "Windbreaker-Sets",
      description:
        "Windbreaker-Trainingsanzug in ruhigem Salbeigrün mit weißen 3-Streifen und weißem Reißverschluss für Training und Streetstyle.",
      highlights: [
        "Moderner Salbeigrün-Ton",
        "Weißer Kontrast-Reißverschluss",
        "Schnelltrocknendes Gewebe",
      ],
    },
  },
  "silver-mist-hooded-tracksuit": {
    en: {
      name: "Silver Mist 3-Stripe Hooded Tracksuit",
      subtitle: "Hooded woven shell · 2-piece set",
      category_label: "Tracksuits",
      subcategory: "Windbreaker Sets",
      description:
        "Clean silver-mist light grey hooded tracksuit finished with sharp black 3-stripes, black drawcords and tonal elastic trim for a crisp minimalist athletic look.",
      highlights: [
        "Clean silver-mist finish",
        "Black contrast 3-stripes",
        "Breathable all-day shell",
      ],
    },
    ar: {
      name: "ترنج وتربروف بكابتشو — فضي فاتح",
      subtitle: "خامة وتربروف خفيفة · طقم قطعتين",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات وتربروف",
      description:
        "ترنج وتربروف فضي فاتح أنيق بتفاصيل 3 خطوط سوداء وأربطة سوداء لإطلالة رياضية نظيفة وعصرية طوال اليوم.",
      highlights: [
        "لون فضي فاتح عصري",
        "3 خطوط سوداء متباينة",
        "خامة خفيفة ومريحة طوال اليوم",
      ],
    },
    fr: {
      name: "Survêtement Coupe-Vent 3 Bandes — Gris Argent",
      subtitle: "Toile coupe-vent à capuche · 2 pièces",
      category_label: "Survêtements",
      subcategory: "Ensembles Coupe-Vent",
      description:
        "Survêtement coupe-vent gris argent clair à capuche, 3 bandes noires nettes et cordons noirs pour un style sportif minimaliste.",
      highlights: [
        "Teinte gris argent épurée",
        "3 bandes noires contrastées",
        "Toile respirante toute la journée",
      ],
    },
    de: {
      name: "3-Streifen Windbreaker-Trainingsanzug — Silbergrau",
      subtitle: "Gewebte Kapuzen-Shell · 2-teiliges Set",
      category_label: "Trainingsanzüge",
      subcategory: "Windbreaker-Sets",
      description:
        "Klarer silbergrauer Windbreaker-Trainingsanzug mit schwarzen 3-Streifen und schwarzen Kordeln für einen minimalistischen sportlichen Look.",
      highlights: [
        "Klares Silbergrau-Finish",
        "Schwarze Kontrast-3-Streifen",
        "Atmungsaktive Ganztags-Shell",
      ],
    },
  },
  "petrol-thermal-puffer-jacket": {
    en: {
      name: "Petrol Blue Thermal Puffer Jacket",
      subtitle: "Insulated quilted fill · Hooded",
      category_label: "Jackets",
      subcategory: "Puffer Jackets",
      description:
        "Deep petrol-blue insulated puffer jacket with high-loft baffled warmth, storm-ready hood, vertical zippered chest pocket and fleece-lined hand pockets for freezing commutes.",
      highlights: [
        "High-loft thermal fill",
        "Zippered chest pocket",
        "Water-repellent shell",
      ],
    },
    ar: {
      name: "جاكيت بافر شتوي حراري — أزرق بترولي",
      subtitle: "حشو حراري دافئ · بكابتشو",
      category_label: "جاكيتات شتوي",
      subcategory: "جاكيتات بافر",
      description:
        "جاكيت بافر شتوي بلون أزرق بترولي عميق بحشو حراري عالي العزل وكابتشو واقٍ من الرياح وجيب صدر رأسي بسوستة لأقسى أيام البرد.",
      highlights: [
        "حشو حراري عالي التدفئة",
        "جيب صدر رأسي بسوستة",
        "خامة خارجية مقاومة للماء",
      ],
    },
    fr: {
      name: "Doudoune Thermique Bleu Pétrole",
      subtitle: "Isolation matelassée · À capuche",
      category_label: "Vestes d'Hiver",
      subcategory: "Doudounes",
      description:
        "Doudoune bleu pétrole isolante avec capuche protectrice, poche poitrine zippée verticale et poches chaudes pour affronter l'hiver.",
      highlights: [
        "Garnissage thermique gonflant",
        "Poche poitrine zippée",
        "Tissu extérieur déperlant",
      ],
    },
    de: {
      name: "Thermo-Pufferjacke — Petrolblau",
      subtitle: "Gesteppte Isolierung · Mit Kapuze",
      category_label: "Winterjacken",
      subcategory: "Pufferjacken",
      description:
        "Petrolblaue isolierte Pufferjacke mit wärmender Steppfüllung, schützender Kapuze und vertikaler Brusttasche mit Reißverschluss.",
      highlights: [
        "Wärmende Thermo-Füllung",
        "Brusttasche mit Reißverschluss",
        "Wasserabweisendes Obermaterial",
      ],
    },
  },
  "midnight-navy-puffer-jacket": {
    en: {
      name: "Midnight Navy Insulated Puffer Jacket",
      subtitle: "Insulated quilted fill · Hooded",
      category_label: "Jackets",
      subcategory: "Puffer Jackets",
      description:
        "Midnight navy quilted puffer jacket combining lightweight synthetic down warmth with a sleek matte finish, insulated storm hood and vertical zippered chest pocket.",
      highlights: [
        "Lightweight winter warmth",
        "Vertical chest zip pocket",
        "Windproof matte shell",
      ],
    },
    ar: {
      name: "جاكيت بافر شتوي مبطّن — كحلي داكن",
      subtitle: "حشو حراري دافئ · بكابتشو",
      category_label: "جاكيتات شتوي",
      subcategory: "جاكيتات بافر",
      description:
        "جاكيت بافر شتوي كحلي داكن يجمع بين الدفء العالي وخفة الوزن بلمسة خارجية مطفية وكابتشو مبطن وجيب صدر بسوستة.",
      highlights: [
        "دفء شتوي عالٍ بوزن خفيف",
        "جيب صدر عملي بسوستة",
        "خامة مطفية مانعة للهواء",
      ],
    },
    fr: {
      name: "Doudoune Isolante Bleu Nuit",
      subtitle: "Isolation matelassée · À capuche",
      category_label: "Vestes d'Hiver",
      subcategory: "Doudounes",
      description:
        "Doudoune matelassée bleu nuit alliant chaleur légère, finition mate sobre, capuche doublée et poche poitrine zippée.",
      highlights: [
        "Chaleur hivernale légère",
        "Poche poitrine zippée verticale",
        "Toile mate coupe-vent",
      ],
    },
    de: {
      name: "Isolierte Pufferjacke — Mitternachtsblau",
      subtitle: "Gesteppte Isolierung · Mit Kapuze",
      category_label: "Winterjacken",
      subcategory: "Pufferjacken",
      description:
        "Mitternachtsblaue gesteppte Pufferjacke mit leichter Kunstdaunen-Wärme, mattem Finish, Kapuze und Brust-Reißverschlusstasche.",
      highlights: [
        "Leichte Winterwärme",
        "Vertikale Brusttasche mit Zip",
        "Winddichte matte Shell",
      ],
    },
  },
  "jet-black-puffer-jacket": {
    en: {
      name: "Jet Black Thermal Puffer Jacket",
      subtitle: "Insulated quilted fill · Hooded",
      category_label: "Jackets",
      subcategory: "Puffer Jackets",
      description:
        "Essential matte jet-black winter puffer jacket engineered for cold-weather protection with quilted thermal baffles, structured hood and zippered chest storage.",
      highlights: [
        "Matte jet-black finish",
        "Quilted thermal baffles",
        "Secure chest & side pockets",
      ],
    },
    ar: {
      name: "جاكيت بافر شتوي حراري — أسود فاحم",
      subtitle: "حشو حراري دافئ · بكابتشو",
      category_label: "جاكيتات شتوي",
      subcategory: "جاكيتات بافر",
      description:
        "جاكيت بافر شتوي أسود فاحم أساسي للحماية من البرد القارس مع تقسيمات حرارية مبطنة وكابتشو متماسك وجيوب آمنة.",
      highlights: [
        "لون أسود مطفي أنيق",
        "تقسيمات مبطنة لحفظ الحرارة",
        "جيب صدر وجيوب جانبية آمنة",
      ],
    },
    fr: {
      name: "Doudoune Thermique Noir Intense",
      subtitle: "Isolation matelassée · À capuche",
      category_label: "Vestes d'Hiver",
      subcategory: "Doudounes",
      description:
        "Doudoune d'hiver noir mat essentielle conçue contre le froid avec compartiments thermiques, capuche structurée et poche poitrine zippée.",
      highlights: [
        "Finition noir intense mat",
        "Compartiments thermiques isolants",
        "Poches poitrine et latérales",
      ],
    },
    de: {
      name: "Thermo-Pufferjacke — Tiefschwarz",
      subtitle: "Gesteppte Isolierung · Mit Kapuze",
      category_label: "Winterjacken",
      subcategory: "Pufferjacken",
      description:
        "Essenzielle tiefschwarze Winter-Pufferjacke mit wärmenden Steppkammern, strukturierter Kapuze und sicherer Brusttasche.",
      highlights: [
        "Mattes Tiefschwarz-Finish",
        "Wärmende Steppkammern",
        "Sichere Brust- & Seitentaschen",
      ],
    },
  },
  "olive-3stripe-puffer-jacket": {
    en: {
      name: "Olive 3-Stripe Fleece-Lined Puffer Jacket",
      subtitle: "Fleece-lined hood · Heavyweight",
      category_label: "Jackets",
      subcategory: "3-Stripe Puffers",
      description:
        "Heavyweight olive-green puffer jacket featuring crisp white 3-stripe sleeves, a plush brown fleece-lined adjustable hood and hook-and-loop storm cuffs for serious winter warmth.",
      highlights: [
        "Plush fleece-lined hood",
        "White 3-stripe sleeves",
        "Adjustable storm cuffs",
      ],
    },
    ar: {
      name: "جاكيت بافر 3 خطوط ببطانة فليس — زيتوني",
      subtitle: "كابتشو مبطّن فليس · ثقيل للشتاء",
      category_label: "جاكيتات شتوي",
      subcategory: "جاكيتات 3 خطوط",
      description:
        "جاكيت بافر شتوي ثقيل بلون زيتوني مع 3 خطوط بيضاء على الأكمام وكابتشو مبطن بفليس ناعم دافئ وأساور قابلة للتضييق ضد الهواء.",
      highlights: [
        "كابتشو مبطّن بفليس دافئ",
        "3 خطوط بيضاء على الأكمام",
        "أساور عاصفة قابلة للتعديل",
      ],
    },
    fr: {
      name: "Doudoune 3 Bandes Doublée Polaire — Olive",
      subtitle: "Capuche doublée polaire · Épaisse",
      category_label: "Vestes d'Hiver",
      subcategory: "Doudounes 3 Bandes",
      description:
        "Doudoune épaisse vert olive avec 3 bandes blanches sur les manches, capuche doublée en polaire douce et poignets réglables contre le vent.",
      highlights: [
        "Capuche doublée en polaire",
        "3 bandes blanches sur les manches",
        "Poignets réglables coupe-vent",
      ],
    },
    de: {
      name: "3-Streifen Pufferjacke mit Fleece-Kapuze — Oliv",
      subtitle: "Fleece-gefütterte Kapuze · Schwer",
      category_label: "Winterjacken",
      subcategory: "3-Streifen-Puffer",
      description:
        "Schwere olivgrüne Pufferjacke mit weißen 3-Streifen an den Ärmeln, weich gefütterter Fleece-Kapuze und verstellbaren Ärmelbündchen.",
      highlights: [
        "Weiche Fleece-Kapuze",
        "Weiße 3-Streifen-Ärmel",
        "Verstellbare Sturmbündchen",
      ],
    },
  },
  "glacier-white-puffer-jacket": {
    en: {
      name: "Glacier White 3-Stripe Down Puffer Jacket",
      subtitle: "Storm-flap shell · Heavyweight",
      category_label: "Jackets",
      subcategory: "3-Stripe Puffers",
      description:
        "Crisp glacier-white hooded puffer jacket accented with bold black 3-stripes along the sleeves, a full wind-blocking front storm placket and adjustable hem toggles.",
      highlights: [
        "Wind-blocking storm placket",
        "Black contrast 3-stripes",
        "Adjustable cuffs & hem",
      ],
    },
    ar: {
      name: "جاكيت بافر 3 خطوط شتوي — أبيض ثلجي",
      subtitle: "حماية كاملة من الرياح · ثقيل للشتاء",
      category_label: "جاكيتات شتوي",
      subcategory: "جاكيتات 3 خطوط",
      description:
        "جاكيت بافر شتوي بلون أبيض ثلجي نقي مع 3 خطوط سوداء جريئة على الأكمام وغطاء أمامي مانع لتسرب الهواء وأربطة تضييق سفلية.",
      highlights: [
        "غطاء أمامي مانع للرياح",
        "3 خطوط سوداء متباينة",
        "أساور وحافة سفلية قابلة للتعديل",
      ],
    },
    fr: {
      name: "Doudoune 3 Bandes — Blanc Glacier",
      subtitle: "Rabat coupe-vent · Épaisse",
      category_label: "Vestes d'Hiver",
      subcategory: "Doudounes 3 Bandes",
      description:
        "Doudoune blanc glacier à capuche soulignée de 3 bandes noires sur les manches, rabat frontal coupe-vent et ourlet réglable.",
      highlights: [
        "Rabat frontal anti-vent",
        "3 bandes noires contrastées",
        "Poignets et bas ajustables",
      ],
    },
    de: {
      name: "3-Streifen Daunen-Pufferjacke — Gletscherweiß",
      subtitle: "Windschutzleiste · Schwer",
      category_label: "Winterjacken",
      subcategory: "3-Streifen-Puffer",
      description:
        "Strahlend weiße Winter-Pufferjacke mit schwarzen 3-Streifen an den Ärmeln, winddichter Frontleiste und verstellbarem Saum.",
      highlights: [
        "Winddichte Front-Sturmleiste",
        "Schwarze Kontrast-3-Streifen",
        "Verstellbare Bündchen & Saum",
      ],
    },
  },
  "al-ahly-home-jersey": {
    en: {
      name: "Al Ahly Home Match Jersey — Red & Gold",
      subtitle: "2025/26 Home · Breathable mesh",
      category_label: "Jerseys",
      subcategory: "Match Jerseys",
      description:
        "Iconic crimson-red Al Ahly SC home match jersey finished with gold 3-stripe shoulders, dark-red ribbed collar trim, embossed geometric knit, and moisture-wicking athletic fabric.",
      highlights: [
        "Gold 3-stripe shoulder trim",
        "Breathable moisture-wicking mesh",
        "Woven crest & sponsor detailing",
      ],
    },
    ar: {
      name: "تيشيرت الأهلي الأساسي — أحمر × ذهبي",
      subtitle: "موسم 2025/26 · خامة مسامية",
      category_label: "تيشيرتات كورة",
      subcategory: "تيشيرتات مباريات",
      description:
        "تيشيرت النادي الأهلي الأساسي باللون الأحمر الكلاسيكي مع 3 خطوط ذهبية على الأكتاف وياقة دائرية مطاطية وخامة رياضية خفيفة طاردة للعرق.",
      highlights: [
        "3 خطوط ذهبية على الأكتاف",
        "خامة رياضية خفيفة ومسامية",
        "شعار النادي والتفاصيل الرسمية",
      ],
    },
    fr: {
      name: "Maillot Domicile Al Ahly — Rouge & Or",
      subtitle: "Domicile 2025/26 · Maille respirante",
      category_label: "Maillots",
      subcategory: "Maillots de Match",
      description:
        "Maillot domicile rouge Al Ahly SC orné de 3 bandes dorées aux épaules, d’un col côtelé contrasté et d’un tissu technique respirant.",
      highlights: [
        "3 bandes dorées sur les épaules",
        "Tissu respirant anti-transpiration",
        "Écusson tissé et finitions officielles",
      ],
    },
    de: {
      name: "Al Ahly Heimtrikot — Rot & Gold",
      subtitle: "Heim 2025/26 · Atmungsaktives Mesh",
      category_label: "Trikots",
      subcategory: "Match-Trikots",
      description:
        "Klassisches rotes Al Ahly SC Heimtrikot mit goldenen 3-Streifen an den Schultern, geripptem Kragen und schweißableitendem Funktionsmaterial.",
      highlights: [
        "Goldene 3-Streifen an den Schultern",
        "Atmungsaktives Funktions-Mesh",
        "Gewebtes Vereinswappen & Details",
      ],
    },
  },
  "al-ahly-away-jersey": {
    en: {
      name: "Al Ahly Away Match Jersey — Black & Silver",
      subtitle: "2025/26 Away · Jacquard stripes",
      category_label: "Jerseys",
      subcategory: "Match Jerseys",
      description:
        "Stealth black Al Ahly SC away match jersey featuring tonal vertical jacquard striping, white 3-stripe shoulders, and lightweight breathable match knit.",
      highlights: [
        "Tonal vertical jacquard knit",
        "Crisp white shoulder 3-stripes",
        "Lightweight quick-dry match fabric",
      ],
    },
    ar: {
      name: "تيشيرت الأهلي الاحتياطي — أسود × فضي",
      subtitle: "موسم 2025/26 · مقلم جاكار",
      category_label: "تيشيرتات كورة",
      subcategory: "تيشيرتات مباريات",
      description:
        "تيشيرت النادي الأهلي الاحتياطي باللون الأسود مع خطوط طولية خفيفة بنقشة الجاكار و3 خطوط بيضاء على الأكتاف وخامة خفيفة سريعة الجفاف.",
      highlights: [
        "نقشة جاكار طولية أنيقة",
        "3 خطوط بيضاء على الأكتاف",
        "خامة خفيفة سريعة الجفاف",
      ],
    },
    fr: {
      name: "Maillot Extérieur Al Ahly — Noir & Argent",
      subtitle: "Extérieur 2025/26 · Rayures jacquard",
      category_label: "Maillots",
      subcategory: "Maillots de Match",
      description:
        "Maillot extérieur noir Al Ahly SC à rayures verticales jacquard ton sur ton, 3 bandes blanches aux épaules et maille légère respirante.",
      highlights: [
        "Rayures jacquard ton sur ton",
        "3 bandes blanches aux épaules",
        "Maille légère à séchage rapide",
      ],
    },
    de: {
      name: "Al Ahly Auswärtstrikot — Schwarz & Silber",
      subtitle: "Auswärts 2025/26 · Jacquard-Streifen",
      category_label: "Trikots",
      subcategory: "Match-Trikots",
      description:
        "Schwarzes Al Ahly SC Auswärtstrikot mit tonalen vertikalen Jacquard-Streifen, weißen 3-Streifen an den Schultern und leichtem Funktionsstoff.",
      highlights: [
        "Tonale vertikale Jacquard-Streifen",
        "Weiße 3-Streifen an den Schultern",
        "Leichtes, schnelltrocknendes Material",
      ],
    },
  },
  "al-ahly-third-jersey": {
    en: {
      name: "Al Ahly Third Match Jersey — Navy & Gold",
      subtitle: "2025/26 Third · Limited edition",
      category_label: "Jerseys",
      subcategory: "Match Jerseys",
      description:
        "Deep navy-blue Al Ahly SC third match jersey accented with gold 3-stripe shoulders, gold cuff trim, tonal diagonal mesh striping, and breathable athletic construction.",
      highlights: [
        "Gold shoulder & cuff accents",
        "Tonal navy diagonal knit pattern",
        "Breathable quick-dry performance mesh",
      ],
    },
    ar: {
      name: "تيشيرت الأهلي الثالث — كحلي × ذهبي",
      subtitle: "موسم 2025/26 · إصدار خاص",
      category_label: "تيشيرتات كورة",
      subcategory: "تيشيرتات مباريات",
      description:
        "تيشيرت النادي الأهلي الثالث باللون الكحلي الداكن مع 3 خطوط ذهبية على الأكتاف والأكمام ونقشة قطرية خفيفة وخامة رياضية مسامية.",
      highlights: [
        "تفاصيل ذهبية على الأكتاف والأكمام",
        "نقشة قطرية أنيقة بنفس اللون",
        "خامة مسامية سريعة الجفاف",
      ],
    },
    fr: {
      name: "Maillot Third Al Ahly — Marine & Or",
      subtitle: "Third 2025/26 · Édition limitée",
      category_label: "Maillots",
      subcategory: "Maillots de Match",
      description:
        "Maillot third bleu marine Al Ahly SC rehaussé de 3 bandes dorées aux épaules et aux poignets, motif diagonal ton sur ton et maille respirante.",
      highlights: [
        "Finitions dorées épaules et poignets",
        "Motif diagonal marine ton sur ton",
        "Maille technique respirante",
      ],
    },
    de: {
      name: "Al Ahly Ausweichtrikot — Marineblau & Gold",
      subtitle: "Third 2025/26 · Limitierte Edition",
      category_label: "Trikots",
      subcategory: "Match-Trikots",
      description:
        "Tiefblaues Al Ahly SC Ausweichtrikot mit goldenen 3-Streifen an Schultern und Ärmelbündchen, tonalem Diagonalmuster und atmungsaktivem Mesh.",
      highlights: [
        "Goldene Akzente an Schultern & Ärmeln",
        "Tonales marineblaues Diagonalmuster",
        "Atmungsaktives, schnelltrocknendes Mesh",
      ],
    },
  },
  "spiderman-school-bag-set": {
    en: {
      name: "Spider-Man 3-Piece School Bag Set — Red & Navy",
      subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
      category_label: "School Bags",
      subcategory: "3-Piece Sets",
      description:
        "Complete 3-piece kids school set featuring a 3D molded Spider-Man hardshell backpack with embossed gamepad front pocket, matching insulated lunch bag, and zippered hard pencil case.",
      highlights: [
        "3-piece set: backpack, lunch bag & pencil case",
        "Water-resistant 3D EVA hardshell front",
        "Padded ergonomic shoulder straps & mesh bottle pockets",
      ],
    },
    ar: {
      name: "طقم شنطة مدرسة سبايدرمان 3 قطع — أحمر × كحلي",
      subtitle: "تصميم 3D متين · شنطة ظهر ولانش باج ومقلمة",
      category_label: "شنط مدارس",
      subcategory: "أطقم 3 قطع",
      description:
        "طقم شنطة مدرسية 3 قطع بتصميم سبايدرمان بارز 3D مضاد للماء مع جيب أمامي بشكل دراع ألعاب، ولانش باج حراري ومقلمة متناسقة.",
      highlights: [
        "طقم 3 قطع: شنطة ظهر + لانش باج + مقلمة",
        "واجهة 3D متينة ومقاومة للماء",
        "أحزمة كتف مبطّنة وجيوب جانبية للزمزمية",
      ],
    },
    fr: {
      name: "Set Scolaire 3 Pièces Spider-Man — Rouge & Marine",
      subtitle: "Coque 3D · Sac à dos, sac goûter & trousse",
      category_label: "Sacs d’École",
      subcategory: "Sets 3 Pièces",
      description:
        "Ensemble scolaire complet 3 pièces comprenant un sac à dos Spider-Man à coque rigide 3D, un sac goûter isotherme et une trousse assortie.",
      highlights: [
        "Set 3 pièces : sac à dos, sac goûter et trousse",
        "Façade rigide 3D EVA résistante à l’eau",
        "Bretelles matelassées et poches latérales filet",
      ],
    },
    de: {
      name: "Spider-Man 3-tlg. Schulrucksack-Set — Rot & Marine",
      subtitle: "3D-Hartschale · Rucksack, Lunchbag & Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "3-teilige Sets",
      description:
        "Komplettes 3-teiliges Schulset mit 3D-Spider-Man-Hartschalenrucksack, isolierter Lunchbag und passendem Federmäppchen.",
      highlights: [
        "3-teiliges Set: Rucksack, Lunchbag & Mäppchen",
        "Wasserabweisende 3D-EVA-Hartschale",
        "Gepolsterte Schultergurte & Netz-Seitentaschen",
      ],
    },
  },
  "captain-america-school-bag-set": {
    en: {
      name: "Captain America 3-Piece School Bag Set — Royal Blue",
      subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
      category_label: "School Bags",
      subcategory: "3-Piece Sets",
      description:
        "Action-packed royal-blue Captain America 3-piece school set with a glossy 3D hardshell backpack, shield-controller front pocket, insulated lunch tote, and matching pencil case.",
      highlights: [
        "3-piece set: backpack, lunch bag & pencil case",
        "Impact-resistant 3D molded front panel",
        "Breathable padded back & dual side bottle pockets",
      ],
    },
    ar: {
      name: "طقم شنطة مدرسة كابتن أمريكا 3 قطع — أزرق ملكي",
      subtitle: "تصميم 3D متين · شنطة ظهر ولانش باج ومقلمة",
      category_label: "شنط مدارس",
      subcategory: "أطقم 3 قطع",
      description:
        "طقم شنطة مدرسية كابتن أمريكا باللون الأزرق الملكي 3 قطع مع واجهة 3D لامعة ومقاومة للصدمات، لانش باج حافظ للحرارة ومقلمة متناسقة.",
      highlights: [
        "طقم 3 قطع: شنطة ظهر + لانش باج + مقلمة",
        "واجهة 3D مقاومة للصدمات والماء",
        "ظهر مبطّن مريح وجيبان جانبيان للزمزمية",
      ],
    },
    fr: {
      name: "Set Scolaire 3 Pièces Captain America — Bleu Roi",
      subtitle: "Coque 3D · Sac à dos, sac goûter & trousse",
      category_label: "Sacs d’École",
      subcategory: "Sets 3 Pièces",
      description:
        "Ensemble scolaire bleu roi Captain America 3 pièces avec sac à dos rigide 3D, sac goûter isotherme et trousse assortie.",
      highlights: [
        "Set 3 pièces : sac à dos, sac goûter et trousse",
        "Façade rigide 3D résistante aux chocs",
        "Dos rembourré respirant et poches gourde",
      ],
    },
    de: {
      name: "Captain America 3-tlg. Schulrucksack-Set — Königsblau",
      subtitle: "3D-Hartschale · Rucksack, Lunchbag & Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "3-teilige Sets",
      description:
        "Königsblaues Captain America 3-teiliges Schulset mit glänzendem 3D-Hartschalenrucksack, isolierter Lunchbag und passendem Mäppchen.",
      highlights: [
        "3-teiliges Set: Rucksack, Lunchbag & Mäppchen",
        "Stoßfeste 3D-Hartschalen-Front",
        "Atmungsaktives Rückenpolster & Flaschentaschen",
      ],
    },
  },
  "unicorn-school-bag-set": {
    en: {
      name: "Unicorn 3-Piece School Bag Set — Mint & Magenta",
      subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
      category_label: "School Bags",
      subcategory: "3-Piece Sets",
      description:
        "Vibrant mint-and-magenta winged unicorn 3-piece school set including a lightweight 3D hardshell backpack with playful front pocket, matching insulated lunch bag, and zippered pencil case.",
      highlights: [
        "3-piece set: backpack, lunch bag & pencil case",
        "Lightweight 3D EVA hardshell graphic panel",
        "Padded shoulder straps & easy-glide double zips",
      ],
    },
    ar: {
      name: "طقم شنطة مدرسة يونيكورن 3 قطع — مينت × فوشيا",
      subtitle: "تصميم 3D متين · شنطة ظهر ولانش باج ومقلمة",
      category_label: "شنط مدارس",
      subcategory: "أطقم 3 قطع",
      description:
        "طقم شنطة مدرسية يونيكورن للبنات 3 قطع بألوان المينت والفوشيا الجذابة مع واجهة 3D خفيفة ومقاومة للماء، لانش باج حراري ومقلمة متناسقة.",
      highlights: [
        "طقم 3 قطع: شنطة ظهر + لانش باج + مقلمة",
        "واجهة يونيكورن 3D خفيفة ومقاومة للماء",
        "أحزمة كتف مبطّنة وسحّابات سلسة مزدوجة",
      ],
    },
    fr: {
      name: "Set Scolaire 3 Pièces Licorne — Menthe & Magenta",
      subtitle: "Coque 3D · Sac à dos, sac goûter & trousse",
      category_label: "Sacs d’École",
      subcategory: "Sets 3 Pièces",
      description:
        "Ensemble scolaire Licorne menthe et magenta 3 pièces comprenant un sac à dos léger à coque 3D, un sac goûter isotherme et une trousse assortie.",
      highlights: [
        "Set 3 pièces : sac à dos, sac goûter et trousse",
        "Coque frontale 3D EVA légère",
        "Bretelles rembourrées et doubles zips fluides",
      ],
    },
    de: {
      name: "Einhorn 3-tlg. Schulrucksack-Set — Mint & Magenta",
      subtitle: "3D-Hartschale · Rucksack, Lunchbag & Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "3-teilige Sets",
      description:
        "Farbenfrohes Einhorn 3-teiliges Schulset in Mint und Magenta mit leichtem 3D-Hartschalenrucksack, isolierter Lunchbag und passendem Mäppchen.",
      highlights: [
        "3-teiliges Set: Rucksack, Lunchbag & Mäppchen",
        "Leichte 3D-EVA-Hartschalen-Front",
        "Gepolsterte Gurte & leichtgängige Reißverschlüsse",
      ],
    },
  },
  "kuromi-school-bag-set": {
    en: {
      name: "Kuromi 3-Piece School Bag Set — Lavender & Pink",
      subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
      category_label: "School Bags",
      subcategory: "3-Piece Sets",
      description:
        "Pastel lavender-and-pink Kuromi 3-piece school set with iridescent trim, 3D hardshell backpack, matching insulated lunch bag, and coordinated hard-shell pencil case.",
      highlights: [
        "3-piece set: backpack, lunch bag & pencil case",
        "Iridescent pastel trim & 3D EVA hardshell",
        "Side mesh bottle holders & cushioned back panel",
      ],
    },
    ar: {
      name: "طقم شنطة مدرسة كورومي 3 قطع — لافندر × وردي",
      subtitle: "تصميم 3D متين · شنطة ظهر ولانش باج ومقلمة",
      category_label: "شنط مدارس",
      subcategory: "أطقم 3 قطع",
      description:
        "طقم شنطة مدرسية كورومي 3 قطع بألوان اللافندر والوردي الباستيل مع لمسات لامعة، شنطة ظهر 3D متينة، لانش باج حراري ومقلمة متناسقة.",
      highlights: [
        "طقم 3 قطع: شنطة ظهر + لانش باج + مقلمة",
        "تصميم باستيل 3D بلمسات لامعة ومقاومة للماء",
        "حاملات جانبية للزمزمية وظهر مبطّن مريح",
      ],
    },
    fr: {
      name: "Set Scolaire 3 Pièces Kuromi — Lavande & Rose",
      subtitle: "Coque 3D · Sac à dos, sac goûter & trousse",
      category_label: "Sacs d’École",
      subcategory: "Sets 3 Pièces",
      description:
        "Ensemble scolaire pastel lavande et rose Kuromi 3 pièces avec finitions irisées, sac à dos 3D, sac goûter isotherme et trousse rigide assortie.",
      highlights: [
        "Set 3 pièces : sac à dos, sac goûter et trousse",
        "Finitions pastel irisées et coque 3D EVA",
        "Poches latérales filet et dos matelassé",
      ],
    },
    de: {
      name: "Kuromi 3-tlg. Schulrucksack-Set — Lavendel & Rosa",
      subtitle: "3D-Hartschale · Rucksack, Lunchbag & Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "3-teilige Sets",
      description:
        "Pastellfarbenes Kuromi 3-teiliges Schulset in Lavendel und Rosa mit schimmerndem Rand, 3D-Hartschalenrucksack, isolierter Lunchbag und Mäppchen.",
      highlights: [
        "3-teiliges Set: Rucksack, Lunchbag & Mäppchen",
        "Schimmernde Pastell-Details & 3D-EVA-Front",
        "Netz-Flaschenhalter & gepolsterter Rücken",
      ],
    },
  },
  "frozen-school-bag-set": {
    en: {
      name: "Frozen 3-Piece School Bag Set — Aqua & Purple",
      subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
      category_label: "School Bags",
      subcategory: "3-Piece Sets",
      description:
        "Icy aqua-and-purple Frozen (Elsa, Anna & Olaf) 3-piece school set featuring a glossy 3D hardshell backpack, matching thermal-insulated lunch bag, and structured zippered pencil case.",
      highlights: [
        "3-piece set: backpack, lunch bag & pencil case",
        "Glossy 3D EVA hardshell Elsa & Anna front",
        "Padded ergonomic straps & side mesh bottle pockets",
      ],
    },
    ar: {
      name: "طقم شنطة مدرسة فروزن 3 قطع — تركواز × موف",
      subtitle: "تصميم 3D متين · شنطة ظهر ولانش باج ومقلمة",
      category_label: "شنط مدارس",
      subcategory: "أطقم 3 قطع",
      description:
        "طقم شنطة مدرسية فروزن (إلسا وآنا وأولاف) 3 قطع بألوان التركواز والموف مع واجهة 3D لامعة ومقاومة للماء، لانش باج حراري ومقلمة متناسقة.",
      highlights: [
        "طقم 3 قطع: شنطة ظهر + لانش باج + مقلمة",
        "واجهة فروزن 3D لامعة ومقاومة للماء",
        "أحزمة كتف مبطّنة وجيوب جانبية للزمزمية",
      ],
    },
    fr: {
      name: "Set Scolaire 3 Pièces La Reine des Neiges — Aqua & Violet",
      subtitle: "Coque 3D · Sac à dos, sac goûter & trousse",
      category_label: "Sacs d’École",
      subcategory: "Sets 3 Pièces",
      description:
        "Ensemble scolaire La Reine des Neiges (Elsa & Anna) 3 pièces aqua et violet comprenant un sac à dos rigide 3D, un sac goûter isotherme et une trousse assortie.",
      highlights: [
        "Set 3 pièces : sac à dos, sac goûter et trousse",
        "Façade 3D EVA brillante Elsa & Anna",
        "Bretelles ergonomiques et poches gourde",
      ],
    },
    de: {
      name: "Frozen 3-tlg. Schulrucksack-Set — Aqua & Lila",
      subtitle: "3D-Hartschale · Rucksack, Lunchbag & Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "3-teilige Sets",
      description:
        "Eisblaues und lilafarbenes Frozen (Elsa & Anna) 3-teiliges Schulset mit glänzendem 3D-Hartschalenrucksack, isolierter Lunchbag und passendem Mäppchen.",
      highlights: [
        "3-teiliges Set: Rucksack, Lunchbag & Mäppchen",
        "Glänzende 3D-EVA-Front mit Elsa & Anna",
        "Ergonomische Gurte & Netz-Flaschentaschen",
      ],
    },
  },
  "sofia-school-bag-set": {
    en: {
      name: "Sofia the First 3-Piece School Bag Set — Purple & Pink",
      subtitle: "3D hardshell · Backpack, lunch bag & pencil case",
      category_label: "School Bags",
      subcategory: "3-Piece Sets",
      description:
        "Royal purple-and-pink Sofia the First 3-piece school set with a 3D molded hardshell backpack, matching insulated lunch bag, and hard-shell zippered pencil case.",
      highlights: [
        "3-piece set: backpack, lunch bag & pencil case",
        "Water-resistant 3D EVA hardshell princess front",
        "Cushioned shoulder straps & side mesh bottle pockets",
      ],
    },
    ar: {
      name: "طقم شنطة مدرسة صوفيا الأولى 3 قطع — موف × وردي",
      subtitle: "تصميم 3D متين · شنطة ظهر ولانش باج ومقلمة",
      category_label: "شنط مدارس",
      subcategory: "أطقم 3 قطع",
      description:
        "طقم شنطة مدرسية الأميرة صوفيا 3 قطع باللون الموف والوردي الملكي مع واجهة 3D متينة ومقاومة للماء، لانش باج حراري ومقلمة متناسقة.",
      highlights: [
        "طقم 3 قطع: شنطة ظهر + لانش باج + مقلمة",
        "واجهة الأميرة صوفيا 3D مقاومة للماء",
        "أحزمة كتف مبطّنة وجيوب جانبية للزمزمية",
      ],
    },
    fr: {
      name: "Set Scolaire 3 Pièces Princesse Sofia — Violet & Rose",
      subtitle: "Coque 3D · Sac à dos, sac goûter & trousse",
      category_label: "Sacs d’École",
      subcategory: "Sets 3 Pièces",
      description:
        "Ensemble scolaire Princesse Sofia violet et rose 3 pièces avec sac à dos à coque 3D, sac goûter isotherme et trousse rigide assortie.",
      highlights: [
        "Set 3 pièces : sac à dos, sac goûter et trousse",
        "Façade 3D EVA Princesse déperlante",
        "Bretelles matelassées et poches latérales filet",
      ],
    },
    de: {
      name: "Sofia die Erste 3-tlg. Schulrucksack-Set — Lila & Rosa",
      subtitle: "3D-Hartschale · Rucksack, Lunchbag & Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "3-teilige Sets",
      description:
        "Lila-rosafarbenes Sofia-die-Erste 3-teiliges Schulset mit 3D-Hartschalenrucksack, isolierter Lunchbag und passendem Federmäppchen.",
      highlights: [
        "3-teiliges Set: Rucksack, Lunchbag & Mäppchen",
        "Wasserabweisende 3D-EVA-Prinzessinnen-Front",
        "Gepolsterte Schultergurte & Netz-Seitentaschen",
      ],
    },
  },
  "sand-fleece-tracksuit": {
    en: {
      name: "Heavyweight Fleece Hoodie Set — Sand Beige",
      subtitle: "380gsm brushed cotton · Hoodie & jogger set",
      category_label: "Fleece Sets",
      subcategory: "Winter Fleece",
      description:
        "Minimalist heavyweight winter fleece tracksuit in warm sand beige. Includes a double-lined drawstring hoodie with kangaroo pocket and matching tapered joggers with ribbed cuffs and zip side pockets.",
      highlights: [
        "380gsm brushed-back cotton fleece",
        "Matching hoodie & tapered jogger set",
        "Zippered jogger pockets & metal-tip drawstrings",
      ],
    },
    ar: {
      name: "ترنج شتوي ميلتون ثقيل — بيج رملي",
      subtitle: "قطن ميلتون 380 جرام · هودي + بنطلون جوجر",
      category_label: "ترنجات شتوي",
      subcategory: "ميلتون شتوي",
      description:
        "ترنج شتوي رجالي ثقيل باللون البيج الرملي مصنوع من قطن ميلتون مبطّن، يشمل هودي بكابتشو مزدوج وجيب أمامي مع بنطلون جوجر بجيوب بسحّاب.",
      highlights: [
        "قطن ميلتون شتوي ثقيل 380 جرام",
        "طقم كامل هودي + بنطلون جوجر متناسق",
        "جيوب جانبية بسحّاب وأساور مطاطية",
      ],
    },
    fr: {
      name: "Ensemble Molleton Épais — Beige Sable",
      subtitle: "Molleton gratté 380 g/m² · Sweat & jogging",
      category_label: "Ensembles Molleton",
      subcategory: "Molleton Hiver",
      description:
        "Ensemble d’hiver en molleton épais beige sable composé d’un sweat à capuche doublé à poche kangourou et d’un jogging fuselé à poches zippées.",
      highlights: [
        "Molleton de coton gratté 380 g/m²",
        "Sweat à capuche et jogging assortis",
        "Poches zippées et cordons embouts métal",
      ],
    },
    de: {
      name: "Schweres Fleece-Hoodie-Set — Sandbeige",
      subtitle: "380-gsm-Baumwollfleece · Hoodie & Jogger",
      category_label: "Fleece-Sets",
      subcategory: "Winter-Fleece",
      description:
        "Minimalistisches Winter-Fleece-Set in warmem Sandbeige aus gefüttertem Kapuzen-Hoodie mit Kängurutasche und passender Jogginghose mit Reißverschlusstaschen.",
      highlights: [
        "380-gsm angerautes Baumwollfleece",
        "Hoodie & schmal zulaufende Jogginghose",
        "Reißverschlusstaschen & Metall-Kordelenden",
      ],
    },
  },
  "cobalt-fleece-tracksuit": {
    en: {
      name: "Heavyweight Fleece Hoodie Set — Cobalt Blue",
      subtitle: "380gsm brushed cotton · Hoodie & jogger set",
      category_label: "Fleece Sets",
      subcategory: "Winter Fleece",
      description:
        "Bold cobalt-blue heavyweight winter fleece tracksuit pairing a structured pullover hoodie with matching cuffed joggers for cold-weather warmups and everyday wear.",
      highlights: [
        "380gsm brushed-back cotton fleece",
        "Matching cobalt hoodie & tapered joggers",
        "Ribbed cuffs & reinforced seam stitching",
      ],
    },
    ar: {
      name: "ترنج شتوي ميلتون ثقيل — أزرق كوبالت",
      subtitle: "قطن ميلتون 380 جرام · هودي + بنطلون جوجر",
      category_label: "ترنجات شتوي",
      subcategory: "ميلتون شتوي",
      description:
        "ترنج شتوي رجالي باللون الأزرق الكوبالت من قطن ميلتون ثقيل مبطّن يجمع بين هودي مريح وبنطلون جوجر متناسق للتدفئة اليومية والتمرين.",
      highlights: [
        "قطن ميلتون شتوي ثقيل 380 جرام",
        "هودي أزرق كوبالت مع بنطلون متناسق",
        "أساور مطاطية وخياطة مقوّاة متينة",
      ],
    },
    fr: {
      name: "Ensemble Molleton Épais — Bleu Cobalt",
      subtitle: "Molleton gratté 380 g/m² · Sweat & jogging",
      category_label: "Ensembles Molleton",
      subcategory: "Molleton Hiver",
      description:
        "Ensemble d’hiver bleu cobalt en molleton épais associant un sweat à capuche structuré et un jogging assorti pour l’échauffement et le quotidien.",
      highlights: [
        "Molleton de coton gratté 380 g/m²",
        "Sweat et jogging bleu cobalt assortis",
        "Poignets côtelés et coutures renforcées",
      ],
    },
    de: {
      name: "Schweres Fleece-Hoodie-Set — Kobaltblau",
      subtitle: "380-gsm-Baumwollfleece · Hoodie & Jogger",
      category_label: "Fleece-Sets",
      subcategory: "Winter-Fleece",
      description:
        "Kräftiges kobaltblaues Winter-Fleece-Set aus strukturiertem Pullover-Hoodie und passender Jogginghose für kalte Tage und Warm-ups.",
      highlights: [
        "380-gsm angerautes Baumwollfleece",
        "Passender Hoodie & schmale Jogginghose",
        "Rippbündchen & verstärkte Nähte",
      ],
    },
  },
  "sky-black-fleece-tracksuit": {
    en: {
      name: "Heavyweight Fleece Hoodie Set — Sky Blue & Black",
      subtitle: "380gsm brushed cotton · Two-tone winter set",
      category_label: "Fleece Sets",
      subcategory: "Winter Fleece",
      description:
        "Two-tone winter fleece set combining a soft sky-blue heavyweight pullover hoodie with jet-black cuffed fleece joggers for clean contrast and all-day warmth.",
      highlights: [
        "Two-tone sky-blue hoodie & black joggers",
        "380gsm soft brushed winter fleece",
        "Zippered jogger pockets & ribbed ankle cuffs",
      ],
    },
    ar: {
      name: "ترنج شتوي ميلتون ثقيل — سماوي × أسود",
      subtitle: "قطن ميلتون 380 جرام · طقم بلونين",
      category_label: "ترنجات شتوي",
      subcategory: "ميلتون شتوي",
      description:
        "ترنج شتوي بلونين يجمع بين هودي سماوي هادئ من الميلتون الثقيل مع بنطلون جوجر أسود فاحم لإطلالة متناسقة وتدفئة عالية.",
      highlights: [
        "هودي سماوي مع بنطلون جوجر أسود",
        "قطن ميلتون ناعم ومبطّن 380 جرام",
        "جيوب بسحّاب وأساور سفلية مطاطية",
      ],
    },
    fr: {
      name: "Ensemble Molleton Épais — Bleu Ciel & Noir",
      subtitle: "Molleton gratté 380 g/m² · Bicolore",
      category_label: "Ensembles Molleton",
      subcategory: "Molleton Hiver",
      description:
        "Ensemble bicolore d’hiver associant un sweat à capuche bleu ciel en molleton épais à un jogging noir fuselé pour un contraste net et chaleureux.",
      highlights: [
        "Sweat bleu ciel et jogging noir",
        "Molleton d’hiver gratté 380 g/m²",
        "Poches zippées et chevilles côtelées",
      ],
    },
    de: {
      name: "Schweres Fleece-Hoodie-Set — Himmelblau & Schwarz",
      subtitle: "380-gsm-Baumwollfleece · Zweifarbig",
      category_label: "Fleece-Sets",
      subcategory: "Winter-Fleece",
      description:
        "Zweifarbiges Winter-Fleece-Set aus himmelblauem schwerem Hoodie und tiefschwarzer Jogginghose für klaren Kontrast und hohe Wärme.",
      highlights: [
        "Himmelblauer Hoodie & schwarze Jogginghose",
        "Weiches 380-gsm Winter-Fleece",
        "Reißverschlusstaschen & Rippbündchen",
      ],
    },
  },
  "white-black-fleece-tracksuit": {
    en: {
      name: "Heavyweight Fleece Hoodie Set — White & Black",
      subtitle: "380gsm brushed cotton · Monochrome winter set",
      category_label: "Fleece Sets",
      subcategory: "Winter Fleece",
      description:
        "Crisp monochrome winter fleece tracksuit pairing a pure white heavyweight pullover hoodie with jet-black cuffed joggers — timeless off-duty and warmup essentials.",
      highlights: [
        "Monochrome white hoodie & black joggers",
        "380gsm brushed-back winter cotton fleece",
        "Double-lined hood & zippered jogger pockets",
      ],
    },
    ar: {
      name: "ترنج شتوي ميلتون ثقيل — أبيض × أسود",
      subtitle: "قطن ميلتون 380 جرام · طقم كلاسيكي",
      category_label: "ترنجات شتوي",
      subcategory: "ميلتون شتوي",
      description:
        "ترنج شتوي كلاسيكي يجمع بين هودي أبيض نقي ثقيل وبنطلون جوجر أسود فاحم — قطعة أساسية أنيقة ومريحة لفصل الشتاء.",
      highlights: [
        "هودي أبيض مع بنطلون جوجر أسود",
        "قطن ميلتون شتوي مبطّن 380 جرام",
        "كابتشو مزدوج وجيوب جانبية بسحّاب",
      ],
    },
    fr: {
      name: "Ensemble Molleton Épais — Blanc & Noir",
      subtitle: "Molleton gratté 380 g/m² · Monochrome",
      category_label: "Ensembles Molleton",
      subcategory: "Molleton Hiver",
      description:
        "Ensemble d’hiver monochrome associant un sweat à capuche blanc pur en molleton épais et un jogging noir fuselé, idéal au quotidien comme à l’échauffement.",
      highlights: [
        "Sweat blanc et jogging noir",
        "Molleton de coton gratté 380 g/m²",
        "Capuche doublée et poches zippées",
      ],
    },
    de: {
      name: "Schweres Fleece-Hoodie-Set — Weiß & Schwarz",
      subtitle: "380-gsm-Baumwollfleece · Monochrom",
      category_label: "Fleece-Sets",
      subcategory: "Winter-Fleece",
      description:
        "Zeitloses monochromes Winter-Fleece-Set aus reinweißem schwerem Hoodie und tiefschwarzer Jogginghose für Alltag und Training.",
      highlights: [
        "Weißer Hoodie & schwarze Jogginghose",
        "380-gsm angerautes Winter-Fleece",
        "Doppellagige Kapuze & Reißverschlusstaschen",
      ],
    },
  },
  "forest-green-backpack": {
    en: {
      name: "Forest Green Multi-Pocket Backpack — Teddy Charm",
      subtitle: "Water-repellent nylon · Multi-zip organizer",
      category_label: "School Bags",
      subcategory: "Backpacks",
      description:
        "Lightweight forest-green school backpack finished with contrast cream zippers, diagonal quick-access front pocket, lower organizer pouch, cute embroidered patch, and detachable plush teddy keychain.",
      highlights: [
        "Water-repellent lightweight nylon",
        "Diagonal + lower front zip pockets",
        "Detachable plush teddy bear keychain",
      ],
    },
    ar: {
      name: "شنطة ظهر مدرسية متعددة الجيوب — أخضر زيتي",
      subtitle: "نايلون مقاوم للماء · مع ميدالية دبدوب",
      category_label: "شنط مدارس",
      subcategory: "شنط ظهر",
      description:
        "شنطة ظهر مدرسية خفيفة باللون الأخضر الزيتي مع سحّابات كريمي متباينة وجيب أمامي مائل لسهولة الوصول وجيب سفلي منظم مع ميدالية دبدوب قابلة للفصل.",
      highlights: [
        "خامة نايلون خفيفة مقاومة للماء",
        "جيوب أمامية متعددة بسحّاب",
        "ميدالية دبدوب لطيفة قابلة للفصل",
      ],
    },
    fr: {
      name: "Sac à Dos Multi-Poches Vert Forêt — Porte-Clés Ourson",
      subtitle: "Nylon déperlant · Multi-poches zippées",
      category_label: "Sacs d’École",
      subcategory: "Sacs à Dos",
      description:
        "Sac à dos scolaire léger vert forêt à fermetures crème contrastées, poche frontale diagonale, organisateur inférieur et porte-clés ourson amovible.",
      highlights: [
        "Nylon léger déperlant",
        "Poches zippées diagonale et inférieure",
        "Porte-clés ourson en peluche amovible",
      ],
    },
    de: {
      name: "Waldgrüner Multi-Pocket-Rucksack — Teddy-Anhänger",
      subtitle: "Wasserabweisendes Nylon · Multi-Zip",
      category_label: "Schulrucksäcke",
      subcategory: "Rucksäcke",
      description:
        "Leichter waldgrüner Schulrucksack mit cremefarbenen Kontrast-Reißverschlüssen, diagonaler Fronttasche, Organizer-Fach und abnehmbarem Plüsch-Teddy.",
      highlights: [
        "Leichtes wasserabweisendes Nylon",
        "Diagonale + untere Front-Reißverschlusstaschen",
        "Abnehmbarer Plüsch-Teddy-Anhänger",
      ],
    },
  },
  "cat-dusty-rose-backpack": {
    en: {
      name: "CAT Classic School Backpack — Dusty Rose",
      subtitle: "Heavy-duty canvas · Classic round badge",
      category_label: "School Bags",
      subcategory: "Backpacks",
      description:
        "Rugged dusty-rose CAT everyday school backpack crafted from abrasion-resistant woven canvas with bold circular CAT crest, spacious main compartment, front zip pocket, and headphone port.",
      highlights: [
        "Abrasion-resistant heavy-duty woven canvas",
        "Signature circular CAT front logo",
        "Front zip pocket & padded shoulder straps",
      ],
    },
    ar: {
      name: "شنطة ظهر CAT كلاسيك — كشمير وردي",
      subtitle: "كانفاس متين · شعار CAT الدائري",
      category_label: "شنط مدارس",
      subcategory: "شنط ظهر",
      description:
        "شنطة ظهر مدرسية CAT باللون الكشمير مصنوعة من خامة كانفاس متينة مقاومة للاحتكاك مع شعار CAT الدائري وجيب أمامي واسع وأحزمة مبطّنة.",
      highlights: [
        "خامة كانفاس ثقيلة مقاومة للاحتكاك",
        "شعار CAT الدائري المميز في الأمام",
        "جيب أمامي بسحّاب وأحزمة كتف مبطّنة",
      ],
    },
    fr: {
      name: "Sac à Dos Classique CAT — Rose Poudré",
      subtitle: "Toile robuste · Écusson rond classique",
      category_label: "Sacs d’École",
      subcategory: "Sacs à Dos",
      description:
        "Sac à dos scolaire CAT rose poudré en toile tissée résistante à l’abrasion avec logo circulaire CAT, grand compartiment principal et poche frontale zippée.",
      highlights: [
        "Toile robuste résistante à l’abrasion",
        "Logo circulaire CAT signature",
        "Poche frontale zippée et bretelles rembourrées",
      ],
    },
    de: {
      name: "CAT Classic Schulrucksack — Altrosa",
      subtitle: "Robustes Canvas · Klassisches Rundlogo",
      category_label: "Schulrucksäcke",
      subcategory: "Rucksäcke",
      description:
        "Robuster altrosafarbener CAT-Schulrucksack aus abriebfestem Canvas mit rundem CAT-Logo, geräumigem Hauptfach und Reißverschluss-Fronttasche.",
      highlights: [
        "Abriebfestes Heavy-Duty-Canvas",
        "Markantes rundes CAT-Frontlogo",
        "Front-Reißverschlusstasche & gepolsterte Gurte",
      ],
    },
  },
  "cat-charcoal-backpack": {
    en: {
      name: "CAT Utility School Backpack — Charcoal & Yellow",
      subtitle: "600D ripstop · Slim utility silhouette",
      category_label: "School Bags",
      subcategory: "Backpacks",
      description:
        "Sleek charcoal-grey CAT Caterpillar backpack featuring high-contrast yellow embroidered branding, full-width horizontal zip pocket, and structured 600D utility fabric built for heavy textbooks.",
      highlights: [
        "Heavyweight 600D charcoal utility fabric",
        "Iconic yellow CAT & Caterpillar branding",
        "Structured slim profile for books & laptop",
      ],
    },
    ar: {
      name: "شنطة ظهر CAT كاتربيلر — رمادي فحمي × أصفر",
      subtitle: "خامة 600D متينة · تصميم عملي أنيق",
      category_label: "شنط مدارس",
      subcategory: "شنط ظهر",
      description:
        "شنطة ظهر CAT كاتربيلر باللون الرمادي الفحمي مع شعار أصفر بارز وجيب أمامي أفقي بعرض الشنطة وخامة 600D متينة تتحمل الكتب واللابتوب.",
      highlights: [
        "خامة 600D ثقيلة وعملية للاستخدام اليومي",
        "شعار CAT وCaterpillar الأصفر المميز",
        "تصميم متماسك مناسب للكتب واللابتوب",
      ],
    },
    fr: {
      name: "Sac à Dos Utilitaire CAT — Anthracite & Jaune",
      subtitle: "Tissu 600D · Silhouette utilitaire",
      category_label: "Sacs d’École",
      subcategory: "Sacs à Dos",
      description:
        "Sac à dos CAT Caterpillar gris anthracite rehaussé du logo jaune brodé, poche zippée horizontale pleine largeur et toile 600D conçue pour les livres lourds.",
      highlights: [
        "Toile utilitaire anthracite 600D épaisse",
        "Logo jaune CAT & Caterpillar emblématique",
        "Format structuré pour livres et ordinateur",
      ],
    },
    de: {
      name: "CAT Utility Schulrucksack — Anthrazit & Gelb",
      subtitle: "600D Ripstop · Schlanke Utility-Form",
      category_label: "Schulrucksäcke",
      subcategory: "Rucksäcke",
      description:
        "Schlanker anthrazitgrauer CAT-Caterpillar-Rucksack mit gelbem Logo, durchgehender Front-Reißverschlusstasche und robustem 600D-Gewebe.",
      highlights: [
        "Schweres 600D-Utility-Gewebe in Anthrazit",
        "Ikonisches gelbes CAT & Caterpillar Logo",
        "Strukturiertes Profil für Bücher & Laptop",
      ],
    },
  },
  "golden-star-backpack": {
    en: {
      name: "Golden Star Sport Backpack + Pouch — Black & Silver",
      subtitle: "Reflective camo · Includes detachable pencil pouch",
      category_label: "School Bags",
      subcategory: "Backpacks",
      description:
        "Sporty black-and-silver camo Golden Star school backpack with diagonal graphic stripe, oversized front pocket, side mesh pockets, and a matching clip-on silver zippered pencil pouch.",
      highlights: [
        "Includes matching clip-on pencil pouch",
        "Silver camo & diagonal Golden Star graphic",
        "Water-resistant athletic polyester shell",
      ],
    },
    ar: {
      name: "شنطة ظهر رياضية جولدن ستار + مقلمة — أسود × فضي",
      subtitle: "نقشة فضي عاكسة · تشمل مقلمة جانبية متناسقة",
      category_label: "شنط مدارس",
      subcategory: "شنط ظهر",
      description:
        "شنطة ظهر مدرسية رياضية Golden Star باللون الأسود والفضي المموّه مع شريط جرافيك مائل وجيب أمامي كبير ومقلمة فضية جانبية قابلة للفصل.",
      highlights: [
        "تشمل مقلمة جانبية متناسقة قابلة للفصل",
        "تصميم مموّه فضي مع طباعة Golden Star",
        "خامة بوليستر رياضية مقاومة للماء",
      ],
    },
    fr: {
      name: "Sac à Dos Sport Golden Star + Trousse — Noir & Argent",
      subtitle: "Camo argenté · Trousse amovible incluse",
      category_label: "Sacs d’École",
      subcategory: "Sacs à Dos",
      description:
        "Sac à dos scolaire sportif Golden Star noir et camo argenté avec bande diagonale, grande poche avant et trousse zippée argentée amovible assortie.",
      highlights: [
        "Trousse zippée amovible assortie incluse",
        "Motif camo argenté et bande Golden Star",
        "Polyester sportif résistant à l’eau",
      ],
    },
    de: {
      name: "Golden Star Sport-Rucksack + Mäppchen — Schwarz & Silber",
      subtitle: "Silber-Camo · Inkl. abnehmbarem Mäppchen",
      category_label: "Schulrucksäcke",
      subcategory: "Rucksäcke",
      description:
        "Sportlicher schwarz-silberner Camo-Schulrucksack Golden Star mit diagonalem Schriftzug, großer Fronttasche und passendem abnehmbarem Mäppchen.",
      highlights: [
        "Inklusive passendem Clip-on-Mäppchen",
        "Silber-Camo & diagonaler Golden-Star-Print",
        "Wasserabweisendes Sport-Polyester",
      ],
    },
  },
  "mens-parachute-cargo-pants": {
    en: {
      name: "Men's Woven Parachute Cargo Pants",
      subtitle: "Ripstop woven nylon · Bungee ankle cuffs",
      category_label: "Cargo Pants",
      subcategory: "Parachute Cargo",
      description:
        "Lightweight woven ripstop parachute cargo pants with articulated knee darts, bellows side cargo pockets with toggle closures, elastic bungee-cord waist, and cinchable ankle toggles.",
      highlights: [
        "3 colorways: Olive, Burgundy & Charcoal",
        "Articulated knees & bellows cargo pockets",
        "Adjustable bungee waist & ankle toggles",
      ],
    },
    ar: {
      name: "بنطلون باراشوت كارجو رجالي — ألوان متعددة",
      subtitle: "نايلون ريبستوب خفيف · أربطة سفلية",
      category_label: "بناطيل ترنج",
      subcategory: "بناطيل كارجو",
      description:
        "بنطلون باراشوت كارجو رجالي خفيف من خامة ريبستوب المقاومة للماء مع جيوب جانبية بغطاء وأربطة مطاطية قابلة للتعديل عند الخصر والكاحل.",
      highlights: [
        "متوفر بـ 3 ألوان: زيتوني، نبيتي، ورمادي فحمي",
        "جيوب كارجو جانبية وتفصيل مريح عند الركبة",
        "أربطة مطاطية قابلة للتعديل للخصر والكاحل",
      ],
    },
    fr: {
      name: "Pantalon Cargo Parachute Homme",
      subtitle: "Nylon ripstop léger · Chevilles réglables",
      category_label: "Pantalons Cargo",
      subcategory: "Cargo Parachute",
      description:
        "Pantalon cargo parachute léger en nylon ripstop avec genoux préformés, poches cargo latérales et cordons de serrage à la taille et aux chevilles.",
      highlights: [
        "3 coloris : Olive, Bordeaux & Anthracite",
        "Genoux articulés et poches cargo à soufflet",
        "Taille et chevilles ajustables par cordon",
      ],
    },
    de: {
      name: "Herren Parachute-Cargo-Hose",
      subtitle: "Leichtes Ripstop-Nylon · Kordelzug-Bündchen",
      category_label: "Cargo-Hosen",
      subcategory: "Parachute-Cargo",
      description:
        "Leichte gewebte Parachute-Cargo-Hose aus Ripstop-Nylon mit vorgeformten Knien, seitlichen Cargotaschen und verstellbarem Kordelzug an Bund und Saum.",
      highlights: [
        "3 Farben: Olivgrün, Burgunderrot & Anthrazit",
        "Vorgeformte Knie & große Cargotaschen",
        "Verstellbarer Kordelzug an Bund & Knöcheln",
      ],
    },
  },
  "womens-parachute-cargo-pants": {
    en: {
      name: "Women's Strap Parachute Cargo Pants",
      subtitle: "High-waist ripstop · Buckle cargo straps",
      category_label: "Cargo Pants",
      subcategory: "Parachute Cargo",
      description:
        "High-waisted women's woven parachute cargo pants accented with utilitarian buckle-strap thigh pockets, drawstring elastic waistband, and adjustable bungee ankle cuffs.",
      highlights: [
        "4 colorways: Olive, Charcoal, Blush & Black",
        "High-waist drawstring & buckle cargo straps",
        "Cinchable bungee ankle toggles",
      ],
    },
    ar: {
      name: "بنطلون باراشوت كارجو حريمي بأحزمة — ألوان متعددة",
      subtitle: "خصر مرتفع · جيوب كارجو بأحزمة",
      category_label: "بناطيل ترنج",
      subcategory: "بناطيل كارجو",
      description:
        "بنطلون باراشوت كارجو حريمي بخصر مرتفع مطاطي مع أحزمة كارجو جانبية أنيقة وأربطة سفلية قابلة للتعديل للتحكم في وسع الرجل.",
      highlights: [
        "متوفر بـ 4 ألوان: زيتوني، رمادي، وردي، وأسود",
        "خصر مرتفع بأربطة مع أحزمة كارجو جانبية",
        "أربطة سفلية قابلة للتضييق والتوسيع",
      ],
    },
    fr: {
      name: "Pantalon Cargo Parachute Femme à Sangles",
      subtitle: "Taille haute ripstop · Sangles à boucle",
      category_label: "Pantalons Cargo",
      subcategory: "Cargo Parachute",
      description:
        "Pantalon cargo parachute taille haute pour femme doté de poches cuisse à sangles et boucles, taille élastique à cordon et chevilles ajustables.",
      highlights: [
        "4 coloris : Olive, Anthracite, Rose & Noir",
        "Taille haute à cordon et sangles à boucle",
        "Chevilles resserrables par cordon",
      ],
    },
    de: {
      name: "Damen Parachute-Cargo-Hose mit Gurten",
      subtitle: "High-Waist Ripstop · Schnallen-Cargogurte",
      category_label: "Cargo-Hosen",
      subcategory: "Parachute-Cargo",
      description:
        "High-Waist-Parachute-Cargo-Hose für Damen mit Schnallen-Gurten an den Cargotaschen, elastischem Kordelzugbund und verstellbaren Beinabschlüssen.",
      highlights: [
        "4 Farben: Olivgrün, Anthrazit, Rosa & Schwarz",
        "High-Waist-Bund & Schnallen-Cargogurte",
        "Verstellbare Kordelzug-Knöchelbündchen",
      ],
    },
  },
  "air-max-plus-3-navy": {
    en: {
      name: "Air Max Plus III — Midnight Navy & Silver",
      subtitle: "Tuned Air cushioning · Grid mesh & TPU cage",
      category_label: "Sneakers",
      subcategory: "Tuned Air",
      description:
        "Futuristic Air Max Plus III in midnight navy with metallic silver TPU speed lines, breathable grid-pattern mesh upper, aerodynamic heel clip, and visible Tuned Air heel and forefoot units.",
      highlights: [
        "Visible heel & forefoot Tuned Air units",
        "Metallic silver aerodynamic TPU cage",
        "Breathable navy grid mesh & crisp white midsole",
      ],
    },
    ar: {
      name: "كوتشي Air Max Plus III — كحلي × فضي",
      subtitle: "توسيد Tuned Air · شبكة مسامية وهيكل TPU",
      category_label: "كوتشيات",
      subcategory: "Tuned Air",
      description:
        "كوتشي Air Max Plus III بتصميم مستقبلي باللون الكحلي الداكن مع خطوط TPU فضية لامعة وشبكة مسامية وتوسيد هوائي Tuned Air ظاهر في الكعب والمقدمة.",
      highlights: [
        "وسائد هوائية Tuned Air ظاهرة للكعب والمقدمة",
        "هيكل TPU فضي انسيابي داعم للكعب",
        "شبكة كحلي مسامية ونعل أبيض متباين",
      ],
    },
    fr: {
      name: "Air Max Plus III — Marine & Argent",
      subtitle: "Amorti Tuned Air · Mesh quadrillé & cage TPU",
      category_label: "Baskets",
      subcategory: "Tuned Air",
      description:
        "Air Max Plus III bleu marine à lignes aérodynamiques TPU argentées, empeigne en mesh respirant et unités Tuned Air visibles au talon et à l’avant-pied.",
      highlights: [
        "Unités Tuned Air visibles talon et avant-pied",
        "Cage TPU aérodynamique argent métallisé",
        "Mesh marine respirant et semelle blanche",
      ],
    },
    de: {
      name: "Air Max Plus III — Mitternachtsblau & Silber",
      subtitle: "Tuned-Air-Dämpfung · Grid-Mesh & TPU-Cage",
      category_label: "Sneaker",
      subcategory: "Tuned Air",
      description:
        "Futuristischer Air Max Plus III in Mitternachtsblau mit silbernen TPU-Linien, atmungsaktivem Grid-Mesh und sichtbaren Tuned-Air-Elementen.",
      highlights: [
        "Sichtbare Tuned-Air-Elemente vorne & hinten",
        "Aerodynamischer silberner TPU-Cage",
        "Atmungsaktives Navy-Mesh & weiße Mittelsohle",
      ],
    },
  },
  "air-max-plus-3-volt": {
    en: {
      name: "Air Max Plus III — Black & Volt Neon",
      subtitle: "Tuned Air cushioning · Stealth volt accents",
      category_label: "Sneakers",
      subcategory: "Tuned Air",
      description:
        "Stealth black Air Max Plus III energized with electric volt-green gradient mesh, volt heel cage accents, blacked-out Tuned Air midsole, and reflective grid detailing.",
      highlights: [
        "Electric volt gradient & heel cage accents",
        "Full blacked-out Tuned Air sole unit",
        "Structured TPU heel stabilizer",
      ],
    },
    ar: {
      name: "كوتشي Air Max Plus III — أسود × أخضر فسفوري",
      subtitle: "توسيد Tuned Air · تفاصيل فسفورية جريئة",
      category_label: "كوتشيات",
      subcategory: "Tuned Air",
      description:
        "كوتشي Air Max Plus III باللون الأسود مع تدرج أخضر فسفوري جريء وتفاصيل TPU مضيئة على الكعب ونعل أسود كامل بتوسيد Tuned Air.",
      highlights: [
        "تدرج أخضر فسفوري وتفاصيل كعب مميزة",
        "نعل أسود كامل بوسائد هوائية Tuned Air",
        "دعامة كعب TPU متينة وثابتة",
      ],
    },
    fr: {
      name: "Air Max Plus III — Noir & Volt",
      subtitle: "Amorti Tuned Air · Accents vert volt",
      category_label: "Baskets",
      subcategory: "Tuned Air",
      description:
        "Air Max Plus III noir dynamisé par un dégradé mesh vert volt, des touches fluo au talon et une semelle Tuned Air entièrement noire.",
      highlights: [
        "Dégradé vert volt et cage talon contrastée",
        "Semelle Tuned Air entièrement noire",
        "Renfort de talon TPU structuré",
      ],
    },
    de: {
      name: "Air Max Plus III — Schwarz & Volt-Neon",
      subtitle: "Tuned-Air-Dämpfung · Stealth-Volt-Akzente",
      category_label: "Sneaker",
      subcategory: "Tuned Air",
      description:
        "Tiefschwarzer Air Max Plus III mit neon-grünem Farbverlauf, Volt-Akzenten am Fersen-Cage und komplett schwarzer Tuned-Air-Sohle.",
      highlights: [
        "Neon-Volt-Farbverlauf & Fersen-Akzente",
        "Komplett schwarze Tuned-Air-Sohleneinheit",
        "Strukturierter TPU-Fersenstabilisator",
      ],
    },
  },
  "air-max-plus-3-black-white": {
    en: {
      name: "Air Max Plus III — Triple Black & White",
      subtitle: "Tuned Air cushioning · Monochrome essential",
      category_label: "Sneakers",
      subcategory: "Tuned Air",
      description:
        "Clean monochrome Air Max Plus III pairing an all-black leather and mesh upper with glossy tonal TPU ribs, mini white swoosh, and contrast white Tuned Air midsole.",
      highlights: [
        "Monochrome black upper & white Tuned Air midsole",
        "Glossy tonal TPU ribs & heel armor",
        "All-day responsive heel & forefoot cushioning",
      ],
    },
    ar: {
      name: "كوتشي Air Max Plus III — أسود × أبيض",
      subtitle: "توسيد Tuned Air · تصميم مونوكروم كلاسيكي",
      category_label: "كوتشيات",
      subcategory: "Tuned Air",
      description:
        "كوتشي Air Max Plus III أنيق بلون أسود كامل للجزء العلوي مع خطوط TPU لامعة ونعل أبيض متباين مزوّد بتوسيد Tuned Air للراحة طوال اليوم.",
      highlights: [
        "جزء علوي أسود أنيق مع نعل أبيض متباين",
        "خطوط TPU لامعة وحماية خلفية للكعب",
        "توسيد هوائي مريح للمشي والاستخدام اليومي",
      ],
    },
    fr: {
      name: "Air Max Plus III — Noir & Blanc",
      subtitle: "Amorti Tuned Air · Essentiel monochrome",
      category_label: "Baskets",
      subcategory: "Tuned Air",
      description:
        "Air Max Plus III monochrome associant une tige noire en cuir et mesh à des nervures TPU brillantes et une semelle intermédiaire blanche Tuned Air.",
      highlights: [
        "Tige noire épurée et semelle blanche Tuned Air",
        "Nervures TPU brillantes et renfort talon",
        "Amorti réactif tout au long de la journée",
      ],
    },
    de: {
      name: "Air Max Plus III — Schwarz & Weiß",
      subtitle: "Tuned-Air-Dämpfung · Monochromer Klassiker",
      category_label: "Sneaker",
      subcategory: "Tuned Air",
      description:
        "Klarer monochromer Air Max Plus III mit schwarzem Leder- und Mesh-Obermaterial, glänzenden TPU-Rippen und weißer Tuned-Air-Mittelsohle.",
      highlights: [
        "Schwarzes Obermaterial & weiße Tuned-Air-Sohle",
        "Glänzende TPU-Rippen & Fersen-Schutz",
        "Reaktionsfreudige Dämpfung für den ganzen Tag",
      ],
    },
  },
  "air-max-plus-3-crimson": {
    en: {
      name: "Air Max Plus III — Black, Crimson & White",
      subtitle: "Tuned Air cushioning · Bred motorsport edition",
      category_label: "Sneakers",
      subcategory: "Tuned Air",
      description:
        "High-impact black, white, and crimson-red Air Max Plus III featuring a bold red tongue, red-tinted visible Air chambers, white speed-line TPU cage, and crimson outsole tread.",
      highlights: [
        "Crimson-red tongue & tinted Tuned Air chambers",
        "Contrast white aerodynamic TPU ribs",
        "High-grip crimson & black rubber outsole",
      ],
    },
    ar: {
      name: "كوتشي Air Max Plus III — أسود × أحمر × أبيض",
      subtitle: "توسيد Tuned Air · إصدار رياضي جريء",
      category_label: "كوتشيات",
      subcategory: "Tuned Air",
      description:
        "كوتشي Air Max Plus III بألوان الأسود والأحمر القرمزي والأبيض مع لسان أحمر بارز ووسائد هوائية Tuned Air حمراء ظاهرة وخطوط TPU بيضاء.",
      highlights: [
        "لسان أحمر قرمزي ووسائد هوائية Tuned Air ملونة",
        "خطوط TPU بيضاء متباينة وانسيابية",
        "نعل مطاطي عالي الثبات باللون الأحمر والأسود",
      ],
    },
    fr: {
      name: "Air Max Plus III — Noir, Rouge & Blanc",
      subtitle: "Amorti Tuned Air · Édition Bred",
      category_label: "Baskets",
      subcategory: "Tuned Air",
      description:
        "Air Max Plus III noir, blanc et rouge carmin dotée d’une languette rouge vive, de bulles Tuned Air teintées rouges et d’une cage TPU blanche.",
      highlights: [
        "Languette rouge et unités Tuned Air teintées",
        "Nervures TPU blanches aérodynamiques",
        "Semelle extérieure adhérente rouge et noire",
      ],
    },
    de: {
      name: "Air Max Plus III — Schwarz, Karmesinrot & Weiß",
      subtitle: "Tuned-Air-Dämpfung · Bred Edition",
      category_label: "Sneaker",
      subcategory: "Tuned Air",
      description:
        "Markanter Air Max Plus III in Schwarz, Weiß und Karmesinrot mit roter Zunge, rot getönten Tuned-Air-Kammern und weißem TPU-Cage.",
      highlights: [
        "Rote Zunge & rot getönte Tuned-Air-Kammern",
        "Kontrastreiche weiße TPU-Speedlines",
        "Griffige Gummi-Außensohle in Rot & Schwarz",
      ],
    },
  },
  "adidas-trefoil-fleece-tracksuit": {
    en: {
      name: "Adidas Trefoil Fleece Tracksuit — Jet Black",
      subtitle: "Brushed cotton fleece · Hoodie & cuffed joggers",
      category_label: "Fleece Sets",
      subcategory: "Winter Fleece",
      description:
        "Iconic jet-black Adidas Originals Trefoil fleece tracksuit featuring a heavyweight pullover hoodie with bold white chest Trefoil print and matching tapered fleece joggers.",
      highlights: [
        "Heavyweight brushed cotton-blend fleece",
        "Iconic white Trefoil chest & hip branding",
        "Kangaroo pocket & tapered ribbed cuffs",
      ],
    },
    ar: {
      name: "ترنج أديداس تريفويل ميلتون شتوي — أسود فاحم",
      subtitle: "قطن ميلتون ثقيل · هودي + بنطلون جوجر",
      category_label: "ترنجات شتوي",
      subcategory: "ميلتون شتوي",
      description:
        "ترنج أديداس أوريجينالز باللون الأسود الفاحم مع شعار تريفويل أبيض بارز على الصدر والبنطلون، مصنوع من قطن ميلتون شتوي مبطّن ودافئ.",
      highlights: [
        "قطن ميلتون شتوي ثقيل ومبطّن من الداخل",
        "شعار Adidas Trefoil الأبيض الأيقوني",
        "جيب أمامي وأساور مطاطية محكمة",
      ],
    },
    fr: {
      name: "Survêtement Molleton Adidas Trefoil — Noir Intense",
      subtitle: "Molleton gratté · Sweat & jogging",
      category_label: "Ensembles Molleton",
      subcategory: "Molleton Hiver",
      description:
        "Survêtement Adidas Originals noir intense composé d’un sweat à capuche à grand logo Trèfle blanc et d’un jogging fuselé assorti.",
      highlights: [
        "Molleton de coton épais et chaud",
        "Logo Adidas Trefoil blanc emblématique",
        "Poche kangourou et chevilles côtelées",
      ],
    },
    de: {
      name: "Adidas Trefoil Fleece-Trainingsanzug — Tiefschwarz",
      subtitle: "Angerautes Baumwollfleece · Hoodie & Jogger",
      category_label: "Fleece-Sets",
      subcategory: "Winter-Fleece",
      description:
        "Ikonischer tiefschwarzer Adidas Originals Trefoil Fleece-Trainingsanzug mit weißem Brust-Trefoil-Print und passender Jogginghose.",
      highlights: [
        "Schweres angerautes Baumwollfleece",
        "Ikonisches weißes Trefoil-Logo",
        "Kängurutasche & Rippbündchen",
      ],
    },
  },
  "white-mesh-running-sneakers": {
    en: {
      name: "Essential Mesh Running Sneakers — Pure White",
      subtitle: "Lightweight EVA midsole · Breathable mesh",
      category_label: "Sneakers",
      subcategory: "Running",
      description:
        "Clean pure-white everyday running and gym sneakers built with breathable open-mesh panels, tonal synthetic overlays, cushioned charcoal collar lining, and featherlight sculpted EVA midsole.",
      highlights: [
        "Breathable open-mesh & tonal overlays",
        "Featherlight cushioned EVA midsole",
        "Padded charcoal collar & heel pull tab",
      ],
    },
    ar: {
      name: "كوتشي جري شبكي خفيف — أبيض نقي",
      subtitle: "نعل EVA خفيف · شبكة مسامية للتهوية",
      category_label: "كوتشيات",
      subcategory: "جري",
      description:
        "كوتشي جري وتمرين يومي باللون الأبيض النقي مع شبكة مسامية للتهوية وبطانة كاحل ناعمة ونعل EVA فائق الخفة.",
      highlights: [
        "شبكة مسامية عالية التهوية",
        "نعل EVA خفيف ومريح للمشي والجري",
        "بطانة كاحل ناعمة وعروة سحب خلفية",
      ],
    },
    fr: {
      name: "Baskets Running Mesh — Blanc Pur",
      subtitle: "Semelle EVA légère · Mesh respirant",
      category_label: "Baskets",
      subcategory: "Running",
      description:
        "Baskets de running blanc pur pour le sport et le quotidien, dotées de panneaux mesh respirants et d’une semelle EVA ultra-légère.",
      highlights: [
        "Mesh respirant et renforts ton sur ton",
        "Semelle intermédiaire EVA ultra-légère",
        "Col matelassé anthracite et languette talon",
      ],
    },
    de: {
      name: "Essential Mesh-Laufschuhe — Reinweiß",
      subtitle: "Leichte EVA-Sohle · Atmungsaktives Mesh",
      category_label: "Sneaker",
      subcategory: "Running",
      description:
        "Reinweiße Alltags- und Laufschuhe mit atmungsaktivem Mesh, gepolstertem Anthrazit-Kragen und federleichter EVA-Mittelsohle.",
      highlights: [
        "Atmungsaktives Mesh & tonale Overlays",
        "Federleichte gedämpfte EVA-Mittelsohle",
        "Gepolsterter Schaft & Fersenschlaufe",
      ],
    },
  },
  "camo-sport-clogs": {
    en: {
      name: "LiteRide Camo Recovery Clogs — Slate & Black",
      subtitle: "Perforated foam · Pivoting heel strap",
      category_label: "Sneakers",
      subcategory: "Sport Clogs",
      description:
        "Ultra-lightweight post-workout recovery clogs in slate-blue and charcoal camouflage featuring breathable 360-degree perforated uppers, massaging footbed nubs, and a pivoting heel strap.",
      highlights: [
        "360° breathable perforated foam upper",
        "Cushioned recovery footbed & pivoting strap",
        "Waterproof, quick-rinse post-gym comfort",
      ],
    },
    ar: {
      name: "كروكس رياضي مموّه لايت رايد — رمادي × أسود",
      subtitle: "فوم مخرّم للتهوية · حزام خلفي متحرك",
      category_label: "كوتشيات",
      subcategory: "كروكس رياضي",
      description:
        "كروكس رياضي فائق الخفة بنقشة مموّهة رمادي وأسود مع فتحات تهوية 360 درجة ونعل داخلي مريح وحزام خلفي متحرك ومقاوم للماء.",
      highlights: [
        "تهوية 360 درجة وخامة فوم فائقة الخفة",
        "فرش داخلي مريح وحزام خلفي متحرك",
        "مقاوم للماء وسهل التنظيف بعد التمرين",
      ],
    },
    fr: {
      name: "Sabots Sport Camo LiteRide — Ardoise & Noir",
      subtitle: "Mousse perforée · Bride talon pivotante",
      category_label: "Baskets",
      subcategory: "Sabots Sport",
      description:
        "Sabots de récupération ultra-légers camouflage ardoise et noir avec dessus perforé respirant, semelle massante et bride pivotante.",
      highlights: [
        "Mousse perforée respirante à 360°",
        "Semelle confort et bride pivotante",
        "Imperméable et facile à rincer",
      ],
    },
    de: {
      name: "LiteRide Camo Recovery-Clogs — Schiefer & Schwarz",
      subtitle: "Perforierter Schaum · Klappbarer Fersenriemen",
      category_label: "Sneaker",
      subcategory: "Sport-Clogs",
      description:
        "Ultraleichte Recovery-Clogs in Schiefer-Schwarz-Camo mit 360°-Belüftung, gedämpftem Fußbett und schwenkbarem Fersenriemen.",
      highlights: [
        "360° atmungsaktiver perforierter Schaum",
        "Gedämpftes Fußbett & schwenkbarer Riemen",
        "Wasserfest und leicht abzuspülen",
      ],
    },
  },
  "grey-camo-polo-tracksuit": {
    en: {
      name: "Summer Camo Polo Tracksuit — Grey & Light Grey",
      subtitle: "Breathable piqué polo · Matching summer joggers",
      category_label: "Tracksuits",
      subcategory: "Summer Sets",
      description:
        "Two-piece summer athletic set pairing a short-sleeve grey micro-camo polo with crisp white contrast collar and cuffs alongside lightweight light-grey drawstring joggers.",
      highlights: [
        "Breathable summer micro-camo piqué polo",
        "Crisp white contrast collar & sleeve trim",
        "Lightweight light-grey drawstring joggers",
      ],
    },
    ar: {
      name: "ترنج صيفي بولو مموّه — رمادي × رمادي فاتح",
      subtitle: "تيشيرت بولو بيكيه · بنطلون صيفي خفيف",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات صيفي",
      description:
        "ترنج صيفي قطعتين يجمع بين تيشيرت بولو رمادي بنقشة ميكرو كامو مع ياقة بيضاء أنيقة وبنطلون جوجر رمادي فاتح خفيف.",
      highlights: [
        "تيشيرت بولو بيكيه صيفي مسامي",
        "ياقة وأكمام بيضاء متباينة أنيقة",
        "بنطلون جوجر رمادي فاتح خفيف",
      ],
    },
    fr: {
      name: "Ensemble Polo Été Camo — Gris & Gris Clair",
      subtitle: "Polo piqué respirant · Jogging léger",
      category_label: "Survêtements",
      subcategory: "Ensembles Été",
      description:
        "Ensemble d’été 2 pièces associant un polo micro-camo gris à col blanc contrasté et un jogging léger gris clair à cordon.",
      highlights: [
        "Polo piqué micro-camo respirant",
        "Col et bordures de manches blancs",
        "Jogging léger gris clair à cordon",
      ],
    },
    de: {
      name: "Sommer Camo-Polo-Trainingsanzug — Grau & Hellgrau",
      subtitle: "Atmungsaktives Piqué-Polo · Leichte Jogginghose",
      category_label: "Trainingsanzüge",
      subcategory: "Sommer-Sets",
      description:
        "Zweiteiliges Sommer-Set aus grauem Mikro-Camo-Poloshirt mit weißem Kragen und leichter hellgrauer Jogginghose.",
      highlights: [
        "Atmungsaktives Sommer-Piqué-Poloshirt",
        "Weißer Kontrastkragen & Ärmelabschlüsse",
        "Leichte hellgraue Jogginghose",
      ],
    },
  },
  "burgundy-camo-polo-tracksuit": {
    en: {
      name: "Summer Camo Polo Tracksuit — Burgundy & Black",
      subtitle: "Breathable piqué polo · Matching black joggers",
      category_label: "Tracksuits",
      subcategory: "Summer Sets",
      description:
        "Two-piece summer tracksuit pairing a burgundy micro-camo short-sleeve polo with crisp white collar and sleek jet-black lightweight joggers for warm-weather comfort.",
      highlights: [
        "Burgundy micro-camo breathable polo",
        "Crisp white collar & embroidered chest crest",
        "Lightweight jet-black tapered joggers",
      ],
    },
    ar: {
      name: "ترنج صيفي بولو مموّه — نبيتي × أسود",
      subtitle: "تيشيرت بولو بيكيه · بنطلون أسود خفيف",
      category_label: "ترنجات رياضية",
      subcategory: "ترنجات صيفي",
      description:
        "ترنج صيفي قطعتين يجمع بين تيشيرت بولو نبيتي بنقشة ميكرو كامو مع ياقة بيضاء وبنطلون جوجر أسود خفيف ومريح للصيف.",
      highlights: [
        "تيشيرت بولو نبيتي مسامي للصيف",
        "ياقة بيضاء وشعار مطرّز على الصدر",
        "بنطلون جوجر أسود فاحم خفيف",
      ],
    },
    fr: {
      name: "Ensemble Polo Été Camo — Bordeaux & Noir",
      subtitle: "Polo piqué respirant · Jogging noir léger",
      category_label: "Survêtements",
      subcategory: "Ensembles Été",
      description:
        "Ensemble d’été 2 pièces associant un polo micro-camo bordeaux à col blanc et un jogging noir léger fuselé.",
      highlights: [
        "Polo bordeaux micro-camo respirant",
        "Col blanc et écusson brodé poitrine",
        "Jogging fuselé noir léger",
      ],
    },
    de: {
      name: "Sommer Camo-Polo-Trainingsanzug — Burgunder & Schwarz",
      subtitle: "Atmungsaktives Piqué-Polo · Schwarze Jogginghose",
      category_label: "Trainingsanzüge",
      subcategory: "Sommer-Sets",
      description:
        "Zweiteiliges Sommer-Set aus burgunderrotem Mikro-Camo-Poloshirt mit weißem Kragen und leichter schwarzer Jogginghose.",
      highlights: [
        "Atmungsaktives burgunderrotes Camo-Polo",
        "Weißer Kragen & gesticktes Brustemblem",
        "Leichte schwarze schmale Jogginghose",
      ],
    },
  },
  "matte-white-shaker-bottle": {
    en: {
      name: "Matte White Gym Shaker Bottle — 700ml",
      subtitle: "BPA-free · Leak-proof flip cap & measurement scale",
      category_label: "School Bags",
      subcategory: "Accessories",
      description:
        "Minimalist matte-white 700ml gym shaker bottle with embossed ml/oz volume markings, integrated carry loop, and leak-proof snap-lock flip spout for smooth mixing anywhere.",
      highlights: [
        "700ml / 24oz embossed measurement scale",
        "Leak-proof snap-lock flip cap & carry loop",
        "BPA-free, odor-resistant & dishwasher safe",
      ],
    },
    ar: {
      name: "شيكر جيم أبيض مطفي — 700 مل",
      subtitle: "خالي من BPA · غطاء محكم ضد التسريب",
      category_label: "شنط مدارس",
      subcategory: "إكسسوارات",
      description:
        "شيكر رياضي أبيض مطفي بسعة 700 مل مع تدريج قياس بارز وحلقة حمل مدمجة وغطاء محكم الإغلاق مانع للتسريب.",
      highlights: [
        "سعة 700 مل مع تدريج قياس واضح",
        "غطاء محكم مانع للتسريب مع حلقة حمل",
        "آمن صحياً وخالي من BPA ومقاوم للروائح",
      ],
    },
    fr: {
      name: "Shaker de Sport Blanc Mat — 700 ml",
      subtitle: "Sans BPA · Bouchon étanche & graduations",
      category_label: "Sacs d’École",
      subcategory: "Accessoires",
      description:
        "Shaker de sport blanc mat minimaliste de 700 ml avec graduations en relief, boucle de transport intégrée et bouchon étanche.",
      highlights: [
        "Graduations 700 ml / 24 oz en relief",
        "Bouchon clapet étanche et boucle de transport",
        "Sans BPA, anti-odeurs et passe au lave-vaisselle",
      ],
    },
    de: {
      name: "Matte Weiße Gym-Shaker-Flasche — 700 ml",
      subtitle: "BPA-frei · Auslaufsicherer Klappdeckel",
      category_label: "Schulrucksäcke",
      subcategory: "Zubehör",
      description:
        "Minimalistischer matt-weißer 700-ml-Gym-Shaker mit geprägter Skala, Trageschlaufe und auslaufsicherem Klappverschluss.",
      highlights: [
        "700 ml / 24 oz geprägte Messskala",
        "Auslaufsicherer Verschluss & Trageschlaufe",
        "BPA-frei, geruchsresistent & spülmaschinenfest",
      ],
    },
  },
  "cougar-active-skates-black-mint": {
    en: {
      name: "Cougar Active Inline Skates — Black, White & Mint",
      subtitle: "Aluminum frame · Dual micro-buckles & PU wheels",
      category_label: "Skates",
      subcategory: "Inline Skates",
      description:
        "Hard-boot Cougar Active urban inline skates in matte black with crisp white dual ratchet buckles, CNC aluminum frame, mint-hub high-rebound PU wheels, and ABEC-7 speed bearings.",
      highlights: [
        "Hard-shell vented boot with dual micro-buckles",
        "CNC white aluminum frame & ABEC-7 bearings",
        "High-rebound 80mm PU wheels with mint hubs",
      ],
    },
    ar: {
      name: "اسكيت كوجر أكتيف احترافي — أسود × أبيض × مينت",
      subtitle: "شاسيه ألمنيوم CNC · إبزيمان محكمان وعجلات PU",
      category_label: "اسكيت",
      subcategory: "اسكيت احترافي",
      description:
        "حذاء اسكيت Cougar Active بهيكل صلب متين باللون الأسود مع إبزيمين أبيضين وشاسيه ألمنيوم CNC وعجلات PU مرنة ورمان بلي ABEC-7 سلس وسريع.",
      highlights: [
        "هيكل صلب بفتحات تهوية وإبزيمين محكمين",
        "شاسيه ألمنيوم CNC أبيض ورمان بلي ABEC-7",
        "عجلات PU عالية الثبات مقاس 80 مم",
      ],
    },
    fr: {
      name: "Rollers Cougar Active — Noir, Blanc & Menthe",
      subtitle: "Platine aluminium · Doubles boucles & roues PU",
      category_label: "Rollers",
      subcategory: "Rollers Inline",
      description:
        "Rollers urbains Cougar Active à coque rigide noire, doubles boucles micrométriques blanches, platine aluminium CNC et roulements ABEC-7.",
      highlights: [
        "Coque rigide ventilée et doubles boucles",
        "Platine aluminium CNC blanche et ABEC-7",
        "Roues PU 80 mm haut rebond à noyau menthe",
      ],
    },
    de: {
      name: "Cougar Active Inlineskates — Schwarz, Weiß & Mint",
      subtitle: "Aluminiumschiene · Doppel-Schnallen & PU-Rollen",
      category_label: "Inlineskates",
      subcategory: "Inlineskates",
      description:
        "Urbane Cougar Active Hartschalen-Inlineskates in Schwarz mit weißen Ratschenschnallen, CNC-Aluminiumschiene und ABEC-7-Kugellagern.",
      highlights: [
        "Belüftete Hartschale mit Doppel-Mikroschnallen",
        "Weiße CNC-Aluminiumschiene & ABEC-7-Lager",
        "80-mm-PU-Rollen mit Mint-Felge",
      ],
    },
  },
  "cougar-future-skates-cyan": {
    en: {
      name: "Cougar Future Inline Skates — Cyan & Yellow",
      subtitle: "Adjustable fit · Rear heel brake & ABEC-7",
      category_label: "Skates",
      subcategory: "Inline Skates",
      description:
        "Vibrant cyan-blue Cougar Future inline skates with neon yellow laces, comic-graphic padded inner cuff, locking memory buckles, matching cyan frame, and detachable rear heel brake.",
      highlights: [
        "Vibrant cyan hard-shell boot & yellow laces",
        "Dual locking buckles + detachable heel brake",
        "Smooth-rolling translucent cyan PU wheels",
      ],
    },
    ar: {
      name: "اسكيت كوجر فيوتشر — سماوي × أصفر",
      subtitle: "مقاس قابل للتعديل · فرامل خلفية وABEC-7",
      category_label: "اسكيت",
      subcategory: "اسكيت احترافي",
      description:
        "حذاء اسكيت Cougar Future باللون السماوي الجذاب مع أربطة صفراء وبطانة داخلية مريحة وإبزيمين أمان وفرامل خلفية قابلة للفك.",
      highlights: [
        "هيكل صلب سماوي جذاب مع أربطة صفراء",
        "إبزيما أمان مزدوجان + فرامل خلفية",
        "عجلات PU سماوي شفافة سلسة الحركة",
      ],
    },
    fr: {
      name: "Rollers Cougar Future — Cyan & Jaune",
      subtitle: "Taille réglable · Frein arrière & ABEC-7",
      category_label: "Rollers",
      subcategory: "Rollers Inline",
      description:
        "Rollers Cougar Future bleu cyan à lacets jaunes, chausson rembourré confortable, doubles boucles de serrage et frein talon amovible.",
      highlights: [
        "Coque rigide cyan vif et lacets jaunes",
        "Doubles boucles verrouillables + frein arrière",
        "Roues PU cyan translucides fluides",
      ],
    },
    de: {
      name: "Cougar Future Inlineskates — Cyan & Gelb",
      subtitle: "Größenverstellbar · Fersenbremse & ABEC-7",
      category_label: "Inlineskates",
      subcategory: "Inlineskates",
      description:
        "Leuchtend cyanblaue Cougar Future Inlineskates mit gelben Schnürsenkeln, gepolstertem Innenschuh, Doppelschnallen und abnehmbarer Fersenbremse.",
      highlights: [
        "Robuste Cyan-Hartschale & gelbe Schnürsenkel",
        "Doppel-Sicherheitsschnallen + Fersenbremse",
        "Leichtlaufende transparente Cyan-PU-Rollen",
      ],
    },
  },
  "cougar-sgs-pro-skates-black": {
    en: {
      name: "Cougar SGS Pro Inline Skates — Stealth Black & Mint",
      subtitle: "87.5mm speed wheels · CNC black alloy frame",
      category_label: "Skates",
      subcategory: "Freeskate",
      description:
        "Pro-grade Cougar SGS freeskates in stealth matte black with mint graphic accents, oversized 87.5mm high-speed PU wheels, rigid CNC black aluminum frame, and shock-absorbing heel pad.",
      highlights: [
        "Pro CNC black aluminum frame (87.5mm setup)",
        "Shock-absorbing heel & replaceable side slider",
        "Triple-lock cuff buckle, 45° ratchet & laces",
      ],
    },
    ar: {
      name: "اسكيت كوجر SGS برو احترافي — أسود × مينت",
      subtitle: "عجلات سرعة 87.5 مم · شاسيه ألمنيوم أسود CNC",
      category_label: "اسكيت",
      subcategory: "فري اسكيت",
      description:
        "اسكيت فري ستايل احترافي Cougar SGS باللون الأسود المطفي مع تفاصيل مينت، مزوّد بشاسيه ألمنيوم CNC أسود وعجلات سرعة 87.5 مم ورمان بلي ABEC-9.",
      highlights: [
        "شاسيه ألمنيوم CNC أسود احترافي لعجلات 87.5 مم",
        "كعب ممتص للصدمات وواقي جانبي قابل للتبديل",
        "إغلاق ثلاثي محكم للثبات والأمان",
      ],
    },
    fr: {
      name: "Rollers Freeskate Cougar SGS Pro — Noir & Menthe",
      subtitle: "Roues 87,5 mm · Platine alliage CNC noire",
      category_label: "Rollers",
      subcategory: "Freeskate",
      description:
        "Rollers freeskate Cougar SGS Pro noir mat à détails menthe, platine aluminium CNC noire rigide, roues rapides 87,5 mm et amortisseur de talon.",
      highlights: [
        "Platine aluminium CNC noire pro (87,5 mm)",
        "Amortisseur talon et slider latéral remplaçable",
        "Triple serrage boucle, sangle 45° et lacets",
      ],
    },
    de: {
      name: "Cougar SGS Pro Inlineskates — Schwarz & Mint",
      subtitle: "87,5-mm-Speedrollen · Schwarze CNC-Aluschiene",
      category_label: "Inlineskates",
      subcategory: "Freeskate",
      description:
        "Profi-Freeskates Cougar SGS in Mattschwarz mit Mint-Akzenten, steifer schwarzer CNC-Aluminiumschiene, 87,5-mm-PU-Rollen und Fersendämpfung.",
      highlights: [
        "Profi CNC-Aluminiumschiene (87,5-mm-Setup)",
        "Stoßdämpfende Ferse & austauschbarer Slider",
        "Dreifach-Verschluss: Schnalle, 45°-Ratsche & Schnürung",
      ],
    },
  },
  "mountain-bike-26-black-lime": {
    en: {
      name: '26" 21-Speed Mountain Bike — Matte Black & Lime',
      subtitle: "21-speed SunRun drivetrain · Front suspension · Dual disc brakes",
      category_label: "Bikes",
      subcategory: "Mountain Bikes",
      description:
        'Built for trails, city streets, and weekend climbs, this 26" mountain bike pairs a matte black steel frame with neon lime accents, a front suspension fork, front and rear mechanical disc brakes, and a crisp 21-speed SunRun drivetrain.',
      highlights: [
        "21-speed SunRun Scarus 3x7 drivetrain",
        "Front suspension fork & mechanical disc brakes",
        '26" all-terrain knobby tires with front mudguard',
      ],
    },
    ar: {
      name: "دراجة جبلية مقاس 26 بوصة 21 سرعة — أسود مطفي وليموني",
      subtitle: "21 سرعة SunRun · مساعد أمامي · فرامل ديسك أمامية وخلفية",
      category_label: "دراجات",
      subcategory: "دراجات جبلية",
      description:
        "مصممة للطرق الوعرة وشوارع المدينة والرحلات، تجمع هذه الدراجة الجبلية مقاس 26 بوصة بين هيكل متين باللون الأسود المطفي مع لمسات ليموني نيون، مساعد أمامي لامتصاص الصدمات، فرامل ديسك أمامية وخلفية، ونظام تروس SunRun بـ 21 سرعة.",
      highlights: [
        "نظام تروس SunRun Scarus بـ 21 سرعة (3×7)",
        "مساعد أمامي قوي وفرامل ديسك ميكانيكية أمامية وخلفية",
        "إطارات جبلية عريضة مقاس 26 بوصة مع رفرف أمامي",
      ],
    },
    fr: {
      name: 'VTT 26" 21 Vitesses — Noir Mat & Citron Vert',
      subtitle: "Transmission SunRun 21 vitesses · Suspension avant · Freins à disque",
      category_label: "Vélos",
      subcategory: "VTT",
      description:
        'Conçu pour les sentiers, la ville et les sorties du week-end, ce VTT 26" associe un cadre noir mat aux accents citron vert, une fourche suspendue, des freins à disque mécaniques avant/arrière et une transmission SunRun 21 vitesses.',
      highlights: [
        "Transmission SunRun Scarus 21 vitesses (3x7)",
        "Fourche suspendue et freins à disque mécaniques",
        'Pneus tout-terrain 26" avec garde-boue avant',
      ],
    },
    de: {
      name: '26" 21-Gang Mountainbike — Mattschwarz & Limette',
      subtitle: "21-Gang SunRun Schaltung · Federgabel · Scheibenbremsen",
      category_label: "Fahrräder",
      subcategory: "Mountainbikes",
      description:
        'Gebaut für Trails, Stadtstraßen und Wochenendtouren: Dieses 26"-Mountainbike kombiniert einen mattschwarzen Rahmen mit Limetten-Akzenten, Federgabel, mechanischen Scheibenbremsen vorne und hinten sowie einer 21-Gang SunRun Schaltung.',
      highlights: [
        "21-Gang SunRun Scarus 3x7 Schaltung",
        "Federgabel vorne & mechanische Scheibenbremsen",
        '26"-Geländereifen mit Front-Schutzblech',
      ],
    },
  },
};

export const REVIEW_TRANSLATIONS: Record<
  string,
  LocalizedMap<ReviewTranslationFields>
> = {
  "review-1": {
    en: {
      role: "Verified buyer",
      quote:
        "“The charcoal hooded tracksuit fits clean, blocks the wind on early runs, and still looks sharp after months of washing.”",
      product_name: "Charcoal 3-Stripe Hooded Tracksuit",
    },
    ar: {
      role: "مشتري موثّق",
      quote:
        "«الترنج الفحمي بكابتشو مقاسه مضبوط جداً، بيصد الهواء في التمارين الصباحية وما زال بنفس شكله بعد شهور من الغسيل.»",
      product_name: "ترنج فحمي بكابتشو 3 خطوط",
    },
    fr: {
      role: "Acheteur vérifié",
      quote:
        "« Le survêtement anthracite coupe-vent taille parfaitement, protège du vent et garde sa tenue lavage après lavage. »",
      product_name: "Survêtement Capuche Anthracite 3 Bandes",
    },
    de: {
      role: "Verifizierter Käufer",
      quote:
        "„Der anthrazitfarbene Windbreaker-Trainingsanzug sitzt perfekt, hält den Wind ab und sieht auch nach Monaten wie neu aus.“",
      product_name: "Anthrazit 3-Streifen Trainingsanzug",
    },
  },
  "review-2": {
    en: {
      role: "Verified buyer",
      quote:
        "“The Air Max Plus III cushioning feels unreal all day. Crimson colorway pops in person and the delivery to Cairo took two days.”",
      product_name: "Air Max Plus III — Crimson & Black",
    },
    ar: {
      role: "مشتري موثّق",
      quote:
        "«توسيد كوتشي Air Max Plus III مريح جداً طول اليوم. اللون الأحمر القرمزي تحفة على الطبيعة والتوصيل للقاهرة وصل في يومين.»",
      product_name: "كوتشي Air Max Plus III — أحمر وأسود",
    },
    fr: {
      role: "Acheteur vérifié",
      quote:
        "« L’amorti des Air Max Plus III est incroyable toute la journée. Le coloris rouge carmin rend encore mieux en vrai. »",
      product_name: "Air Max Plus III — Carmin & Noir",
    },
    de: {
      role: "Verifizierter Käufer",
      quote:
        "„Die Dämpfung der Air Max Plus III ist den ganzen Tag über fantastisch. Das Karmesinrot sieht in echt noch besser aus.“",
      product_name: "Air Max Plus III — Karmesinrot & Schwarz",
    },
  },
  "review-3": {
    en: {
      role: "Verified buyer",
      quote:
        "“Cougar inline skates roll super smooth on asphalt. The hard boot locks your ankle in and the CNC aluminum frame feels rock solid.”",
      product_name: "Cougar Active Inline Skates — Black & Mint",
    },
    ar: {
      role: "مشتري موثّق",
      quote:
        "«اسكيت Cougar بيجري بسلاسة رائعة على الأسفلت. الهيكل الصلب ثابت جداً على الكاحل وشاسيه الألمنيوم CNC قوي ومتين.»",
      product_name: "اسكيت Cougar Active — أسود ومينت",
    },
    fr: {
      role: "Acheteur vérifié",
      quote:
        "« Les rollers Cougar glissent super bien sur l’asphalte. La coque rigide maintient parfaitement la cheville et la platine CNC est ultra solide. »",
      product_name: "Rollers Cougar Active — Noir & Menthe",
    },
    de: {
      role: "Verifizierter Käufer",
      quote:
        "„Die Cougar Inlineskates rollen butterweich auf Asphalt. Die Hartschale stützt perfekt und die CNC-Aluschiene ist extrem stabil.“",
      product_name: "Cougar Active Inlineskates — Schwarz & Mint",
    },
  },
  "review-4": {
    en: {
      role: "Verified buyer",
      quote:
        "“The heavyweight fleece set is what I live in all winter. Thick 380gsm cotton inside, great fit, and zero pilling after washes.”",
      product_name: "Adidas Trefoil Fleece Tracksuit — Charcoal",
    },
    ar: {
      role: "مشتري موثّق",
      quote:
        "«الترنج الميلتون الشتوي الثقيل 380 جرام هو لبسي الأساسي طول الشتاء. ناعم ودافي جداً من الداخل ومن غير أي وبرة بعد الغسيل.»",
      product_name: "ترنج أديداس تريفويل ميلتون — فحمي",
    },
    fr: {
      role: "Acheteur vérifié",
      quote:
        "« Cet ensemble en molleton épais 380 g/m² est parfait tout l’hiver. Doux à l’intérieur, coupe impeccable et aucun boulochage. »",
      product_name: "Ensemble Molleton Adidas Trefoil — Anthracite",
    },
    de: {
      role: "Verifizierter Käufer",
      quote:
        "„Das schwere 380-gsm-Fleece-Set trage ich den ganzen Winter. Innen flauschig warm, top Schnitt und kein Pilling nach dem Waschen.“",
      product_name: "Adidas Trefoil Fleece-Anzug — Anthrazit",
    },
  },
  "review-5": {
    en: {
      role: "Verified buyer",
      quote:
        "“Picked up the 26\" mountain bike from the Kafr El-Sheikh branch — smooth 21-speed shifting, strong disc brakes, and awesome black & lime finish.”",
      product_name: '26" 21-Speed Mountain Bike — Matte Black & Lime',
    },
    ar: {
      role: "مشتري موثّق",
      quote:
        "«اشتريت الدراجة الجبلية مقاس 26 من فرع كفر الشيخ — نقل السرعات الـ 21 سلس جداً وفرامل الديسك قوية وتصميم الأسود والليموني ممتاز.»",
      product_name: "دراجة جبلية مقاس 26 بوصة 21 سرعة — أسود وليموني",
    },
    fr: {
      role: "Acheteur vérifié",
      quote:
        "« Acheté le VTT 26\" en boutique à Kafr El-Sheikh — 21 vitesses fluides, freins à disque puissants et superbe finition noir mat et citron vert. »",
      product_name: 'VTT 26" 21 Vitesses — Noir Mat & Citron Vert',
    },
    de: {
      role: "Verifizierter Käufer",
      quote:
        "„Das 26\"-Mountainbike in der Filiale in Kafr El-Sheikh geholt — saubere 21-Gang-Schaltung, starke Scheibenbremsen und starker Look.“",
      product_name: '26" 21-Gang Mountainbike — Mattschwarz & Limette',
    },
  },
};

export const JOURNAL_TRANSLATIONS: Record<
  string,
  LocalizedMap<JournalTranslationFields>
> = {
  "how-much-protein-do-you-really-need": {
    en: {
      title: "HOW MUCH PROTEIN DO YOU REALLY NEED?",
      category: "FUEL",
      read_time: "4 min read",
      excerpt:
        "Most advice either sells you four scoops a day or quotes a sedentary minimum from 1980. Here is what the actual numbers say.",
      pull_quote:
        "Hit 1.6 to 2.2 grams per kilogram of bodyweight across the day, and the timing details fade into the background.",
      short_version:
        "Aim for 1.6–2.2 g of protein per kg of bodyweight per day, spread over 3–4 meals of 25–40 g each.",
    },
    ar: {
      title: "كم جراماً من البروتين تحتاجه فعلاً؟",
      category: "المكملات",
      read_time: "4 دقائق قراءة",
      excerpt:
        "معظم النصائح إما تدفعك لأربع حصص يومياً أو تقتبس حداً أدنى قديماً. إليك ما تقوله الأرقام العلمية الفعلية.",
      pull_quote:
        "استهدف من 1.6 إلى 2.2 جرام بروتين لكل كجم من وزن جسمك يومياً، وستصبح تفاصيل التوقيت ثانوية.",
      short_version:
        "استهدف 1.6–2.2 جم بروتين لكل كجم من وزن الجسم يومياً، موزعة على 3–4 وجبات.",
    },
    fr: {
      title: "COMBIEN DE PROTÉINES VOUS FAUT-IL VRAIMENT ?",
      category: "NUTRITION",
      read_time: "4 min de lecture",
      excerpt:
        "Entre quatre doses par jour et les minimums sédentaires dépassés, voici ce que disent vraiment les chiffres.",
      pull_quote:
        "Visez 1,6 à 2,2 grammes par kilo de poids de corps sur la journée : le reste compte beaucoup moins.",
      short_version:
        "Visez 1,6 à 2,2 g de protéines par kg par jour, répartis sur 3 à 4 repas de 25 à 40 g.",
    },
    de: {
      title: "WIE VIEL PROTEIN BRAUCHST DU WIRKLICH?",
      category: "FUEL",
      read_time: "4 Min. Lesezeit",
      excerpt:
        "Zwischen vier Shakes täglich und veralteten Mindestwerten: Das zeigen die aktuellen Zahlen wirklich.",
      pull_quote:
        "Triff 1,6 bis 2,2 Gramm pro Kilogramm Körpergewicht am Tag — der Rest tritt in den Hintergrund.",
      short_version:
        "Peile täglich 1,6–2,2 g Protein pro kg Körpergewicht an, verteilt auf 3–4 Mahlzeiten.",
    },
  },
  "three-sessions-a-week-is-enough": {
    en: {
      title: "THREE SESSIONS A WEEK IS ENOUGH",
      category: "TRAIN",
      read_time: "5 min read",
      excerpt:
        "You do not need a six-day split to get stronger. Three focused full-body sessions a week beat an ambitious plan you quit in February.",
      pull_quote:
        "Consistency over twelve months beats intensity for three weeks every single time.",
      short_version:
        "Three 45-minute full-body sessions per week deliver 85% of your long-term strength and conditioning results.",
    },
    ar: {
      title: "ثلاث جلسات أسبوعياً تكفي تماماً",
      category: "التدريب",
      read_time: "5 دقائق قراءة",
      excerpt:
        "لست بحاجة لستة أيام تمرين لتصبح أقوى. ثلاث جلسات مركّزة للجسم كامل تتفوق على جدول مزدحم تتوقف عنه بعد شهر.",
      pull_quote:
        "الاستمرارية لمدة اثني عشر شهراً تتفوق دائماً على الحماس المفرط لثلاثة أسابيع.",
      short_version:
        "ثلاث جلسات شاملة مدة كل منها 45 دقيقة أسبوعياً تمنحك أغلب نتائج القوة واللياقة طويلة المدى.",
    },
    fr: {
      title: "TROIS SÉANCES PAR SEMAINE SUFFISENT",
      category: "ENTRAÎNEMENT",
      read_time: "5 min de lecture",
      excerpt:
        "Pas besoin de six jours par semaine pour progresser. Trois séances complètes valent mieux qu'un programme abandonné.",
      pull_quote:
        "La régularité sur douze mois bat l'intensité de trois semaines à chaque fois.",
      short_version:
        "Trois séances full-body de 45 minutes par semaine apportent l'essentiel des résultats durables.",
    },
    de: {
      title: "DREI EINHEITEN PRO WOCHE REICHEN",
      category: "TRAIN",
      read_time: "5 Min. Lesezeit",
      excerpt:
        "Du brauchst keinen 6er-Split, um stärker zu werden. Drei fokussierte Ganzkörper-Einheiten schlagen jeden Plan, den man abbricht.",
      pull_quote:
        "Konstanz über zwölf Monate schlägt drei Wochen Höchstintensität jedes Mal.",
      short_version:
        "Drei 45-minütige Ganzkörper-Einheiten pro Woche bringen rund 85 % der langfristigen Fortschritte.",
    },
  },
  "a-home-gym-for-under-300": {
    en: {
      title: "A HOME GYM FOR UNDER $300",
      category: "LIFT",
      read_time: "4 min read",
      excerpt:
        "Skip the wall-sized rack. One cast kettlebell, a pair of hex dumbbells and resistance bands cover every movement pattern in a square meter.",
      pull_quote:
        "The best home gym is the one you can pull out in ten seconds and put away in ten seconds.",
      short_version:
        "Start with one 12–16 kg kettlebell, one pair of hex dumbbells, resistance bands and a firm foam roller.",
    },
    ar: {
      title: "جيم منزلي متكامل بأقل من 300 دولار",
      category: "الأوزان",
      read_time: "4 دقائق قراءة",
      excerpt:
        "تجاوز الأجهزة الضخمة. كيتل بيل واحد، زوج دمبلز سداسي وأحزمة مقاومة تغطي كل أنماط الحركة في متر مربع واحد.",
      pull_quote:
        "أفضل جيم منزلي هو الذي تجهّزه في عشر ثوانٍ وتعيد ترتيبه في عشر ثوانٍ.",
      short_version:
        "ابدأ بكيتل بيل 12–16 كجم، زوج دمبلز سداسي، أحزمة مقاومة وأسطوانة فوم رولر.",
    },
    fr: {
      title: "UNE SALLE À LA MAISON POUR MOINS DE 300 $",
      category: "FORCE",
      read_time: "4 min de lecture",
      excerpt:
        "Un kettlebell en fonte, une paire d'haltères hexagonaux et des bandes suffisent pour tout travailler dans un mètre carré.",
      pull_quote:
        "La meilleure salle maison est celle que vous installez et rangez en dix secondes.",
      short_version:
        "Commencez par un kettlebell de 12–16 kg, une paire d'haltères, des bandes de résistance et un rouleau.",
    },
    de: {
      title: "EIN HOME-GYM FÜR UNTER 300 $",
      category: "LIFT",
      read_time: "4 Min. Lesezeit",
      excerpt:
        "Eine Gusseisen-Kettlebell, ein Paar Hex-Hanteln und Widerstandsbänder decken auf einem Quadratmeter alle Grundübungen ab.",
      pull_quote:
        "Das beste Home-Gym steht in zehn Sekunden bereit und ist in zehn Sekunden wieder verstaut.",
      short_version:
        "Starte mit einer 12–16 kg Kettlebell, einem Paar Hex-Hanteln, Widerstandsbändern und einer Faszienrolle.",
    },
  },
};

export const FAQ_TRANSLATIONS: Record<
  string,
  LocalizedMap<FaqTranslationFields>
> = {
  "Whey Isolate or Plant Protein?": {
    en: {
      question: "Whey Isolate or Plant Protein?",
      answer:
        "Whey Isolate gives you 25 g of fast-digesting grass-fed dairy protein with minimal lactose and a light, clean texture. If you avoid dairy entirely, pair our ready-to-drink options or plant-based meals to hit 1.6–2.2 g/kg daily.",
    },
    ar: {
      question: "واي أيزوليت أم بروتين نباتي؟",
      answer:
        "يمنحك واي أيزوليت 25 جم بروتين سريع الامتصاص مع أقل نسبة لاكتوز وقوام خفيف. وإذا كنت تتجنب الألبان تماماً يمكنك الوصول لاحتياجك اليومي عبر الوجبات النباتية.",
    },
    fr: {
      question: "Isolat de whey ou protéine végétale ?",
      answer:
        "L'isolat de whey apporte 25 g de protéines rapides avec très peu de lactose et une texture légère.",
    },
    de: {
      question: "Whey Isolat oder pflanzliches Protein?",
      answer:
        "Whey Isolat liefert 25 g schnell verdauliches Protein mit minimaler Laktose und leichter Textur.",
    },
  },
  "Can I take electrolytes every day?": {
    en: {
      question: "Can I take electrolytes every day?",
      answer:
        "Yes. Our Electrolyte Mix has zero sugar and is balanced for active people who sweat regularly. Take one sachet in 500–750 ml of water around training or on hot days.",
    },
    ar: {
      question: "هل يمكنني تناول الإلكترولايت يومياً؟",
      answer:
        "نعم. مزيج الإلكترولايت لدينا خالٍ من السكر ومتوازن لمن يتدرّب ويتعرق بانتظام. امزج كيساً واحداً مع 500–750 مل ماء.",
    },
    fr: {
      question: "Puis-je prendre des électrolytes tous les jours ?",
      answer:
        "Oui. Notre mix est sans sucre et équilibré pour les personnes actives : un sachet dans 500–750 ml d'eau.",
    },
    de: {
      question: "Kann ich Elektrolyte jeden Tag nehmen?",
      answer:
        "Ja. Unser Elektrolyt-Mix ist zuckerfrei und für aktive Menschen abgestimmt — ein Stick in 500–750 ml Wasser.",
    },
  },
  "Is ATHLETIC third-party tested?": {
    en: {
      question: "Is ATHLETIC third-party tested?",
      answer:
        "Every single batch of ATHLETIC Fuel is sent to three independent laboratories to verify protein content, heavy-metal safety and purity before it leaves our warehouse.",
    },
    ar: {
      question: "هل منتجات ATHLETIC مفحوصة من جهات مستقلة؟",
      answer:
        "تُرسل كل دفعة من مكملات ATHLETIC إلى ثلاثة مختبرات مستقلة للتحقق من نسبة البروتين والنقاء وسلامة المعادن الثقيلة قبل الشحن.",
    },
    fr: {
      question: "Les produits ATHLETIC sont-ils testés par des laboratoires tiers ?",
      answer:
        "Chaque lot est analysé par trois laboratoires indépendants pour vérifier pureté et teneur en protéines.",
    },
    de: {
      question: "Wird ATHLETIC von unabhängigen Laboren getestet?",
      answer:
        "Jede einzelne Charge wird von drei unabhängigen Laboren auf Proteingehalt, Reinheit und Sicherheit geprüft.",
    },
  },
  "Can I return an opened tub?": {
    en: {
      question: "Can I return an opened tub?",
      answer:
        "Yes—all Fuel products are backed by our 30-day taste guarantee. If you don't enjoy the flavor or mixability, write to atleticstore1988@gmail.com within 30 days for a refund or flavor swap.",
    },
    ar: {
      question: "هل يمكنني إرجاع عبوة مفتوحة؟",
      answer:
        "نعم، جميع المكملات مشمولة بضمان المذاق لمدة 30 يوماً. إذا لم تعجبك النكهة تواصل معنا خلال 30 يوماً لاسترداد المبلغ أو تبديل النكهة.",
    },
    fr: {
      question: "Puis-je retourner un pot ouvert ?",
      answer:
        "Oui — tous nos produits Nutrition bénéficient d'une garantie goût de 30 jours.",
    },
    de: {
      question: "Kann ich eine geöffnete Dose zurückgeben?",
      answer:
        "Ja — alle Fuel-Produkte haben eine 30-Tage-Geschmacksgarantie für Rückerstattung oder Sortentausch.",
    },
  },
  "How should I store fuel products?": {
    en: {
      question: "How should I store fuel products?",
      answer:
        "Keep tubs tightly sealed in a cool, dry cupboard away from direct sunlight and steam. Ready-to-drink shakes are shelf-stable until opened and taste best chilled.",
    },
    ar: {
      question: "كيف أحفظ منتجات المكملات؟",
      answer:
        "احفظ العبوات محكمة الإغلاق في مكان بارد وجاف بعيداً عن الشمس المباشرة. المشروبات الجاهزة تُحفظ بحرارة الغرفة وتُقدّم باردة.",
    },
    fr: {
      question: "Comment conserver les produits Nutrition ?",
      answer:
        "Gardez les pots bien fermés au frais et au sec, à l'abri du soleil. Les shakes prêts à boire sont meilleurs frais.",
    },
    de: {
      question: "Wie lagere ich Fuel-Produkte?",
      answer:
        "Dosen fest verschlossen kühl und trocken lagern. Trinkfertige Shakes schmecken gekühlt am besten.",
    },
  },
  "Which size should I take?": {
    en: {
      question: "Which size should I take?",
      answer:
        "Training Tees and Shorts fit true to size with an athletic cut. The Heavyweight Hoodie has an intentional boxy fit—take your usual size for a relaxed drape or size down for a closer fit.",
    },
    ar: {
      question: "ما المقاس المناسب لي؟",
      answer:
        "تيشيرتات وشورتات التدريب تأتي بمقاس مضبوط رياضي. أما الهودي الثقيل فمصمم بقصة واسعة مريحة — اختر مقاسك المعتاد أو مقاساً أصغر لقصة أقرب.",
    },
    fr: {
      question: "Quelle taille choisir ?",
      answer:
        "Les t-shirts et shorts taillent normalement. Le sweat épais a une coupe boxy : prenez votre taille habituelle pour un tombé ample.",
    },
    de: {
      question: "Welche Größe soll ich wählen?",
      answer:
        "Training-Shirts und Shorts fallen normal aus. Der Heavyweight Hoodie ist bewusst boxy geschnitten.",
    },
  },
  "How do I wash the tees and hoodies?": {
    en: {
      question: "How do I wash the tees and hoodies?",
      answer:
        "Machine wash cold (30°C) inside out with similar colors and skip fabric softener. Hang dry tees and dry hoodies flat to keep the 240–450 gsm cotton structure crisp.",
    },
    ar: {
      question: "كيف أغسل التيشيرتات والهوديز؟",
      answer:
        "اغسلها بماء بارد (30 درجة) مقلوبة مع ألوان مشابهة وتجنب منعم الأقمشة، وجففها بالهواء للحفاظ على متانة القطن.",
    },
    fr: {
      question: "Comment laver les t-shirts et sweats ?",
      answer:
        "Lavage à froid (30 °C) sur l'envers sans adoucissant, puis séchage à l'air libre.",
    },
    de: {
      question: "Wie wasche ich Shirts und Hoodies?",
      answer:
        "Kalt bei 30 °C auf links ohne Weichspüler waschen und an der Luft trocknen.",
    },
  },
  "Does the Insulated Bottle keep ice overnight?": {
    en: {
      question: "Does the Insulated Bottle keep ice overnight?",
      answer:
        "Yes. Double-wall vacuum-insulated 18/8 steel keeps water cold for up to 24 hours without sweating inside your gym bag.",
    },
    ar: {
      question: "هل تحفظ الزجاجة المعزولة الثلج طوال الليل؟",
      answer:
        "نعم. العزل الفراغي مزدوج الجدار من الفولاذ 18/8 يحفظ الماء بارداً حتى 24 ساعة دون تكثف داخل الحقيبة.",
    },
    fr: {
      question: "La gourde garde-t-elle la glace toute la nuit ?",
      answer:
        "Oui, sa double paroi en acier 18/8 garde l'eau froide jusqu'à 24 heures sans condensation.",
    },
    de: {
      question: "Hält die Isolierflasche Eis über Nacht?",
      answer:
        "Ja, die doppelwandige 18/8-Edelstahlisolierung hält Wasser bis zu 24 Stunden kalt.",
    },
  },
  "Which kettlebell weight should I start with?": {
    en: {
      question: "Which kettlebell weight should I start with?",
      answer:
        "Most beginners start with 8 kg for strict overhead pressing and 12 kg for two-hand swings and goblet squats. Experienced lifters usually start with 16 kg.",
    },
    ar: {
      question: "بأي وزن كيتل بيل أبدأ؟",
      answer:
        "يبدأ أغلب المبتدئين بـ 8 كجم لتمارين الضغط و12 كجم للتأرجح والسكوات، بينما يبدأ المتقدمون غالباً بـ 16 كجم.",
    },
    fr: {
      question: "Quel poids de kettlebell pour débuter ?",
      answer:
        "La plupart des débutants démarrent avec 8 kg pour les développés et 12 kg pour les swings ; les habitués avec 16 kg.",
    },
    de: {
      question: "Mit welchem Kettlebell-Gewicht sollte ich starten?",
      answer:
        "Anfänger starten meist mit 8 kg fürs Drücken und 12 kg für Swings; Erfahrene meist mit 16 kg.",
    },
  },
  "What does the 10-year warranty cover?": {
    en: {
      question: "What does the 10-year warranty cover?",
      answer:
        "Every Cast Kettlebell and Hex Dumbbell Pair is covered for 10 years against structural cracking, handle loosening or manufacturing defects under normal home-gym use.",
    },
    ar: {
      question: "ماذا يشمل ضمان الـ 10 سنوات؟",
      answer:
        "يشمل كل كيتل بيل وزوج دمبلز سداسي ضد الشروخ الهيكلية أو ارتخاء المقبض أو عيوب الصناعة في الاستخدام المنزلي الطبيعي.",
    },
    fr: {
      question: "Que couvre la garantie de 10 ans ?",
      answer:
        "Chaque kettlebell et paire d'haltères est garantie 10 ans contre les fissures structurelles et défauts de fabrication.",
    },
    de: {
      question: "Was deckt die 10-Jahres-Garantie ab?",
      answer:
        "Jede Kettlebell und jedes Hex-Hantel-Paar ist 10 Jahre gegen Risse, lockere Griffe und Materialfehler abgesichert.",
    },
  },
  "Will the dumbbells mark my floor?": {
    en: {
      question: "Will the dumbbells mark my floor?",
      answer:
        "No. Our Hex Dumbbell Pair uses virgin low-odor rubber coating designed to cushion drops and avoid black scuff marks on wood, tile or rubber mats.",
    },
    ar: {
      question: "هل تترك الدمبلز علامات على الأرضية؟",
      answer:
        "لا. نستخدم طبقة مطاط نقي قليل الرائحة لامتصاص الصدمات ومنع العلامات السوداء على الخشب أو البلاط.",
    },
    fr: {
      question: "Les haltères marquent-ils le sol ?",
      answer:
        "Non, leur caoutchouc vierge amortit les chocs sans laisser de traces noires sur le bois ou le carrelage.",
    },
    de: {
      question: "Hinterlassen die Hanteln Spuren auf dem Boden?",
      answer:
        "Nein. Die geruchsarme Vollgummi-Ummantelung schont Holz-, Fliesen- und Gummiböden ohne Abrieb.",
    },
  },
  "When will my order arrive?": {
    en: {
      question: "When will my order arrive?",
      answer:
        "Orders placed on business days dispatch within 24 hours. US delivery takes 2 to 5 business days and is free on orders over $60.",
    },
    ar: {
      question: "متى يصل طلبي؟",
      answer:
        "تُشحن الطلبات خلال 24 ساعة في أيام العمل، ويستغرق التوصيل من 2 إلى 5 أيام عمل مع شحن مجاني فوق 60 دولاراً.",
    },
    fr: {
      question: "Quand vais-je recevoir ma commande ?",
      answer:
        "Expédition sous 24 h ouvrées, livraison en 2 à 5 jours ouvrés (gratuite dès 60 $).",
    },
    de: {
      question: "Wann kommt meine Bestellung an?",
      answer:
        "Bestellungen werden werktags innerhalb von 24 Stunden versendet; Lieferung in 2–5 Werktagen (kostenlos ab 60 $).",
    },
  },
  "Do you ship outside the US?": {
    en: {
      question: "Do you ship outside the US?",
      answer:
        "Yes, we ship internationally in 5 to 10 business days. Duties and local taxes are calculated transparently at checkout.",
    },
    ar: {
      question: "هل تشحنون دولياً؟",
      answer:
        "نعم، نشحن دولياً خلال 5 إلى 10 أيام عمل مع احتساب الرسوم والضرائب بوضوح عند الدفع.",
    },
    fr: {
      question: "Livrez-vous à l'international ?",
      answer:
        "Oui, sous 5 à 10 jours ouvrés avec droits et taxes calculés clairement au paiement.",
    },
    de: {
      question: "Versendet ihr international?",
      answer:
        "Ja, international in 5–10 Werktagen. Zölle und Steuern werden transparent im Checkout berechnet.",
    },
  },
  "How do I track my order?": {
    en: {
      question: "How do I track my order?",
      answer:
        "As soon as your parcel leaves the warehouse, we email you a live carrier tracking link.",
    },
    ar: {
      question: "كيف أتتبع طلبي؟",
      answer:
        "بمجرد خروج الشحنة من المستودع نرسل لك رابط تتبع مباشر عبر البريد الإلكتروني.",
    },
    fr: {
      question: "Comment suivre ma commande ?",
      answer:
        "Dès l'expédition, vous recevez un lien de suivi en direct par e-mail.",
    },
    de: {
      question: "Wie verfolge ich meine Bestellung?",
      answer:
        "Sobald dein Paket unser Lager verlässt, senden wir dir einen Live-Tracking-Link per E-Mail.",
    },
  },
  "Can I change or cancel my order?": {
    en: {
      question: "Can I change or cancel my order?",
      answer:
        "Email atleticstore1988@gmail.com within two hours of placing your order and we'll update or cancel it before dispatch.",
    },
    ar: {
      question: "هل يمكنني تعديل طلبي أو إلغاؤه؟",
      answer:
        "راسلنا على atleticstore1988@gmail.com خلال ساعتين من إتمام الطلب وسنقوم بتعديله أو إلغائه قبل الشحن.",
    },
    fr: {
      question: "Puis-je modifier ou annuler ma commande ?",
      answer:
        "Écrivez à atleticstore1988@gmail.com dans les deux heures suivant la commande avant son expédition.",
    },
    de: {
      question: "Kann ich meine Bestellung ändern oder stornieren?",
      answer:
        "Schreibe innerhalb von zwei Stunden an atleticstore1988@gmail.com, damit wir vor dem Versand anpassen können.",
    },
  },
  "Can I send something back?": {
    en: {
      question: "Can I send something back?",
      answer:
        "Unworn apparel and unused equipment can be returned within 30 days in original condition. Fuel products are covered by our 30-day taste guarantee.",
    },
    ar: {
      question: "هل يمكنني إرجاع منتج؟",
      answer:
        "يمكن إرجاع الملابس غير المستعملة والمعدات خلال 30 يوماً بحالتها الأصلية، والمكملات مشمولة بضمان المذاق لـ 30 يوماً.",
    },
    fr: {
      question: "Puis-je retourner un article ?",
      answer:
        "Les vêtements non portés et équipements neufs sont retournables sous 30 jours.",
    },
    de: {
      question: "Kann ich Artikel zurücksenden?",
      answer:
        "Ungetragene Kleidung und unbenutztes Equipment können innerhalb von 30 Tagen zurückgegeben werden.",
    },
  },
  "Which payment methods do you accept?": {
    en: {
      question: "Which payment methods do you accept?",
      answer:
        "We accept Visa, Mastercard, American Express, PayPal, Shop Pay, Apple Pay and Google Pay.",
    },
    ar: {
      question: "ما وسائل الدفع المقبولة؟",
      answer:
        "نقبل Visa وMastercard وAmerican Express وPayPal وShop Pay وApple Pay وGoogle Pay.",
    },
    fr: {
      question: "Quels moyens de paiement acceptez-vous ?",
      answer:
        "Nous acceptons Visa, Mastercard, American Express, PayPal, Shop Pay, Apple Pay et Google Pay.",
    },
    de: {
      question: "Welche Zahlungsmethoden akzeptiert ihr?",
      answer:
        "Wir akzeptieren Visa, Mastercard, American Express, PayPal, Shop Pay, Apple Pay und Google Pay.",
    },
  },
  "How do I use a discount code?": {
    en: {
      question: "How do I use a discount code?",
      answer:
        "Enter your welcome or promo code in the discount field at checkout—for example, subscribe to our newsletter for 15% off your first order.",
    },
    ar: {
      question: "كيف أستخدم كود الخصم؟",
      answer:
        "أدخل كود الخصم في خانة الكوبون داخل السلة — مثل ATHLETIC15 للحصول على خصم 15% على طلبك الأول.",
    },
    fr: {
      question: "Comment utiliser un code promo ?",
      answer:
        "Saisissez votre code dans le champ dédié au panier — par exemple ATHLETIC15 pour -15 % sur votre première commande.",
    },
    de: {
      question: "Wie löse ich einen Rabattcode ein?",
      answer:
        "Gib deinen Code einfach im Rabattfeld im Warenkorb ein — z. B. ATHLETIC15 für 15 % auf deine erste Bestellung.",
    },
  },
};
