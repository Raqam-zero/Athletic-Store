import type { Locale } from "@/i18n/config";
import type { ProductAccordion, ProductOptionGroup } from "./products";
import type { JournalArticle } from "./journal";

export type LocalizedRecord<T> = Record<Locale, T>;

/**
 * Localized product option group labels (en, ar, fr, de).
 */
export const OPTION_LABEL_TRANSLATIONS: Record<string, LocalizedRecord<string>> = {
  Flavor: { en: "Flavor", ar: "النكهة", fr: "Saveur", de: "Geschmack" },
  Size: { en: "Size", ar: "المقاس", fr: "Taille", de: "Größe" },
  Color: { en: "Color", ar: "اللون", fr: "Couleur", de: "Farbe" },
  Weight: { en: "Weight", ar: "الوزن", fr: "Poids", de: "Gewicht" },
  Texture: { en: "Texture", ar: "الملمس", fr: "Texture", de: "Struktur" },
  Resistance: { en: "Resistance", ar: "المقاومة", fr: "Résistance", de: "Widerstand" },
};

/**
 * Localized product option values (en, ar, fr, de).
 */
export const OPTION_VALUE_TRANSLATIONS: Record<string, LocalizedRecord<string>> = {
  Vanilla: { en: "Vanilla", ar: "فانيليا", fr: "Vanille", de: "Vanille" },
  Chocolate: { en: "Chocolate", ar: "شوكولاتة", fr: "Chocolat", de: "Schokolade" },
  Strawberry: { en: "Strawberry", ar: "فراولة", fr: "Fraise", de: "Erdbeere" },
  "Salted Caramel": {
    en: "Salted Caramel",
    ar: "كراميل مملح",
    fr: "Caramel salé",
    de: "Salzkaramell",
  },
  "Salted caramel": {
    en: "Salted caramel",
    ar: "كراميل مملح",
    fr: "Caramel salé",
    de: "Salzkaramell",
  },
  "30 servings": {
    en: "30 servings",
    ar: "30 حصة",
    fr: "30 portions",
    de: "30 Portionen",
  },
  "60 servings": {
    en: "60 servings",
    ar: "60 حصة",
    fr: "60 portions",
    de: "60 Portionen",
  },
  Lemon: { en: "Lemon", ar: "ليمون", fr: "Citron", de: "Zitrone" },
  Berry: { en: "Berry", ar: "توت مشكّل", fr: "Fruits rouges", de: "Beeren" },
  Watermelon: { en: "Watermelon", ar: "بطيخ", fr: "Pastèque", de: "Wassermelone" },
  "Chocolate brownie": {
    en: "Chocolate brownie",
    ar: "براوني شوكولاتة",
    fr: "Brownie chocolat",
    de: "Schoko-Brownie",
  },
  Peanut: { en: "Peanut", ar: "فول سوداني", fr: "Cacahuète", de: "Erdnuss" },
  Cookies: { en: "Cookies", ar: "كوكيز", fr: "Cookies", de: "Cookies" },
  Citrus: { en: "Citrus", ar: "حمضيات", fr: "Agrumes", de: "Zitrus" },
  Coffee: { en: "Coffee", ar: "قهوة", fr: "Café", de: "Kaffee" },
  Slate: { en: "Slate", ar: "رمادي أردوازي", fr: "Ardoise", de: "Schiefer" },
  Black: { en: "Black", ar: "أسود", fr: "Noir", de: "Schwarz" },
  White: { en: "White", ar: "أبيض", fr: "Blanc", de: "Weiß" },
  Sage: { en: "Sage", ar: "أخضر ميرمية", fr: "Sauge", de: "Salbei" },
  XS: { en: "XS", ar: "XS", fr: "XS", de: "XS" },
  S: { en: "S", ar: "S", fr: "S", de: "S" },
  M: { en: "M", ar: "M", fr: "M", de: "M" },
  L: { en: "L", ar: "L", fr: "L", de: "L" },
  XL: { en: "XL", ar: "XL", fr: "XL", de: "XL" },
  Ice: { en: "Ice", ar: "أزرق ثلجي", fr: "Glace", de: "Eisblau" },
  Graphite: { en: "Graphite", ar: "جرافيت", fr: "Graphite", de: "Graphit" },
  Navy: { en: "Navy", ar: "كحلي", fr: "Marine", de: "Marineblau" },
  "Olive drab": {
    en: "Olive drab",
    ar: "زيتوني داكن",
    fr: "Olive mat",
    de: "Olivgrün",
  },
  Stone: { en: "Stone", ar: "حجري", fr: "Pierre", de: "Stein" },
  "8 kg": { en: "8 kg", ar: "8 كجم", fr: "8 kg", de: "8 kg" },
  "12 kg": { en: "12 kg", ar: "12 كجم", fr: "12 kg", de: "12 kg" },
  "16 kg": { en: "16 kg", ar: "16 كجم", fr: "16 kg", de: "16 kg" },
  "5 kg": { en: "5 kg", ar: "5 كجم", fr: "5 kg", de: "5 kg" },
  "10 kg": { en: "10 kg", ar: "10 كجم", fr: "10 kg", de: "10 kg" },
  "15 kg": { en: "15 kg", ar: "15 كجم", fr: "15 kg", de: "15 kg" },
  Grid: { en: "Grid", ar: "شبكي محبّب", fr: "Grille", de: "Rasterprofil" },
  Set: { en: "Set", ar: "طقم كامل", fr: "Lot complet", de: "Komplett-Set" },
  Light: { en: "Light", ar: "خفيفة", fr: "Légère", de: "Leicht" },
  Medium: { en: "Medium", ar: "متوسطة", fr: "Moyenne", de: "Mittel" },
  Heavy: { en: "Heavy", ar: "قوية", fr: "Forte", de: "Stark" },
  XXL: { en: "XXL", ar: "XXL", fr: "XXL", de: "XXL" },
  "Jet Black / White": {
    en: "Jet Black / White",
    ar: "أسود / أبيض",
    fr: "Noir / Blanc",
    de: "Schwarz / Weiß",
  },
  "Charcoal / Black": {
    en: "Charcoal / Black",
    ar: "رمادي فحمي / أسود",
    fr: "Anthracite / Noir",
    de: "Anthrazit / Schwarz",
  },
  "Crimson / Black": {
    en: "Crimson / Black",
    ar: "أحمر / أسود",
    fr: "Rouge / Noir",
    de: "Rot / Schwarz",
  },
  "Sage Green / White": {
    en: "Sage Green / White",
    ar: "أخضر ميرمية / أبيض",
    fr: "Vert Sauge / Blanc",
    de: "Salbeigrün / Weiß",
  },
  "Silver Mist / Black": {
    en: "Silver Mist / Black",
    ar: "فضي فاتح / أسود",
    fr: "Gris Argent / Noir",
    de: "Silbergrau / Schwarz",
  },
  "Petrol Blue": {
    en: "Petrol Blue",
    ar: "أزرق بترولي",
    fr: "Bleu Pétrole",
    de: "Petrolblau",
  },
  "Midnight Navy": {
    en: "Midnight Navy",
    ar: "كحلي داكن",
    fr: "Bleu Nuit",
    de: "Mitternachtsblau",
  },
  "Jet Black": {
    en: "Jet Black",
    ar: "أسود فاحم",
    fr: "Noir Intense",
    de: "Tiefschwarz",
  },
  "Olive Green / White": {
    en: "Olive Green / White",
    ar: "زيتوني / أبيض",
    fr: "Vert Olive / Blanc",
    de: "Olivgrün / Weiß",
  },
  "Glacier White / Black": {
    en: "Glacier White / Black",
    ar: "أبيض ثلجي / أسود",
    fr: "Blanc Glacier / Noir",
    de: "Gletscherweiß / Schwarz",
  },
  "Red / Gold": {
    en: "Red / Gold",
    ar: "أحمر / ذهبي",
    fr: "Rouge / Or",
    de: "Rot / Gold",
  },
  "Black / Silver": {
    en: "Black / Silver",
    ar: "أسود / فضي",
    fr: "Noir / Argent",
    de: "Schwarz / Silber",
  },
  "Navy / Gold": {
    en: "Navy / Gold",
    ar: "كحلي / ذهبي",
    fr: "Marine / Or",
    de: "Marine / Gold",
  },
  "Red / Navy": {
    en: "Red / Navy",
    ar: "أحمر / كحلي",
    fr: "Rouge / Marine",
    de: "Rot / Marine",
  },
  "Royal Blue": {
    en: "Royal Blue",
    ar: "أزرق ملكي",
    fr: "Bleu Roi",
    de: "Königsblau",
  },
  "Mint / Magenta": {
    en: "Mint / Magenta",
    ar: "مينت / فوشيا",
    fr: "Menthe / Magenta",
    de: "Mint / Magenta",
  },
  "Lavender / Pink": {
    en: "Lavender / Pink",
    ar: "لافندر / وردي",
    fr: "Lavande / Rose",
    de: "Lavendel / Rosa",
  },
  "Standard (16\")": {
    en: "Standard (16\")",
    ar: "مقاس قياسي (16 بوصة)",
    fr: "Standard (40 cm)",
    de: "Standard (16 Zoll)",
  },
  "Aqua / Purple": {
    en: "Aqua / Purple",
    ar: "تركواز / موف",
    fr: "Aqua / Violet",
    de: "Aqua / Lila",
  },
  "Purple / Pink": {
    en: "Purple / Pink",
    ar: "موف / وردي",
    fr: "Violet / Rose",
    de: "Lila / Rosa",
  },
  "Sand Beige": {
    en: "Sand Beige",
    ar: "بيج رملي",
    fr: "Beige Sable",
    de: "Sandbeige",
  },
  "Cobalt Blue": {
    en: "Cobalt Blue",
    ar: "أزرق كوبالت",
    fr: "Bleu Cobalt",
    de: "Kobaltblau",
  },
  "Sky Blue / Black": {
    en: "Sky Blue / Black",
    ar: "سماوي / أسود",
    fr: "Bleu Ciel / Noir",
    de: "Himmelblau / Schwarz",
  },
  "White / Black": {
    en: "White / Black",
    ar: "أبيض / أسود",
    fr: "Blanc / Noir",
    de: "Weiß / Schwarz",
  },
  "Forest Green / Cream": {
    en: "Forest Green / Cream",
    ar: "أخضر زيتي / كريمي",
    fr: "Vert Forêt / Crème",
    de: "Waldgrün / Creme",
  },
  "Dusty Rose / Black": {
    en: "Dusty Rose / Black",
    ar: "كشمير / أسود",
    fr: "Rose Poudré / Noir",
    de: "Altrosa / Schwarz",
  },
  "Charcoal / Yellow": {
    en: "Charcoal / Yellow",
    ar: "رمادي فحمي / أصفر",
    fr: "Anthracite / Jaune",
    de: "Anthrazit / Gelb",
  },
  "Black / Silver Camo": {
    en: "Black / Silver Camo",
    ar: "أسود / فضي مموّه",
    fr: "Noir / Camo Argent",
    de: "Schwarz / Silber-Camo",
  },
  "One Size (17\")": {
    en: "One Size (17\")",
    ar: "مقاس موحّد (17 بوصة)",
    fr: "Taille unique (43 cm)",
    de: "Einheitsgröße (17 Zoll)",
  },
  "Olive Green": {
    en: "Olive Green",
    ar: "زيتوني",
    fr: "Vert Olive",
    de: "Olivgrün",
  },
  "Burgundy": {
    en: "Burgundy",
    ar: "نبيتي",
    fr: "Bordeaux",
    de: "Burgunderrot",
  },
  "Charcoal Grey": {
    en: "Charcoal Grey",
    ar: "رمادي فحمي",
    fr: "Gris Anthracite",
    de: "Anthrazitgrau",
  },
  "Blush Pink": {
    en: "Blush Pink",
    ar: "وردي فاتح",
    fr: "Rose Poudré",
    de: "Zartrosa",
  },
  "Navy / Silver": {
    en: "Navy / Silver",
    ar: "كحلي / فضي",
    fr: "Marine / Argent",
    de: "Marine / Silber",
  },
  "Black / Volt": {
    en: "Black / Volt",
    ar: "أسود / فسفوري",
    fr: "Noir / Volt",
    de: "Schwarz / Volt",
  },
  "Black / White": {
    en: "Black / White",
    ar: "أسود / أبيض",
    fr: "Noir / Blanc",
    de: "Schwarz / Weiß",
  },
  "Black / Crimson": {
    en: "Black / Crimson",
    ar: "أسود / أحمر قرمزي",
    fr: "Noir / Rouge Carmin",
    de: "Schwarz / Karmesinrot",
  },
  "Pure White": {
    en: "Pure White",
    ar: "أبيض نقي",
    fr: "Blanc Pur",
    de: "Reinweiß",
  },
  "Slate Camo / Black": {
    en: "Slate Camo / Black",
    ar: "رمادي مموّه / أسود",
    fr: "Camo Ardoise / Noir",
    de: "Schiefer-Camo / Schwarz",
  },
  "Grey Camo / Light Grey": {
    en: "Grey Camo / Light Grey",
    ar: "رمادي مموّه / رمادي فاتح",
    fr: "Camo Gris / Gris Clair",
    de: "Grau-Camo / Hellgrau",
  },
  "Burgundy Camo / Black": {
    en: "Burgundy Camo / Black",
    ar: "نبيتي مموّه / أسود",
    fr: "Camo Bordeaux / Noir",
    de: "Burgunder-Camo / Schwarz",
  },
  "Matte White": {
    en: "Matte White",
    ar: "أبيض مطفي",
    fr: "Blanc Mat",
    de: "Mattweiß",
  },
  "700 ml": {
    en: "700 ml",
    ar: "700 مل",
    fr: "700 ml",
    de: "700 ml",
  },
  "Black / White / Mint": {
    en: "Black / White / Mint",
    ar: "أسود / أبيض / مينت",
    fr: "Noir / Blanc / Menthe",
    de: "Schwarz / Weiß / Mint",
  },
  "Cyan / Yellow": {
    en: "Cyan / Yellow",
    ar: "سماوي / أصفر",
    fr: "Cyan / Jaune",
    de: "Cyan / Gelb",
  },
  "Black / Mint": {
    en: "Black / Mint",
    ar: "أسود / مينت",
    fr: "Noir / Menthe",
    de: "Schwarz / Mint",
  },
  "Matte Black / Lime": {
    en: "Matte Black / Lime",
    ar: "أسود مطفي / ليموني",
    fr: "Noir mat / Citron vert",
    de: "Mattschwarz / Limette",
  },
  '26"': {
    en: '26"',
    ar: '26 بوصة',
    fr: '26"',
    de: '26"',
  },
};

export function localizeProductOptions(
  options: ProductOptionGroup[],
  locale: Locale
): ProductOptionGroup[] {
  if (locale === "en") return options;
  return options.map((group) => ({
    label: OPTION_LABEL_TRANSLATIONS[group.label]?.[locale] ?? group.label,
    values: group.values.map(
      (val) => OPTION_VALUE_TRANSLATIONS[val]?.[locale] ?? val
    ),
  }));
}

export const SHIPPING_ACCORDION_BY_LOCALE: LocalizedRecord<ProductAccordion> = {
  en: {
    title: "Shipping and returns",
    content:
      "Orders ship within 24 hours on business days. Free US delivery on orders over $60 (2 to 5 business days). Fuel carries our 30-day taste guarantee, apparel and gear carry 30-day returns in original condition, and cast iron carries a 10-year warranty.",
  },
  ar: {
    title: "الشحن والإرجاع",
    content:
      "تُشحن الطلبات خلال 24 ساعة في أيام العمل. الشحن مجاني للطلبات فوق 60$ (خلال 2 إلى 5 أيام عمل). منتجات التغذية مشمولة بضمان الطعم لمدة 30 يوماً، والملابس والمعدات قابلة للإرجاع خلال 30 يوماً بحالتها الأصلية، وأوزان الحديد بضمان 10 سنوات.",
  },
  fr: {
    title: "Livraison et retours",
    content:
      "Les commandes sont expédiées sous 24 heures les jours ouvrés. Livraison offerte dès 60 $ (2 à 5 jours ouvrés). La gamme Nutrition bénéficie de notre garantie goût 30 jours, le textile et l'équipement des retours sous 30 jours et la fonte d'une garantie de 10 ans.",
  },
  de: {
    title: "Versand und Rückgabe",
    content:
      "Bestellungen werden an Werktagen innerhalb von 24 Stunden versandt. Kostenloser Versand ab 60 $ (2–5 Werktage). Für Fuel gilt unsere 30-Tage-Geschmacksgarantie, für Bekleidung 30 Tage Rückgaberecht und für Gusseisen 10 Jahre Garantie.",
  },
};

/**
 * First two product-specific accordions per product slug (the third is SHIPPING_ACCORDION_BY_LOCALE).
 */
export const PRODUCT_ACCORDION_TRANSLATIONS: Record<
  string,
  LocalizedRecord<[ProductAccordion, ProductAccordion]>
> = {
  "whey-isolate": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "25 جم من بروتين مصل اللبن المعزول المفلتر على البارد من أبقار تتغذى على العشب، 110 سعرات حرارية، أقل من 1 جم سكر، و5.5 جم أحماض أمينية متفرعة طبيعية في كل سكوب (30 جم). مفحوص في 3 مختبرات مستقلة للنقاء ودقة الملصق.",
      },
      {
        title: "طريقة الاستخدام",
        content:
          "امزج سكوباً واحداً (30 جم) مع 250–300 مل من الماء البارد أو الحليب ورجّه لمدة 10 ثوانٍ. تناوله بعد التمرين أو في أي وقت لتكملة احتياجك اليومي من البروتين.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "25 g d'isolat de whey filtré à froid issu de vaches nourries à l'herbe, 110 kcal, <1 g de sucre et 5,5 g de BCAA naturels par dose de 30 g. Testé par 3 laboratoires indépendants pour la pureté et la précision de l'étiquette.",
      },
      {
        title: "Mode d'emploi",
        content:
          "Mélangez une dose rase (30 g) dans 250 à 300 ml d'eau froide ou de lait et secouez 10 secondes. À prendre après la séance ou à tout moment pour atteindre votre objectif protéique.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "25 g kaltfiltriertes Weide-Whey-Isolat, 110 kcal, <1 g Zucker und 5,5 g natürliche BCAAs pro 30-g-Scoop. Von 3 unabhängigen Laboren auf Schwermetalle, Reinheit und Etikettengenauigkeit geprüft.",
      },
      {
        title: "Anwendung",
        content:
          "Einen gestrichenen Messlöffel (30 g) mit 250–300 ml kaltem Wasser oder Milch 10 Sekunden schütteln. Nach dem Training oder jederzeit zum Schließen der täglichen Proteinlücke.",
      },
    ],
  },
  "electrolyte-mix": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "1000 ملجم صوديوم، 200 ملجم بوتاسيوم، و60 ملجم مغنيسيوم مالات في كل ظرف. خالٍ تماماً من السكر والألوان الصناعية، ومُحلّى بخفة بمستخلص أوراق الستيفيا. معتمد من Informed Sport.",
      },
      {
        title: "طريقة الاستخدام",
        content:
          "أفرغ ظرفاً واحداً في 500–750 مل من الماء البارد قبل أو أثناء التمارين عالية التعرّق، وعدّل كمية الماء حسب ذوقك.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "1000 mg de sodium, 200 mg de potassium et 60 mg de malate de magnésium par sachet. Zéro sucre, zéro colorant artificiel, légèrement sucré à l'extrait de feuille de stévia. Certifié Informed Sport.",
      },
      {
        title: "Mode d'emploi",
        content:
          "Versez un sachet dans 500 à 750 ml d'eau froide avant ou pendant les séances intenses. Ajustez le volume d'eau selon votre goût.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "1000 mg Natrium, 200 mg Kalium und 60 mg Magnesiummalat pro Sachet. Kein Zucker, keine künstlichen Farbstoffe, leicht gesüßt mit Steviablattextrakt. Informed-Sport-zertifiziert.",
      },
      {
        title: "Anwendung",
        content:
          "Ein Sachet in 500–750 ml kaltes Wasser vor oder während schweißtreibender Einheiten einrühren. Wassermenge nach Geschmack anpassen.",
      },
    ],
  },
  "protein-bar-box": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "12 باراً في العلبة. كل بار بوزن 60 جم يمنحك 20 جم بروتين حليب ومصل لبن، 210 سعرات حرارية، 3 جم سكر و6 جم ألياف بريبيوتك بدون كحوليات سكرية.",
      },
      {
        title: "طريقة الاستخدام",
        content:
          "احتفظ بواحد في حقيبة الجيم أو المكتب أو السيارة للتعافي بعد التمرين أو كوجبة بروتين سريعة في منتصف اليوم.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Boîte de 12 barres. Chaque barre de 60 g apporte 20 g de protéines de lait et de whey, 210 kcal, 3 g de sucre et 6 g de fibres prébiotiques sans polyols.",
      },
      {
        title: "Mode d'emploi",
        content:
          "Glissez-en une dans votre sac de sport, bureau ou voiture pour récupérer après la séance ou combler un creux l'après-midi.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "12 Riegel pro Box. Jeder 60-g-Riegel liefert 20 g Milch- und Whey-Protein, 210 kcal, 3 g Zucker und 6 g präbiotische Ballaststoffe ohne Zuckeralkohole.",
      },
      {
        title: "Anwendung",
        content:
          "Einen in der Sporttasche, am Schreibtisch oder im Auto aufbewahren – ideal nach dem Training oder für den Nachmittag.",
      },
    ],
  },
  "energy-drink-12-pack": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "عبوة من 12 علبة × 330 مل. تحتوي كل علبة على 150 ملجم كافيين طبيعي من الشاي الأخضر مع 100 ملجم إل-ثيانين لتركيز ثابت بدون توتر أو هبوط مفاجئ. 5 سعرات فقط لكل علبة.",
      },
      {
        title: "طريقة الاستخدام",
        content:
          "يُشرب بارداً جداً قبل التمرين بـ 20–30 دقيقة أو متى احتجت طاقة نقية ومنعشة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Pack de 12 canettes de 330 ml. 150 mg de caféine naturelle de thé vert associée à 100 mg de L-théanine pour une concentration stable sans coup de barre. 5 kcal par canette.",
      },
      {
        title: "Mode d'emploi",
        content:
          "À boire bien frais 20 à 30 minutes avant l'entraînement ou dès que vous avez besoin d'une énergie nette.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "12 × 330 ml Dosen. 150 mg natürliches Grüntee-Koffein kombiniert mit 100 mg L-Theanin für ruhigen Fokus ohne Zittern oder Crash. Nur 5 kcal pro Dose.",
      },
      {
        title: "Anwendung",
        content:
          "Eiskalt 20–30 Minuten vor dem Training oder immer dann genießen, wenn du klare Energie brauchst.",
      },
    ],
  },
  "protein-shake-12-pack": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "12 عبوة × 330 مل. بروتين حليب فائق الترشيح يمنحك 20 جم بروتين و140 سعراً حرارياً، خالٍ من اللاكتوز وصالح للحفظ في درجة حرارة الغرفة قبل الفتح.",
      },
      {
        title: "طريقة الاستخدام",
        content:
          "رجّه جيداً واشربه بارداً مباشرة من العبوة بدون الحاجة لشايكر أو خلط.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "12 bouteilles de 330 ml. Protéines de lait ultra-filtrées offrant 20 g de protéines, 140 kcal, sans lactose et conservables à température ambiante avant ouverture.",
      },
      {
        title: "Mode d'emploi",
        content:
          "Secouez bien et dégustez frais directement à la bouteille. Aucun shaker nécessaire.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "12 × 330 ml Flaschen. Ultrafiltriertes Milchprotein mit 20 g Protein, 140 kcal, laktosefrei und ungeöffnet ungekühlt haltbar.",
      },
      {
        title: "Anwendung",
        content:
          "Gut schütteln und gekühlt direkt aus der Flasche trinken. Kein Shaker nötig.",
      },
    ],
  },
  "training-tee": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "قطن ممشّط مع إيلاستان بوزن 240 جم/م² (95% قطن، 5% إيلاستان). ياقة مقوّاة بخياطة مزدوجة وقصّة تحت الإبط لحرية حركة كاملة في التمارين العلوية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية منتظمة بمقاس دقيق. يُغسل بارداً على 30° مع ألوان متشابهة ويُجفّف بالتعليق للحفاظ على الياقة والطباعة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Jersey coton peigné-élasthanne 240 g/m² (95 % coton, 5 % élasthanne). Col côtelé à double piqûre renforcée et gousset sous les bras pour une amplitude totale.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique droite taillant normalement. Lavage en machine à froid (30 °C) avec couleurs similaires ; séchage sur cintre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "240 g/m² gekämmter Baumwoll-Elasthan-Jersey (95 % Baumwolle, 5 % Elasthan). Doppelt vernähter Rippenkragen und Unterarm-Zwickel für volle Bewegungsfreiheit.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Größengerechte athletische Passform. Kalt bei 30 °C mit ähnlichen Farben waschen und aufhängen.",
      },
    ],
  },
  "heavyweight-hoodie": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "قطن عضوي ثقيل بوزن 450 جم/م² ببطانة داخلية ناعمة، قبعة مزدوجة متماسكة، أكتاف منسدلة وجيب أمامي عميق.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة مريحة واسعة قليلاً — اختر مقاسك المعتاد أو مقاساً أصغر لإطلالة أكثر تحديداً. يُغسل بارداً من الداخل للخارج ويُجفّف مفروداً.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Molleton de coton biologique épais 450 g/m² à intérieur brossé, capuche structurée doublée, épaules tombantes et grande poche kangourou.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe boxy décontractée : prenez votre taille habituelle ou la taille inférieure pour un porté plus ajusté. Lavage à froid sur l'envers ; séchage à plat.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "450 g/m² schwerer Bio-Baumwollfleece mit weich angerauter Innenseite, doppelt gefütterter Kapuze, überschnittenen Schultern und tiefer Kängurutasche.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Leicht kastiger, entspannter Schnitt – normale Größe wählen oder eine Nummer kleiner für körpernahen Sitz. Kalt auf links waschen und liegend trocknen.",
      },
    ],
  },
  "training-shorts": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "قماش نايلون-إيلاستان خفيف بوزن 155 جم/م² ومرونة رباعية الاتجاهات مع فتحات جانبية ورباط داخلي بطرف سيليكون وجيب خلفي بسحاب YKK.",
      },
      {
        title: "المقاس والعناية",
        content:
          "طول 7 بوصات حتى منتصف الفخذ بدون بطانة داخلية. يُغسل بارداً دون استخدام منعم أقمشة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Tissu léger nylon-élasthanne 155 g/m² extensible 4 sens avec fentes latérales, cordon intérieur à embouts silicone et poche zippée YKK à l'arrière.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Entrejambe de 18 cm (7 pouces), non doublé. Lavage en machine à froid, sans adoucissant.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Leichtes 155 g/m² 4-Wege-Stretch-Nylon-Elasthan-Gewebe mit Seitenschlitzen, innenliegendem Kordelzug mit Silikonenden und YKK-Reißverschlusstasche hinten.",
      },
      {
        title: "Passform und Pflege",
        content:
          "7-Zoll-Innenbeinlänge, ungefüttert. Kalt in der Maschine waschen, keinen Weichspüler verwenden.",
      },
    ],
  },
  "sleeveless-tee": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "قطن ممشّط مسامي بوزن 220 جم/م² مع فتحات ذراع مقوّاة وشعار ATHLETIC هادئ على الصدر. معالج مسبقاً ضد الانكماش.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة بفتحات ذراع منخفضة قليلاً. يُغسل بارداً ويُجفّف بالتعليق.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Jersey coton peigné respirant 220 g/m² avec emmanchures bordées et logo discret sur la poitrine. Prérétréci et lavé en pièce.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique décontractée aux emmanchures légèrement abaissées. Lavage à froid ; séchage sur cintre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "220 g/m² atmungsaktiver gekämmter Baumwolljersey mit eingefassten Armlöchern und dezenter Brust-Wortmarke. Vorgeschrumpft und stückgewaschen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte athletische Passform mit leicht tieferen Armlöchern. Kalt waschen und aufhängen.",
      },
    ],
  },
  "training-cap": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "قبعة مرنة من 6 أجزاء بقطن تويل ناعم مع شريط داخلي ماص للعرق وشعار ATHLETIC مطرّز ومشبك معدني مطفي.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس واحد قابل للتعديل (55–61 سم). تُنظّف موضعياً أو تُغسل يدوياً بلطف بماء بارد.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Calotte souple 6 panneaux en sergé de coton brossé avec bandeau intérieur absorbant, logo ATHLETIC brodé et boucle métallique mate.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille unique réglable (55 à 61 cm). Nettoyage localisé ou lavage doux à la main à l'eau froide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Unstrukturierte 6-Panel-Krone aus gebürstetem Baumwolltwill mit feuchtigkeitsableitendem Schweißband, gesticktem ATHLETIC-Logo und matter Metallschnalle.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Einheitsgröße verstellbar (55–61 cm). Punktuell reinigen oder sanft kalt per Hand waschen.",
      },
    ],
  },
  "insulated-bottle": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "ستانلس ستيل غذائي 18/8 معزول بالتفريغ مع طلاء بودرة مطفي مانع للانزلاق، فوهة واسعة لمكعبات الثلج وغطاء محكم مانع للتسرب بحلقة حمل.",
      },
      {
        title: "العناية",
        content:
          "آمنة في الرف العلوي لغسالة الصحون، ويُفضّل الغسل اليدوي للحفاظ على الطلاء المطفي.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Acier inoxydable alimentaire 18/8 isolé sous vide avec revêtement poudré mat adhérent, large goulot pour glaçons et bouchon étanche à anneau.",
      },
      {
        title: "Entretien",
        content:
          "Compatible lave-vaisselle (panier supérieur) ; lavage à la main conseillé pour préserver la finition mate.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Vakuumisolierter 18/8-Lebensmittel-Edelstahl mit griffiger matter Pulverbeschichtung, weiter Eiswürfelöffnung und auslaufsicherem Tragebügel-Deckel.",
      },
      {
        title: "Pflege",
        content:
          "Spülmaschinengeeignet im oberen Korb; Handwäsche empfohlen, um das matte Finish zu erhalten.",
      },
    ],
  },
  "cast-kettlebell": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "حديد بكر مصبوب قطعة واحدة بالجاذبية مع قاعدة مسطحة دقيقة وطلاء بودرة خشن مطفي مصمم لتثبيت طباشير التمرين.",
      },
      {
        title: "طريقة التمرين",
        content:
          "مصممة لتمارين الأرجحة، الجوبلت سكوات، النهوض التركي، الكلين وحمل المزارع. مشمولة بضمان 10 سنوات على هيكل الحديد.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Fonte vierge coulée d'une seule pièce avec base usinée parfaitement plate et revêtement poudré mat texturé conçu pour retenir la magnésie.",
      },
      {
        title: "Comment s'entraîner",
        content:
          "Idéale pour swings, goblet squats, relevés turcs, cleans et marches du fermier. Garantie structurelle de 10 ans.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Aus einem Stück gegossenes Roheisen mit präzisionsgefräster ebener Standfläche und matter, griffiger Pulverbeschichtung für optimale Kreidehaftung.",
      },
      {
        title: "Training",
        content:
          "Gebaut für Swings, Goblet Squats, Turkish Get-ups, Cleans und Farmer Carries. Mit 10 Jahren Strukturgarantie auf das Eisen.",
      },
    ],
  },
  "hex-dumbbell-pair": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "يُباع كزوج متطابق. رؤوس سداسية من مطاط بكر منخفض الرائحة تحمي أرضية المنزل مع مقابض فولاذية صلبة بتخشين متوسط لثبات عالٍ مع العرق.",
      },
      {
        title: "طريقة التمرين",
        content:
          "مثالي للضغط، التجديف، السكوات المنفصل، الطعنات وتجديف البلانك دون أن يتدحرج بين المجموعات. مشمول بضمان 10 سنوات.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Vendus par paire assortie. Têtes hexagonales en caoutchouc vierge peu odorant protégeant vos sols et poignées en acier chromé moletées antidérapantes.",
      },
      {
        title: "Comment s'entraîner",
        content:
          "Parfaits pour développés, tirages, fentes bulgares et renegade rows sans rouler entre les séries. Garantie de 10 ans.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Verkauf als abgestimmtes Paar. Geruchsarme Vollgummi-Sechskantköpfe schützen den Boden, während mittelgerändelte Stahlgriffe auch bei Schweiß sicher sitzen.",
      },
      {
        title: "Training",
        content:
          "Ideal für Drücken, Rudern, Split Squats, Ausfallschritte und Renegade Rows ohne Wegrollen. Mit 10 Jahren Garantie.",
      },
    ],
  },
  "foam-roller": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "أبعاد 33 × 14 سم بطبقة خارجية من فوم EVA عالي الكثافة حول قلب ABS صلب يتحمّل حتى 220 كجم دون أن ينضغط.",
      },
      {
        title: "طريقة التمرين",
        content:
          "اقضِ 60–90 ثانية لكل مجموعة عضلية قبل التمرين لفتح مرونة الظهر العلوي أو بعده لتدليك الفخذين والجلوتس والسمانة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Format 33 cm × 14 cm en mousse EVA haute densité texturée autour d'un noyau creux rigide en ABS supportant jusqu'à 220 kg sans s'affaisser.",
      },
      {
        title: "Comment s'entraîner",
        content:
          "Consacrez 60 à 90 secondes par groupe musculaire avant la séance pour la mobilité thoracique ou après sur quadriceps, fessiers et mollets.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "33 cm × 14 cm hochdichtes EVA-Außenprofil um einen starren ABS-Hohlkern, belastbar bis 220 kg ohne Verformung.",
      },
      {
        title: "Training",
        content:
          "60–90 Sekunden pro Muskelgruppe vor dem Training für Brustwirbel-Mobilität oder danach für Oberschenkel, Gesäß und Waden.",
      },
    ],
  },
  "resistance-bands": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "مزيج قماش قطني مرن منسوج مع شريطي سيليكون داخليين لمنع التفاف الحزام أثناء السكوات والمشي الجانبي والـ Hip Thrust.",
      },
      {
        title: "طريقة التمرين",
        content:
          "استخدم الخفيفة للإحماء وشد الأكتاف، المتوسطة لجسور الجلوتس، والقوية لتنشيط السكوات. يشمل حقيبة حمل شبكية.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Tissage coton-élastique avec double bande silicone antidérapante à l'intérieur pour rester bien à plat lors des squats et hip thrusts.",
      },
      {
        title: "Comment s'entraîner",
        content:
          "Légère pour l'échauffement, Moyenne pour les ponts fessiers et Forte pour l'activation au squat. Pochette de transport en maille incluse.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Gewebter Baumwoll-Elastik-Mix mit zwei innenliegenden Silikonstreifen, damit die Bänder bei Squats, Lateral Walks und Hip Thrusts nicht aufrollen.",
      },
      {
        title: "Training",
        content:
          "Leicht zum Aufwärmen und für Pull-aparts, Mittel für Glute Bridges und Stark zur Squat-Aktivierung. Inklusive Mesh-Beutel.",
      },
    ],
  },
  "training-gloves": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "كف من شمواه المايكروفايبر مع وسائد فوم عالية الكثافة، ظهر شبكي مرن للتهوية ودعامة معصم لاصقة للتثبيت.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة تشريحية محكمة مع ألسنة سحب لخلع سريع. تُغسل يدوياً بماء بارد وتُجفّف بالهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Paume en suédine microfibre avec zones de mousse haute densité, dos en maille extensible respirante et bande de maintien poignet à velcro.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Ajustement anatomique près de la main avec languettes de retrait rapide. Lavage à la main à l'eau froide et séchage à l'air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Handfläche aus Mikrofaser-Velours mit gezielten Polsterzonen, atmungsaktiver Stretch-Mesh-Rücken und stützender Klett-Handgelenkbandage.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Anatomisch anliegende Passform mit Ausziehhilfen. Kalt per Hand waschen und an der Luft trocknen.",
      },
    ],
  },
  "jet-black-hooded-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة وتربروف بوليستر مسامية ببطانة شبكية ناعمة، سوستة أمامية كاملة، كابتشو برباط قابل للتعديل، جيوب جانبية، وأساور مطاطية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مضبوطة مع أساور متماسكة عند الكاحل. يُغسل بماء بارد بدورة لطيفة ويُجفّف بالهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile polyester ripstop respirante avec doublure mesh, zip intégral contrasté, capuche réglable, poches latérales et bords élastiqués.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique fuselée. Lavage délicat à froid et séchage sur cintre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Atmungsaktive Ripstop-Polyester-Shell mit weichem Mesh-Futter, durchgehendem Kontrast-Reißverschluss, verstellbarer Kapuze und Seitentaschen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Athletische reguläre Passform mit schmalem Beinabschluss. Kalt im Schonwaschgang waschen.",
      },
    ],
  },
  "charcoal-hooded-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة وتربروف خفيفة مقاومة للهواء بسوستة سوداء كاملة، كابتشو برباط، جيوب جانبية، وبنطلون رمادي فحمي متناسق.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مضبوط بخصر مطاطي مريح وأساور كاحل متماسكة. يُغسل بماء بارد مقلوباً.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile légère coupe-vent, zip noir intégral, capuche à cordon, poches zippées et pantalon fuselé anthracite assorti.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique fidèle à la taille avec taille élastiquée. Lavage à froid sur l'envers.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Leichte windabweisende Crinkle-Shell mit schwarzem Vollzip, verstellbarer Kapuze, Reißverschlusstaschen und passender Hose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Größengerechter athletischer Schnitt mit bequemem Stretchbund. Auf links kalt waschen.",
      },
    ],
  },
  "crimson-hooded-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "جاكيت وتربروف خفيف الوزن باللون الأحمر مع سوستة بيضاء وكابتشو برباط وجيوب جانبية، مع بنطلون أسود بـ 3 خطوط بيضاء.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة مناسبة للارتداء فوق التيشيرتات. يُغسل بماء بارد مع ألوان مشابهة ويُجفّف بالهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Veste légère rouge vif à zip blanc contrasté, capuche à cordon et poches latérales, associée à un pantalon noir 3 bandes.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique standard idéale en superposition. Lavage à froid avec des couleurs similaires.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Federleichte rote Shell-Jacke mit weißem Kontrast-Reißverschluss, Kapuze und Seitentaschen, kombiniert mit schwarzer 3-Streifen-Hose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Reguläre athletische Passform zum Layern. Kalt mit ähnlichen Farben waschen.",
      },
    ],
  },
  "sage-hooded-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة وتربروف سريعة الجفاف ببطانة شبكية للتهوية، سوستة بيضاء كاملة، كابتشو برباط، وبنطلون أخضر ميرمية متناسق.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة بخصر وأساور مطاطية. يُغسل بماء بارد بدورة لطيفة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile légère à séchage rapide avec doublure mesh, zip frontal blanc, capuche réglable et pantalon fuselé vert sauge assorti.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Silhouette athlétique décontractée à taille et chevilles élastiquées. Lavage délicat à froid.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Schnelltrocknende Shell mit atmungsaktivem Mesh-Futter, weißem Frontzip, verstellbarer Kapuze und passender salbeigrüner Hose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte athletische Silhouette mit elastischem Bund. Kalt im Schonwaschgang waschen.",
      },
    ],
  },
  "silver-mist-hooded-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة وتربروف خفيفة مقاومة للرذاذ بلون فضي فاتح مع 3 خطوط سوداء وأربطة سوداء وسوستة كاملة وبنطلون متناسق.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مضبوط بقصّة رياضية أنيقة. يُغسل بماء بارد مع ألوان مشابهة ويُجفّف بالهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile légère déperlante gris argent avec 3 bandes noires, cordons noirs, zip intégral et pantalon fuselé assorti.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique fidèle à la taille. Lavage à froid avec des couleurs similaires et séchage à l'air.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Leichte wasserabweisende Shell in Silbergrau mit schwarzen 3-Streifen, schwarzen Kordeln, Vollzip und passender Hose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Größengerechte athletische Passform. Kalt mit ähnlichen Farben waschen und an der Luft trocknen.",
      },
    ],
  },
  "petrol-thermal-puffer-jacket": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة خارجية مطفية مقاومة للماء مع حشو حراري خفيف الوزن، جيب صدر رأسي محكم بسوستة، كابتشو مبطن وجيوب جانبية دافئة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة شتوية مريحة تسمح بارتداء هودي أسفلها. يُغسل بماء بارد بدورة لطيفة ويُجفّف بالهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile ripstop mate déperlante avec garnissage isolant synthétique, poche poitrine zippée, capuche doublée et poches latérales.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe hivernale standard adaptée aux couches épaisses. Lavage délicat à froid.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Matte wasserabweisende Ripstop-Shell mit leichter Kunstdaunen-Isolierung, Brust-Reißverschlusstasche und gefütterter Kapuze.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Reguläre Winter-Passform mit Platz für einen Hoodie darunter. Kalt im Schonwaschgang waschen.",
      },
    ],
  },
  "midnight-navy-puffer-jacket": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة نايلون منسوجة مقاومة للطقس البارد مع حشو كثيف عالي العزل وسوستة كاملة وجيب صدر آمن وأساور محكمة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية شتوية مضبوطة المقاس. يُغسل بماء بارد بدورة لطيفة ويُجفّف مفروداً.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Nylon résistant aux intempéries avec garnissage haute densité, zip complet, poche poitrine sécurisée et poignets élastiqués.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Silhouette hivernale athlétique fidèle à la taille. Lavage délicat à froid et séchage à plat.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Wetterfestes Nylon mit dichter Kunstfaserfüllung, Sturmreißverschluss, Brusttasche und elastischen Ärmelabschlüssen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Größengerechte Winter-Silhouette. Kalt im Schonwaschgang waschen und liegend trocknen.",
      },
    ],
  },
  "jet-black-puffer-jacket": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة سوداء مطفية مانعة للرياح مع عزل حراري معاد تدويره، ياقة عالية بسوستة واقية للذقن وجيب صدر وجيوب جانبية مبطنة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة عصرية مريحة للارتداء اليومي في الشتاء. غسيل بارد بدورة لطيفة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile noire mate coupe-vent avec isolation recyclée, protège-menton zippé, poche poitrine et poches doublées polaire.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe moderne polyvalente pour le quotidien. Lavage délicat à froid.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Winddichte mattschwarze Shell mit recycelter Thermoisolierung, Kinnschutz, Brusttasche und Fleece-Seitentaschen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Moderne reguläre Passform für müheloses Layering. Kalt im Schonwaschgang waschen.",
      },
    ],
  },
  "olive-3stripe-puffer-jacket": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة زيتونية ثقيلة مقاومة للماء مع حشو شتوي سميك، بطانة كابتشو من الفليس البني الدافئ، 3 خطوط بيضاء على الأكمام وأساور فيلكرو.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة شتوية مريحة مع أربطة تضييق للكابتشو والحافة السفلية. غسيل بارد لطيف وتجفيف بالهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile olive épaisse déperlante, doublure de capuche en micropolaire brune, 3 bandes blanches et poignets velcro ajustables.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe hivernale ample avec capuche et ourlet réglables. Lavage délicat à froid.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Schwere wasserabweisende Shell in Oliv mit warmer brauner Microfleece-Kapuze, weißen 3-Streifen und Klett-Ärmelbündchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte Winter-Passform mit verstellbarer Kapuze und Saum. Kalt im Schonwaschgang waschen.",
      },
    ],
  },
  "glacier-white-puffer-jacket": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة بيضاء ثلجية مقاومة للماء والبقع مع حشو شتوي عالي التدفئة، غطاء أمامي مانع للرياح، أربطة تضييق و3 خطوط سوداء على الأكمام.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية شتوية مريحة. يُغسل منفرداً بماء بارد بدورة لطيفة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile blanc glacier déperlante et anti-taches, rabat coupe-vent dissimulé, cordons réglables et 3 bandes noires.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe hivernale décontractée. Laver séparément à froid sur cycle délicat.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Schmutz- und wasserabweisende weiße Shell mit hoher Isolierung, verdeckter Windschutzleiste und schwarzen 3-Streifen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte sportliche Winter-Passform. Separat kalt im Schonwaschgang waschen.",
      },
    ],
  },
  "al-ahly-home-jersey": {
    en: [
      {
        title: "Details",
        content:
          "100% recycled polyester athletic interlock with moisture-wicking finish, gold 3-stripe shoulder trim, ribbed crew neck, and ventilated side mesh panels.",
      },
      {
        title: "Fit and care",
        content:
          "Athletic regular match fit. Machine wash cold inside out, do not iron prints, hang dry.",
      },
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "بوليستر رياضي خفيف 100% بتقنية طرد العرق، 3 خطوط ذهبية على الأكتاف، ياقة دائرية مطاطية، وجوانب مسامية للتهوية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية قياسية. يُغسل بماء بارد مقلوباً دون كي الطباعة ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Interlock 100 % polyester respirant anti-transpiration, 3 bandes dorées aux épaules, col rond côtelé et empiècements latéraux ventilés.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique standard. Laver à froid sur l’envers, ne pas repasser les flocages, sécher à l’air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "100 % atmungsaktiver Polyester-Interlock mit Feuchtigkeitsmanagement, goldenen 3-Streifen an den Schultern und belüfteten Seiteneinsätzen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Sportliche Regular-Fit-Passform. Auf links kalt waschen, Drucke nicht bügeln, lufttrocknen.",
      },
    ],
  },
  "al-ahly-away-jersey": {
    en: [
      {
        title: "Details",
        content:
          "Lightweight black jacquard-striped polyester with moisture-wicking finish, contrast white 3-stripe shoulders, ribbed crew collar, and breathable mesh back.",
      },
      {
        title: "Fit and care",
        content:
          "Athletic regular match fit. Machine wash cold inside out, do not iron prints, hang dry.",
      },
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة بوليستر سوداء مقلمة بنقشة الجاكار طاردة للعرق مع 3 خطوط بيضاء على الأكتاف وياقة مطاطية وظهر مسامي للتهوية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية قياسية. يُغسل بماء بارد مقلوباً دون كي الطباعة ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Polyester jacquard noir léger à rayures verticales, 3 bandes blanches aux épaules, col côtelé et dos en maille respirante.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique standard. Laver à froid sur l’envers, ne pas repasser les flocages, sécher à l’air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Leichtes schwarzes Jacquard-Polyester mit Feuchtigkeitsmanagement, weißen 3-Streifen an den Schultern und atmungsaktivem Mesh-Rücken.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Sportliche Regular-Fit-Passform. Auf links kalt waschen, Drucke nicht bügeln, lufttrocknen.",
      },
    ],
  },
  "al-ahly-third-jersey": {
    en: [
      {
        title: "Details",
        content:
          "Deep navy athletic knit with tonal diagonal stripe texture, gold 3-stripe shoulder and sleeve-cuff detailing, moisture-wicking finish, and ribbed crew collar.",
      },
      {
        title: "Fit and care",
        content:
          "Athletic regular match fit. Machine wash cold inside out, do not iron prints, hang dry.",
      },
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "نسيج رياضي كحلي داكن بنقشة قطرية خفيفة مع 3 خطوط ذهبية على الأكتاف وحواف الأكمام وخامة طاردة للعرق وياقة مطاطية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية قياسية. يُغسل بماء بارد مقلوباً دون كي الطباعة ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Maille marine à motif diagonal ton sur ton, 3 bandes et bordures dorées aux épaules et poignets, finition anti-transpiration.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique standard. Laver à froid sur l’envers, ne pas repasser les flocages, sécher à l’air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Tiefblauer Funktionsstrick mit tonalem Diagonalmuster, goldenen 3-Streifen an Schultern und Ärmelbündchen sowie Feuchtigkeitsmanagement.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Sportliche Regular-Fit-Passform. Auf links kalt waschen, Drucke nicht bügeln, lufttrocknen.",
      },
    ],
  },
  "spiderman-school-bag-set": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "واجهة 3D من خامة EVA المقاومة للماء مع جسم بوليستر عالي الكثافة، جيبان رئيسيان واسعان، لانش باج مبطّن حرارياً، ومقلمة صلبة متناسقة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مثالي لطلاب المرحلة الابتدائية (16 بوصة) مع أحزمة كتف مبطّنة قابلة للتعديل. يُنظّف بمسحة قماش مبلل.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Coque avant 3D en EVA déperlante avec corps en polyester haute densité, deux compartiments principaux, sac goûter isotherme et trousse rigide assortie.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format idéal pour l’école primaire (40 cm) avec bretelles réglables matelassées. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Robuste, wasserabweisende 3D-EVA-Frontschale mit hochdichtem Polyester, zwei Hauptfächern, isolierter Lunchbag und passendem Hartschalen-Mäppchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Ideal für Grundschulkinder (16 Zoll Höhe) mit verstellbaren gepolsterten Gurten. Mit einem feuchten Tuch abwischen.",
      },
    ],
  },
  "captain-america-school-bag-set": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "واجهة 3D لامعة ومقاومة للصدمات مع سحّابات مقوّاة، مساحة واسعة للكتب والدفاتر، لانش باج حراري، ومقلمة متناسقة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مثالي لطلاب المرحلة الابتدائية (16 بوصة) مع أحزمة مبطّنة قابلة للتعديل. يُنظّف بمسحة قماش مبلل.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Façade rigide 3D brillante avec fermetures renforcées, grand compartiment cahiers, sac goûter isotherme et trousse assortie.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format idéal pour l’école primaire (40 cm) avec bretelles réglables rembourrées. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Glänzende 3D-EVA-Hartschalenfront mit verstärkten Reißverschlüssen, geräumigem Bücherfach, isolierter Lunchbag und passendem Mäppchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Ideal für Grundschulkinder (16 Zoll Höhe) mit gepolsterten verstellbaren Gurten. Mit einem feuchten Tuch abwischen.",
      },
    ],
  },
  "unicorn-school-bag-set": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "واجهة يونيكورن 3D مقاومة للماء مع مساحة داخلية واسعة للكتب والملفات، لانش باج حراري سهل التنظيف، ومقلمة متناسقة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مثالي لطلاب المرحلة الابتدائية (16 بوصة) مع أحزمة مريحة مبطّنة. يُنظّف بمسحة قماش مبلل.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Panneau Licorne 3D EVA déperlant, grand compartiment pour cahiers et classeurs, sac goûter isotherme facile à nettoyer et trousse assortie.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format idéal pour l’école primaire (40 cm) avec bretelles ergonomiques matelassées. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Wasserabweisende 3D-EVA-Einhorn-Front, geräumiges Hauptfach für Hefte und Mappen, abwischbare isolierte Lunchbag und passendes Mäppchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Ideal für Grundschulkinder (16 Zoll Höhe) mit ergonomisch gepolsterten Gurten. Mit einem feuchten Tuch abwischen.",
      },
    ],
  },
  "kuromi-school-bag-set": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "هيكل 3D باستيل مقاوم للماء مع حواف لامعة، جيبان رئيسيان واسعان، لانش باج مبطّن حرارياً، ومقلمة بسحّاب متناسقة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مثالي لطلاب المرحلة الابتدائية (16 بوصة) مع أحزمة كتف مبطّنة قابلة للتعديل. يُنظّف بمسحة قماش مبلل.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Coque 3D pastel déperlante à passepoil irisé, double compartiment principal, sac goûter isotherme et trousse zippée assortie.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format idéal pour l’école primaire (40 cm) avec bretelles réglables matelassées. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Wasserabweisende Pastell-3D-EVA-Schale mit schimmernder Paspelierung, zwei Hauptfächern, isolierter Lunchbag und passendem Mäppchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Ideal für Grundschulkinder (16 Zoll Höhe) mit verstellbaren gepolsterten Schultergurten. Mit einem feuchten Tuch abwischen.",
      },
    ],
  },
  "frozen-school-bag-set": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "واجهة فروزن 3D من خامة EVA المقاومة للماء مع جسم بوليستر متين باللون التركواز والموف، جيبان واسعان، لانش باج حراري، ومقلمة متناسقة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مثالي لطلاب المرحلة الابتدائية (16 بوصة) مع أحزمة مبطّنة قابلة للتعديل. يُنظّف بمسحة قماش مبلل.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Façade 3D EVA La Reine des Neiges déperlante, corps en polyester aqua et violet résistant, deux compartiments spacieux, sac goûter isotherme et trousse assortie.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format idéal pour l’école primaire (40 cm) avec bretelles réglables matelassées. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Wasserabweisende 3D-EVA-Frozen-Front mit robustem Polyester in Aqua und Lila, zwei geräumigen Fächern, isolierter Lunchbag und passendem Mäppchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Ideal für Grundschulkinder (16 Zoll Höhe) mit verstellbaren gepolsterten Gurten. Mit einem feuchten Tuch abwischen.",
      },
    ],
  },
  "sofia-school-bag-set": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "واجهة الأميرة صوفيا 3D اللامعة، مساحة واسعة للكتب والملفات، لانش باج مبطّن حرارياً، ومقلمة صلبة متناسقة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس مثالي لطلاب المرحلة الابتدائية (16 بوصة) مع أحزمة كتف مبطّنة قابلة للتعديل. يُنظّف بمسحة قماش مبلل.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Panneau 3D EVA brillant Princesse Sofia, grand compartiment cahiers et classeurs, sac goûter isotherme doublé et trousse rigide assortie.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format idéal pour l’école primaire (40 cm) avec bretelles réglables matelassées. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Glänzende 3D-EVA-Front mit Sofia der Ersten, geräumiges Bücher- und Mappenfach, thermoisolierte Lunchbag und passendes Mäppchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Ideal für Grundschulkinder (16 Zoll Höhe) mit verstellbaren gepolsterten Schultergurten. Mit einem feuchten Tuch abwischen.",
      },
    ],
  },
  "sand-fleece-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "80% قطن ممشّط و20% بوليستر ميلتون شتوي 380 جرام مبطّن، كابتشو مزدوج، جيب أمامي، أساور مطاطية، وجيوب جانبية بسحّاب في البنطلون.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة. يُغسل بماء بارد مقلوباً مع ألوان مشابهة ويُجفف بدرجة منخفضة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "80 % coton peigné / 20 % polyester recyclé 380 g/m², molleton gratté, capuche doublée, poche kangourou et poches zippées sur le jogging.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique décontractée. Laver à froid sur l’envers avec des couleurs similaires.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "80 % gekämmte Baumwolle / 20 % recyceltes Polyester, 380-gsm-Winterfleece, doppellagige Kapuze, Kängurutasche und Reißverschlusstaschen an der Jogginghose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte sportliche Passform. Auf links kalt mit ähnlichen Farben waschen.",
      },
    ],
  },
  "cobalt-fleece-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "80% قطن ممشّط و20% بوليستر ميلتون 380 جرام مع أربطة بنفس اللون، جيب أمامي، وبنطلون جوجر بخصر مطاطي.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة. يُغسل بماء بارد مقلوباً مع ألوان مشابهة ويُجفف بدرجة منخفضة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "80 % coton peigné / 20 % polyester recyclé 380 g/m², cordons ton sur ton, poche kangourou et jogging fuselé à taille élastique.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique décontractée. Laver à froid sur l’envers avec des couleurs similaires.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "80 % gekämmte Baumwolle / 20 % recyceltes Polyester, 380-gsm-Winterfleece mit tonalen Kordeln, Kängurutasche und schmaler Jogginghose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte sportliche Passform. Auf links kalt mit ähnlichen Farben waschen.",
      },
    ],
  },
  "sky-black-fleece-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "هودي سماوي من القطن الميلتون 380 جرام مع بنطلون جوجر أسود بنفس الثقل بخصر مطاطي وأربطة وجيوب بسحّاب.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة. يُغسل بماء بارد مقلوباً مع ألوان مشابهة ويُجفف بدرجة منخفضة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Sweat à capuche bleu ciel en molleton gratté 380 g/m² assorti à un jogging noir fuselé avec cordon et poches zippées.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique décontractée. Laver à froid sur l’envers avec des couleurs similaires.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Himmelblauer 380-gsm-Fleece-Hoodie kombiniert mit gleich schwerer tiefschwarzer Jogginghose mit Kordelzug und Reißverschlusstaschen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte sportliche Passform. Auf links kalt mit ähnlichen Farben waschen.",
      },
    ],
  },
  "white-black-fleece-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "هودي أبيض من القطن الميلتون 380 جرام بأربطة بطرف معدني مع بنطلون جوجر أسود بخصر وأساور مطاطية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة. يُغسل الهودي الأبيض منفرداً عن البنطلون الأسود بماء بارد.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Sweat à capuche blanc en molleton 380 g/m² à embouts métal et jogging noir fuselé à taille élastique et chevilles côtelées.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique décontractée. Laver le haut blanc et le jogging noir séparément à froid.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Weißer 380-gsm-Fleece-Hoodie mit Metall-Kordelenden und tiefschwarze Jogginghose mit elastischem Bund und Rippbündchen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte sportliche Passform. Weißes Oberteil und schwarze Hose separat kalt waschen.",
      },
    ],
  },
  "forest-green-backpack": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة نايلون متينة مقاومة للماء مع سحّابات كريمي متباينة، جيب داخلي مبطّن للكتب، جيبان أماميان منظمان، حاملات زجاجات جانبية، وميدالية دبدوب قابلة للفصل.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس 17 بوصة مناسب للمدرسة اليومية مع أحزمة مبطّنة قابلة للتعديل. يُنظّف بقطعة قماش مبللة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Nylon déperlant résistant avec zips crème contrastés, compartiment intérieur rembourré, deux poches avant et porte-clés peluche amovible.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format scolaire 43 cm avec bretelles réglables matelassées. Nettoyer à l’éponge humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Strapazierfähiges wasserabweisendes Nylon mit cremefarbenen Reißverschlüssen, gepolstertem Innenfach, zwei Fronttaschen und abnehmbarem Teddy-Anhänger.",
      },
      {
        title: "Passform und Pflege",
        content:
          "17-Zoll-Schulformat mit verstellbaren gepolsterten Gurten. Mit feuchtem Tuch abwischen.",
      },
    ],
  },
  "cat-dusty-rose-backpack": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "كانفاس بوليستر 600D مقاوم للاحتكاك مع قاعدة مقوّاة، جيب رئيسي واسع للكتب واللابتوب، جيب أمامي بسحّاب، ومقبض علوي متين.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس 17 بوصة مناسب للمدرسة والجامعة مع أحزمة مبطّنة قابلة للتعديل. يُمسح بقطعة قماش مبللة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Toile polyester 600D résistante à l’abrasion avec fond renforcé, grand compartiment A4/ordinateur, poche avant zippée et poignée supérieure.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format 43 cm pour l’école ou le campus avec bretelles rembourrées réglables. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Abriebfestes 600D-Polyester-Canvas mit verstärktem Boden, geräumigem A4-/Laptop-Hauptfach, Front-Reißverschlusstasche und Tragegriff.",
      },
      {
        title: "Passform und Pflege",
        content:
          "17-Zoll-Schul- und Campus-Format mit gepolsterten verstellbaren Gurten. Feucht abwischen.",
      },
    ],
  },
  "cat-charcoal-backpack": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "خامة بوليستر 600D ثقيلة، جيب أمامي أفقي بسحّاب بعرض الشنطة، خياطة مقوّاة، ظهر مبطّن، وفواصل داخلية للكتب أو لابتوب 15 بوصة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس 17 بوصة للاستخدام اليومي والمدرسة مع أحزمة مريحة. يُمسح بقطعة قماش مبللة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Polyester 600D robuste, poche frontale zippée pleine largeur, coutures renforcées, dos matelassé et séparateur interne pour ordinateur 15 pouces.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format 43 cm pour l’école et les trajets quotidiens avec bretelles ergonomiques. Nettoyer avec un chiffon humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Robustes 600D-Polyester, durchgehende Front-Reißverschlusstasche, verstärkte Nähte, gepolsterter Rücken und 15-Zoll-Laptopfach.",
      },
      {
        title: "Passform und Pflege",
        content:
          "17-Zoll-Format für Schule und Alltag mit ergonomischen Schultergurten. Feucht abwischen.",
      },
    ],
  },
  "golden-star-backpack": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "بوليستر مقاوم للماء باللون الأسود والفضي المموّه، جيبان رئيسيان واسعان، جيب أمامي بغطاء، مقلمة جانبية قابلة للفصل، وظهر مبطّن.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس 17 بوصة مناسب للمدرسة والرياضة مع أحزمة مبطّنة قابلة للتعديل. يُنظّف بقطعة قماش مبللة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Polyester déperlant noir et camo argenté, deux grands compartiments, poche avant zippée, trousse latérale amovible et dos matelassé.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Format 43 cm école et sport avec bretelles réglables matelassées. Nettoyer à l’éponge humide.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Wasserabweisendes Polyester in Schwarz/Silber-Camo, zwei geräumige Hauptfächer, Fronttasche, abnehmbares Seiten-Mäppchen und gepolsterter Rücken.",
      },
      {
        title: "Passform und Pflege",
        content:
          "17-Zoll-Schul- und Sportformat mit verstellbaren gepolsterten Gurten. Mit feuchtem Tuch reinigen.",
      },
    ],
  },
  "mens-parachute-cargo-pants": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "نايلون ريبستوب خفيف 100% مقاوم للماء مع كسرات مريحة عند الركبة، جيوب كارجو بغطاء، جيوب جانبية، وأربطة مطاطية للخصر والكاحل.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة باراشوت مريحة ويمكن تضييق الكاحل بسهولة. يُغسل بماء بارد بدورة لطيفة ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Nylon ripstop froissé 100 % déperlant avec plis aux genoux, poches cargo à rabat, poches latérales et cordons de serrage taille et chevilles.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe parachute décontractée ajustable aux chevilles. Lavage à froid cycle délicat ; séchage sur cintre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Leichtes wasserabweisendes 100 %-Nylon-Ripstop mit Kniefalten, Klappen-Cargotaschen, Seitentaschen und Kordelzug an Bund und Saum.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte Parachute-Passform, am Knöchel verstellbar. Kalt im Schonwaschgang waschen, lufttrocknen.",
      },
    ],
  },
  "womens-parachute-cargo-pants": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "نايلون خفيف مسامي مقاوم للماء بخصر مرتفع مطاطي مع أربطة، جيوب كارجو بأحزمة وإبزيم معدني، وحواف سفلية قابلة للتضييق.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة باراشوت مريحة بخصر مرتفع. يُغسل بماء بارد مقلوباً بدورة لطيفة ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Nylon froissé respirant déperlant, taille haute smockée à cordon, poches cargo à sangles et boucles, chevilles réglables.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe parachute taille haute décontractée. Lavage à froid sur l’envers ; séchage à l’air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Atmungsaktives wasserabweisendes Crinkle-Nylon mit High-Waist-Kordelzugbund, Schnallen-Cargotaschen und verstellbaren Säumen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte High-Waist-Parachute-Passform. Auf links kalt im Schonwaschgang waschen, lufttrocknen.",
      },
    ],
  },
  "air-max-plus-3-navy": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "جزء علوي من الشبكة المسامية مدعّم بطبقات TPU على الكعب والجانبين، توسيد Tuned Air ثنائي الغرف، ونعل مطاطي عالي الثبات.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاسات أوروبية قياسية مع دعم مريح للكاحل. يُنظّف بفرشاة ناعمة ومنظف أحذية لطيف.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Tige en mesh respirant renforcée par des empiècements TPU moulés, amorti Tuned Air double chambre et semelle extérieure en caoutchouc adhérente.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille EU standard avec maintien confortable de la cheville. Nettoyer avec une brosse douce.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Atmungsaktives Mesh-Obermaterial mit geformten TPU-Overlays, Doppelkammer-Tuned-Air-Dämpfung und griffiger Gummi-Außensohle.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fällt größengetreu in EU-Größen aus. Mit weicher Bürste und mildem Sneaker-Reiniger pflegen.",
      },
    ],
  },
  "air-max-plus-3-volt": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "شبكة وجلد صناعي بتدرج أخضر فسفوري، مشبك كعب TPU متين، وسائد هوائية Tuned Air، ونعل مطاطي مقاوم للتآكل.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاسات أوروبية قياسية مع بطانة كاحل مريحة. يُنظّف بقطعة قماش مبللة وفرشاة ناعمة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Tige en mesh quadrillé et cuir synthétique à dégradé volt, clip talon TPU moulé, unités Tuned Air et semelle caoutchouc robuste.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille EU standard avec col rembourré. Nettoyer à l’aide d’un chiffon humide et d’une brosse douce.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Grid-Mesh und Kunstleder mit Neon-Volt-Verlauf, geformter TPU-Fersenclip, Tuned-Air-Dämpfung und langlebige Gummi-Außensohle.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fällt größengetreu in EU-Größen aus. Mit feuchtem Tuch und weicher Bürste reinigen.",
      },
    ],
  },
  "air-max-plus-3-black-white": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "شبكة سوداء مسامية وطبقات جلد صناعي، هيكل كعب TPU لامع، وسائد Tuned Air ظاهرة في نعل أبيض متباين، ونعل سفلي مطاطي أسود.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاسات أوروبية قياسية. يُمسح بقطعة قماش مبللة وصابون لطيف ويُجفف بعيداً عن الحرارة المباشرة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Mesh noir respirant et renforts synthétiques, clip talon TPU brillant, unités Tuned Air dans une semelle blanche et semelle extérieure noire.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille EU standard. Nettoyer au chiffon humide avec du savon doux et laisser sécher à l’air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Atmungsaktives schwarzes Mesh mit Kunstleder-Overlays, glänzender TPU-Fersenclip, sichtbare Tuned-Air-Elemente in weißer Mittelsohle.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fällt größengetreu in EU-Größen aus. Mit feuchtem Tuch und milder Seife reinigen und lufttrocknen.",
      },
    ],
  },
  "air-max-plus-3-crimson": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "شبكة سوداء وجلد صناعي مع لسان وحلقات أربطة حمراء، خطوط TPU بيضاء على الجانبين والكعب، وتوسيد Tuned Air أحمر ظاهر.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاسات أوروبية قياسية. يُنظّف بلطف بفرشاة ناعمة ومنظف أحذية ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Tige superposée en mesh noir et cuir synthétique, languette rouge carmin, lignes TPU blanches et semelle Tuned Air teintée rouge.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille EU standard. Nettoyer délicatement avec une brosse douce et laisser sécher à l’air.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Schwarzes Mesh und Kunstleder, karmesinrote Zunge und Schnürschlaufen, weiße TPU-Linien und rot getönte Tuned-Air-Mittelsohle.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fällt größengetreu in EU-Größen aus. Sanft mit weicher Bürste reinigen und lufttrocknen.",
      },
    ],
  },
  "adidas-trefoil-fleece-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "80% قطن و20% بوليستر ميلتون شتوي مبطّن مع شعار Trefoil مطبوع، كابتشو مزدوج بأربطة، وبنطلون جوجر بخصر مطاطي.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية مريحة. يُغسل بماء بارد مقلوباً ولا يُكوى فوق الشعار.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "80 % coton / 20 % polyester recyclé, molleton gratté épais, logo Trèfle sérigraphié, capuche doublée et jogging taille élastique.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique décontractée. Laver à froid sur l’envers ; ne pas repasser le logo.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "80 % Baumwolle / 20 % recyceltes Polyester, schweres Fleece mit Trefoil-Print, doppellagige Kapuze und Jogginghose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Entspannte sportliche Passform. Auf links kalt waschen, Logo nicht bügeln.",
      },
    ],
  },
  "white-mesh-running-sneakers": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "جزء علوي من الشبكة المسامية مع دعامات جانبية وبطانة كاحل ناعمة ونعل EVA خفيف ومقاوم للصدمات.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاسات أوروبية قياسية للجري والمشي اليومي. يُنظّف بقطعة قماش مبللة وصابون لطيف.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Empeigne en mesh respirant, renforts synthétiques, doublure de col anthracite douce, semelle mousse EVA et semelle caoutchouc.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille EU standard. Nettoyer au chiffon humide avec du savon doux.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Atmungsaktives Mesh-Obermaterial, synthetische Overlays, weiches Kragenfutter, gedämpfte EVA-Mittelsohle und Gummi-Profil.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fällt größengetreu in EU-Größen aus. Mit feuchtem Tuch und milder Seife reinigen.",
      },
    ],
  },
  "camo-sport-clogs": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "فوم ناعم مقولب بنقشة مموّهة، فرش داخلي مريح، حزام خلفي متحرك للارتداء السريع أو الثابت، ونعل لا يترك أثراً.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة مريحة وواسعة. يُشطف بماء بارد وصابون لطيف ويُحفظ بعيداً عن الحرارة المباشرة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Mousse souple moulée motif camo ardoise, assise plantaire texturée, bride arrière pivotante et semelle non marquante.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe ample confortable. Rincer à l’eau fraîche et au savon doux.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Weicher geformter Schaum im Schiefer-Camo-Look, strukturiertes Fußbett, schwenkbarer Fersenriemen und abriebfeste Sohle.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Lockere Passform. Mit kaltem Wasser und milder Seife abspülen.",
      },
    ],
  },
  "grey-camo-polo-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "تيشيرت بولو بيكيه قطني مسامي بياقة وأكمام بيضاء متباينة مع بنطلون جوجر صيفي خفيف.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية قياسية. يُغسل بماء بارد مع ألوان مشابهة ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Polo en micro-piqué respirant à col et bordures blancs, assorti à un jogging léger fuselé.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique standard. Lavage à froid avec des couleurs similaires.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Atmungsaktives Mikro-Piqué-Poloshirt mit weißem Kragen, kombiniert mit leichter schmaler Sommer-Jogginghose.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Sportliche Regular-Fit-Passform. Kalt mit ähnlichen Farben waschen.",
      },
    ],
  },
  "burgundy-camo-polo-tracksuit": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "تيشيرت بولو قطني خفيف ومسامي بياقة بيضاء متباينة مع بنطلون جوجر صيفي أسود بأربطة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "قصّة رياضية قياسية. يُغسل بماء بارد مقلوباً ويُجفف في الهواء.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Polo léger en piqué coton mélangé à col blanc contrasté et jogging d’été noir à cordon.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Coupe athlétique standard. Lavage à froid sur l’envers ; sécher à l’air libre.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Leichtes Piqué-Poloshirt mit weißem Kragen und passende schwarze Sommer-Jogginghose mit Kordelzug.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Sportliche Regular-Fit-Passform. Auf links kalt waschen, lufttrocknen.",
      },
    ],
  },
  "matte-white-shaker-bottle": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "بولي بروبيلين غذائي خالي من BPA بلمسة مطفية وتدريج قياس بارز وغطاء محكم الإغلاق وحلقة حمل مدمجة.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مناسب لحوامل الأكواب القياسية وآمن للرف العلوي في غسالة الأطباق. يُشطف بعد الاستخدام مباشرة.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Polypropylène alimentaire sans BPA finition mate, graduations ml/oz en relief, couvercle vissé étanche et boucle de transport.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Compatible porte-gobelets standard. Passe au panier supérieur du lave-vaisselle.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Lebensmittelechtes BPA-freies Polypropylen mit mattem Finish, geprägter ml/oz-Skala, dichtem Schraubdeckel und Trageschlaufe.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Passt in gängige Getränkehalter. Spülmaschinenfest im oberen Fach.",
      },
    ],
  },
  "cougar-active-skates-black-mint": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "هيكل PP مقولب مقاوم للصدمات، بطانة شبكية قابلة للفك والغسل، إغلاق بأربطة وإبزيمين، شاسيه ألمنيوم CNC، وعجلات PU مقاس 80 مم.",
      },
      {
        title: "المقاس والعناية",
        content:
          "ثبات عالٍ ودعم محكم للكاحل. يُمسح الهيكل بعد التمرين وتُبدّل مواقع العجلات دورياً.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Coque PP moulée résistante aux chocs, chausson amovible respirant, platine aluminium CNC et roues PU 80 mm 85A.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Maintien ajusté de la cheville. Essuyer la coque après sortie et permuter les roues régulièrement.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Stoßfeste PP-Hartschale, herausnehmbarer atmungsaktiver Innenschuh, CNC-Aluminiumschiene und 80-mm-85A-PU-Rollen.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fester Halt am Knöchel. Schale nach dem Fahren abwischen und Rollen regelmäßig rotieren.",
      },
    ],
  },
  "cougar-future-skates-cyan": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "هيكل سماوي بفتحات تهوية، بطانة مريحة، إغلاق ثلاثي (أربطة + حزام 45° + إبزيم علوي)، رمان بلي ABEC-7 وفرامل خلفية.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس قابل للتعديل بضغطة زر. يُنظّف بقطعة قماش مبللة ويُتجنّب الماء لحماية رمان البلي.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Coque cyan ventilée, chausson confort, triple serrage, platine renforcée, roulements ABEC-7 et frein arrière.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille ajustable par bouton-poussoir. Éviter les flaques d’eau pour préserver les roulements.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Belüftete Cyan-Schale, weicher Komfort-Innenschuh, Dreifach-Verschluss, ABEC-7-Lager und Fersenbremse.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Per Knopfdruck größenverstellbar. Pfützen meiden, um die Kugellager zu schonen.",
      },
    ],
  },
  "cougar-sgs-pro-skates-black": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "هيكل فري اسكيت عالي الكثافة بواقي جانبي قابل للتبديل، شاسيه ألمنيوم CNC أسود، عجلات PU مقاس 87.5 مم، ورمان بلي ABEC-9.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاسات أوروبية قياسية ببطانة داخلية مريحة. يُنصح بفحص مسامير العجلات قبل اللعب وإبقاء الرمان جافاً.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "Coque freeskate haute densité à sliders remplaçables, platine CNC noire, roues PU 87,5 mm et roulements ABEC-9.",
      },
      {
        title: "Coupe et entretien",
        content:
          "Taille EU standard avec chausson confort. Vérifier le serrage des axes avant chaque session.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "Hochdichte Freeskate-Schale mit austauschbaren Slidern, schwarze CNC-Schiene, 87,5-mm-PU-Rollen und ABEC-9-Lager.",
      },
      {
        title: "Passform und Pflege",
        content:
          "Fällt größengetreu in EU-Größen aus. Achsschrauben vor jeder Fahrt prüfen und Lager trocken halten.",
      },
    ],
  },
  "mountain-bike-26-black-lime": {
    en: [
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
    ],
    ar: [
      {
        title: "التفاصيل",
        content:
          "دراجة جبلية مقاس 26 بوصة بهيكل معزّز باللون الأسود المطفي والليموني، مساعد أمامي تلسكوبي، فرامل ديسك ميكانيكية أمامية وخلفية، نظام سرعات SunRun بـ 21 سرعة (3×7)، جنوط ألمنيوم ورفرف أمامي.",
      },
      {
        title: "المقاس والعناية",
        content:
          "مقاس 26 بوصة مناسب للركاب بطول تقريبي 155–185 سم مع مقعد قابل للتعديل السريع. حافظ على تشحيم الجنزير وفحص شد أسلاك الفرامل وضغط الإطارات بانتظام.",
      },
    ],
    fr: [
      {
        title: "Détails",
        content:
          "VTT tout-terrain 26 pouces avec cadre renforcé noir mat et citron vert, fourche télescopique, freins à disque mécaniques avant/arrière, transmission SunRun 3x7 (21 vitesses), jantes alliage et garde-boue.",
      },
      {
        title: "Taille et entretien",
        content:
          "Les roues 26 pouces conviennent aux cyclistes d’environ 155 à 185 cm grâce à la selle à serrage rapide. Lubrifiez légèrement la chaîne et vérifiez régulièrement freins et pression des pneus.",
      },
    ],
    de: [
      {
        title: "Details",
        content:
          "26-Zoll-Gelände-Mountainbike mit verstärktem Rahmen in Mattschwarz und Limette, Teleskop-Federgabel, mechanischen Scheibenbremsen vorne/hinten, SunRun 3x7 (21-Gang) Schaltung, Alufelgen und Schutzblech.",
      },
      {
        title: "Größe und Pflege",
        content:
          "26-Zoll-Laufräder eignen sich für Fahrer von ca. 155–185 cm mit schnell verstellbarem Sattel. Kette leicht ölen sowie Bremszüge und Reifendruck regelmäßig prüfen.",
      },
    ],
  },
};

export function localizeProductAccordions(
  slug: string,
  fallback: ProductAccordion[],
  locale: Locale
): ProductAccordion[] {
  const pair = PRODUCT_ACCORDION_TRANSLATIONS[slug]?.[locale];
  if (!pair) return fallback;
  return [pair[0], pair[1], SHIPPING_ACCORDION_BY_LOCALE[locale]];
}

export interface JournalBodyTranslationFields {
  date: string;
  inline_caption: string;
  in_short: string[];
  intro: string;
  sections: JournalArticle["sections"];
}

/**
 * Full body translations for all 3 journal articles across en, ar, fr, de.
 */
export const JOURNAL_BODY_TRANSLATIONS: Record<
  string,
  LocalizedRecord<JournalBodyTranslationFields>
> = {
  "how-much-protein-do-you-really-need": {
    en: {
      date: "November 4, 2026",
      inline_caption: "One scoop of Whey Isolate: 25 g of protein in ten seconds.",
      in_short: [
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
    },
    ar: {
      date: "4 نوفمبر 2026",
      inline_caption: "سكوب واحد من واي أيزوليت: 25 جم بروتين في عشر ثوانٍ.",
      in_short: [
        "استهدف 1.6 إلى 2.2 جم بروتين لكل كجم من وزن جسمك يومياً.",
        "قسّم الكمية على 3 أو 4 وجبات بمعدل 25 إلى 40 جم في الوجبة.",
        "اضبط الإجمالي اليومي أولاً قبل التفكير في توقيت البروتين.",
      ],
      intro:
        "اسأل خمسة أشخاص في الجيم عن كمية البروتين التي تحتاجها وستحصل على خمس إجابات مختلفة، أغلبها مبالغ فيها. الأبحاث العلمية أبسط وأهدأ بكثير، والطريقة كلها تتسع في ملاحظة صغيرة.",
      sections: [
        {
          heading: "ابدأ بوزن جسمك",
          paragraphs: [
            "احتياجك من البروتين يرتبط بوزن جسمك وليس بمدى صعوبة التمرين الأخير. مراجعة علمية عام 2018 شملت 49 دراسة وجدت أن بناء العضلات يصل إلى ذروته حول 1.6 جم بروتين لكل كجم يومياً، ويستمر بعض الرياضيين في الاستفادة حتى 2.2 جم؛ وبعد ذلك لا تُظهر الدراسات زيادة عضلية إضافية.",
            "لشخص وزنه 75 كجم، يعني ذلك 120 إلى 165 جم يومياً. إذا كنت تتمرن مرتين أو ثلاث مرات أسبوعياً فابقَ قرب الحد الأدنى، وإذا كنت تتمرن بقوة أغلب الأيام فاقترب من الحد الأعلى.",
          ],
        },
        {
          heading: "وزّعه على مدار اليوم",
          paragraphs: [
            "يستفيد جسمك من البروتين بشكل أفضل عند توزيعه على عدة وجبات بدلاً من وجبة عشاء ضخمة واحدة. ثلاث أو أربع وجبات تحتوي كل منها على 25 إلى 40 جم تكفي أغلب الناس. أي خيار مما يلي يمنحك نحو 25 جم:",
          ],
          bullets: [
            "4 بيضات",
            "80 جم من صدر الدجاج المطبوخ",
            "250 جم من الزبادي اليوناني",
            "170 جم من التوفو المتماسك",
            "سكوب واحد من واي أيزوليت",
          ],
        },
        {
          heading: "الطعام أولاً، والبودرة لسدّ الفجوة",
          paragraphs: [
            "بودرة البروتين ليست سحراً بل وسيلة عملية وسريعة. سكوب واحد من واي أيزوليت يعطيك 25 جم في عشر ثوانٍ — تقريباً نفس كمية صدر دجاج. استخدمها عندما يصعب تحضير وجبة كاملة: بعد التمرين مباشرة، في العمل، أو أثناء السفر.",
          ],
        },
        {
          heading: "أمور يمكنك التوقف عن القلق بشأنها",
          paragraphs: [
            "حد الـ 30 جم: دراسة عام 2023 قارنت بين 25 جم و100 جم من البروتين بعد التمرين، وأظهرت أن الجرعة الأكبر استمرت في تحفيز البناء العضلي لفترة أطول. الوجبة الكبيرة لا تضيع، لكنها ليست ضرورية.",
            "صحة الكلى: لدى البالغين الأصحاء، لم يُظهر تناول نحو 3 جم/كجم لمدة عام أي ضرر على مؤشرات الكلى. أما إذا كنت تعاني من مرض كلوي فاستشر طبيبك أولاً.",
            "نافذة الـ 30 دقيقة: عندما يتساوى الإجمالي اليومي، بالكاد يغيّر التوقيت النتيجة. اشرب مخفوقك في الوقت الذي يناسبك.",
          ],
        },
      ],
    },
    fr: {
      date: "4 novembre 2026",
      inline_caption: "Une dose de Whey Isolate : 25 g de protéines en dix secondes.",
      in_short: [
        "Visez 1,6 à 2,2 g de protéines par kg de poids corporel par jour.",
        "Répartissez-les sur 3 ou 4 repas de 25 à 40 g.",
        "Atteignez le total quotidien avant de vous soucier du timing.",
      ],
      intro:
        "Demandez à cinq personnes à la salle combien de protéines il vous faut et vous aurez cinq réponses, presque toutes trop élevées. La recherche est bien plus simple que les forums, et la méthode tient sur un post-it.",
      sections: [
        {
          heading: "Commencez par votre poids",
          paragraphs: [
            "Vos besoins en protéines dépendent de votre gabarit, pas de la difficulté de votre dernière séance. Une méta-analyse de 2018 portant sur 49 études montre que les gains musculaires plafonnent autour de 1,6 g par kilo et par jour, avec un léger bénéfice jusqu'à 2,2 g chez certains profils.",
            "Pour 75 kg, cela représente 120 à 165 g par jour. Si vous vous entraînez deux ou trois fois par semaine, restez près du bas de la fourchette ; si vous vous entraînez intensément presque chaque jour, visez le haut.",
          ],
        },
        {
          heading: "Répartissez sur la journée",
          paragraphs: [
            "Votre corps utilise mieux les protéines en plusieurs prises qu'en un seul dîner massif. Trois ou quatre repas de 25 à 40 g suffisent à la majorité. Chacune de ces options apporte environ 25 g :",
          ],
          bullets: [
            "4 œufs",
            "80 g de blanc de poulet cuit",
            "250 g de yaourt grec",
            "170 g de tofu ferme",
            "1 dose de Whey Isolate",
          ],
        },
        {
          heading: "L'alimentation d'abord, la poudre en appoint",
          paragraphs: [
            "La protéine en poudre n'a rien de magique : elle est simplement pratique. Une dose d'isolat apporte 25 g en dix secondes, l'équivalent d'un blanc de poulet. Utilisez-la quand un vrai repas est compliqué : juste après la séance, au bureau ou en déplacement.",
          ],
        },
        {
          heading: "Ce dont vous pouvez cesser de vous inquiéter",
          paragraphs: [
            "La limite des 30 g : une étude de 2023 a comparé 25 g et 100 g après l'entraînement, et la plus grosse dose a prolongé la synthèse musculaire. Un gros repas n'est pas gaspillé, il n'est simplement pas indispensable.",
            "Vos reins : chez l'adulte en bonne santé, une année autour de 3 g/kg n'a montré aucun effet néfaste sur les marqueurs rénaux. En cas de pathologie rénale, consultez d'abord votre médecin.",
            "La fenêtre des 30 minutes : à total journalier égal, le timing change à peine le résultat. Prenez votre shaker quand cela vous arrange.",
          ],
        },
      ],
    },
    de: {
      date: "4. November 2026",
      inline_caption: "Ein Scoop Whey Isolat: 25 g Protein in zehn Sekunden.",
      in_short: [
        "Ziele auf 1,6 bis 2,2 g Protein pro kg Körpergewicht täglich.",
        "Verteile es auf 3 bis 4 Mahlzeiten mit je 25 bis 40 g.",
        "Triff erst die Tagesmenge, bevor du über das Timing nachdenkst.",
      ],
      intro:
        "Frage fünf Leute im Studio nach deinem Proteinbedarf und du bekommst fünf Antworten – fast alle zu hoch. Die Studienlage ist deutlich entspannter als Foren, und die Methode passt auf einen Haftzettel.",
      sections: [
        {
          heading: "Starte mit deinem Körpergewicht",
          paragraphs: [
            "Dein Proteinbedarf richtet sich nach deinem Gewicht, nicht danach, wie hart sich das letzte Training anfühlte. Eine Metaanalyse von 2018 über 49 Studien zeigte, dass der Muskelzuwachs ab etwa 1,6 g pro Kilogramm Körpergewicht abflacht; einzelne profitieren noch bis etwa 2,2 g.",
            "Bei 75 kg entspricht das 120 bis 165 g pro Tag. Trainierst du zwei- bis dreimal pro Woche, bleib am unteren Ende; bei fast täglichem hartem Training orientiere dich weiter oben.",
          ],
        },
        {
          heading: "Über den Tag verteilen",
          paragraphs: [
            "Dein Körper verwertet Protein besser in mehreren Portionen als in einem riesigen Abendessen. Drei bis vier Mahlzeiten mit je 25 bis 40 g decken den Bedarf der meisten Menschen. Jede dieser Optionen liefert rund 25 g:",
          ],
          bullets: [
            "4 Eier",
            "80 g gegarte Hähnchenbrust",
            "250 g griechischer Joghurt",
            "170 g fester Tofu",
            "1 Scoop Whey Isolat",
          ],
        },
        {
          heading: "Echtes Essen zuerst, Pulver für die Lücke",
          paragraphs: [
            "Proteinpulver ist keine Magie, sondern praktisch. Ein Scoop Whey Isolat liefert 25 g in zehn Sekunden – etwa so viel wie eine Hähnchenbrust. Nutze es dort, wo Kochen schwerfällt: direkt nach dem Training, im Büro oder unterwegs.",
          ],
        },
        {
          heading: "Worüber du dir keine Sorgen mehr machen musst",
          paragraphs: [
            "Das 30-g-Limit: Eine Studie aus 2023 verglich 25 g mit 100 g nach dem Training – die größere Menge hielt den Muskelaufbau länger aufrecht. Eine große Mahlzeit geht nicht verloren, ist aber auch nicht nötig.",
            "Deine Nieren: Bei gesunden Erwachsenen zeigte ein Jahr mit rund 3 g pro kg keine negativen Nierenwerte. Bei bestehenden Nierenerkrankungen sprich vorab mit deiner Ärztin oder deinem Arzt.",
            "Das 30-Minuten-Fenster: Wenn die Tagesmenge stimmt, ändert das Timing kaum etwas am Ergebnis. Trink deinen Shake, wann es dir passt.",
          ],
        },
      ],
    },
  },
  "three-sessions-a-week-is-enough": {
    en: {
      date: "October 21, 2026",
      inline_caption: "Wednesday: reverse lunges with dumbbells, 3 sets of 10 on each leg.",
      in_short: [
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
    },
    ar: {
      date: "21 أكتوبر 2026",
      inline_caption: "الأربعاء: طعنات خلفية بالدمبل، 3 مجموعات × 10 تكرارات لكل ساق.",
      in_short: [
        "تدريب كل عضلة مرتين أسبوعياً يتفوق على تدريبها مرة واحدة.",
        "استهدف نحو 10 مجموعات جادة لكل مجموعة عضلية في الأسبوع.",
        "الاستشفاء والمشي وسبع ساعات نوم هي ما يبني العضلات فعلياً.",
      ],
      intro:
        "تفشل معظم برامج التدريب لأنها كُتبت لأشخاص عملهم الوحيد هو الذهاب للجيم. ثلاث جلسات مركّزة أسبوعياً تناسب الحياة الواقعية وتمنحك تقريباً كل القوة والعضلات التي يطمح إليها معظم المتدربين.",
      sections: [
        {
          heading: "مرتان أسبوعياً لكل عضلة هي النقطة المثالية",
          paragraphs: [
            "مراجعة علمية عام 2016 قارنت بين تدريب العضلة مرة واحدة مقابل مرتين أو ثلاث أسبوعياً، وأظهرت أن مرتين تبني عضلات أكثر من مرة واحدة. ثلاث جلسات للجسم بالكامل تمنح كل عضلة هذه الجرعة دون جداول معقدة.",
            "والقوة تتبع القاعدة نفسها: مراجعة عام 2018 وجدت أنه عند تساوي حجم العمل الأسبوعي، فإن توزيعه على أيام أكثر لا يضيف الكثير. المهم هو حجم العمل الجاد خلال الأسبوع لا عدد الأيام.",
          ],
        },
        {
          heading: "احسب المجموعات، لا الأيام",
          paragraphs: [
            "نحو 10 مجموعات جادة لكل عضلة أسبوعياً هو هدف ممتاز، وتنتهي المجموعة الجادة قبل الفشل العضلي بتكرار أو اثنين. يبدو الأسبوع البسيط هكذا:",
          ],
          bullets: [
            "الإثنين: سكوات، ضغط أو بنش، تجديف، حمل أوزان",
            "الأربعاء: ديدليفت أو هينج، ضغط علوي، عقلة، طعنات",
            "الجمعة: سكوات مجدداً، دفع، سحب، تمارين الجذع",
          ],
        },
        {
          heading: "ما تفعله الأيام الأربعة الأخرى",
          paragraphs: [
            "العضلات تُبنى بعد الجلسة لا أثنائها. امشِ، تمدّد، مارس رياضة خفيفة أو استرح تماماً. النوم هو الجزء الذي يهمله معظم الناس: يحتاج البالغون 7 ساعات على الأقل ليلاً، وقلة النوم تظهر فوراً في ثقل الأوزان.",
          ],
        },
        {
          heading: "متى تضيف يوماً رابعاً",
          paragraphs: [
            "بعد بضعة أشهر من التقدم المستمر، إذا كان استشفاؤك ممتازاً وتريد المزيد، أضف جلسة رابعة قصيرة للعضلات التي تهمك أكثر. قبل ذلك، اليوم الرابع مجرد إضافة اختيارية وليس سرّ النجاح.",
          ],
        },
      ],
    },
    fr: {
      date: "21 octobre 2026",
      inline_caption: "Mercredi : fentes arrière aux haltères, 3 séries de 10 par jambe.",
      in_short: [
        "Travailler chaque muscle deux fois par semaine surpasse une fois.",
        "Visez environ 10 séries intenses par groupe musculaire et par semaine.",
        "La récupération, la marche et sept heures de sommeil construisent le muscle.",
      ],
      intro:
        "La plupart des programmes échouent car ils sont conçus pour des gens dont la salle est le métier. Trois séances ciblées par semaine s'intègrent dans une vraie vie et apportent presque toute la force et le muscle recherchés.",
      sections: [
        {
          heading: "Deux fois par semaine par muscle : le juste équilibre",
          paragraphs: [
            "Une revue de 2016 a comparé une séance par muscle et par semaine à deux ou trois. Deux fois produisent plus de muscle qu'une seule. Trois séances full-body offrent cette fréquence à chaque muscle sans programme compliqué.",
            "La force suit la même logique : une étude de 2018 montre qu'à volume égal, répartir le travail sur davantage de jours n'apporte presque rien. C'est le travail total de la semaine qui compte.",
          ],
        },
        {
          heading: "Comptez les séries, pas les jours",
          paragraphs: [
            "Environ 10 séries intenses par muscle par semaine constituent un excellent repère. Une série intense s'arrête à une ou deux répétitions de l'échec. Voici une semaine simple :",
          ],
          bullets: [
            "Lundi : squat, pompes ou développé couché, tirage, marche lestée",
            "Mercredi : soulevé de terre, développé militaire, tractions, fentes",
            "Vendredi : squat, poussée, tirage, gainage",
          ],
        },
        {
          heading: "À quoi servent les quatre autres jours",
          paragraphs: [
            "Le muscle se construit après la séance, pas pendant. Marchez, étirez-vous, bougez ou reposez-vous. Le sommeil reste le facteur le plus négligé : un adulte a besoin d'au moins sept heures par nuit.",
          ],
        },
        {
          heading: "Quand ajouter une quatrième séance",
          paragraphs: [
            "Après quelques mois de progrès réguliers, si vous récupérez bien et en voulez davantage, ajoutez une quatrième séance courte ciblée. D'ici là, elle reste un bonus, pas le moteur des résultats.",
          ],
        },
      ],
    },
    de: {
      date: "21. Oktober 2026",
      inline_caption: "Mittwoch: Reverse Lunges mit Kurzhanteln, 3 Sätze à 10 pro Bein.",
      in_short: [
        "Jeden Muskel zweimal pro Woche zu trainieren schlägt einmal.",
        "Peile etwa 10 harte Sätze pro Muskelgruppe und Woche an.",
        "Erholung, Gehen und sieben Stunden Schlaf bauen den Muskel auf.",
      ],
      intro:
        "Die meisten Trainingspläne scheitern, weil sie für Menschen geschrieben sind, deren Beruf das Studio ist. Drei fokussierte Ganzkörpereinheiten passen in den Alltag und liefern fast den gesamten Kraft- und Muskelaufbau.",
      sections: [
        {
          heading: "Zweimal pro Woche pro Muskel ist der Sweet Spot",
          paragraphs: [
            "Ein Review von 2016 verglich einmaliges Training pro Muskel mit zwei- bis dreimaligem Training. Zweimal pro Woche baute mehr Muskeln auf als einmal. Drei Ganzkörpereinheiten decken das ohne komplizierten Split ab.",
            "Bei der Kraft gilt dasselbe: Eine Analyse von 2018 zeigte, dass mehr Trainingstage bei gleichem Gesamtvolumen kaum Zusatznutzen bringen. Entscheidend ist die harte Wochenarbeit.",
          ],
        },
        {
          heading: "Zähle Sätze, nicht Tage",
          paragraphs: [
            "Rund 10 harte Sätze pro Muskel und Woche sind ein starkes Ziel. Ein harter Satz endet ein bis zwei Wiederholungen vor dem Muskelversagen. Eine einfache Woche sieht so aus:",
          ],
          bullets: [
            "Montag: Kniebeuge, Liegestütze oder Bankdrücken, Rudern, Carries",
            "Mittwoch: Kreuzheben, Schulterdrücken, Klimmzüge, Ausfallschritte",
            "Freitag: Kniebeuge, Druckübung, Zugübung, Core",
          ],
        },
        {
          heading: "Was die anderen vier Tage leisten",
          paragraphs: [
            "Muskeln wachsen nach der Einheit, nicht währenddessen. Geh spazieren, dehne dich oder ruhe dich aus. Schlaf wird am häufigsten vernachlässigt: Erwachsene brauchen mindestens sieben Stunden pro Nacht.",
          ],
        },
        {
          heading: "Wann ein vierter Tag sinnvoll ist",
          paragraphs: [
            "Wenn du nach einigen Monaten stabiler Fortschritte gut regenerierst und mehr willst, ergänze eine kurze vierte Einheit für deine Fokusmuskeln. Bis dahin ist sie ein Bonus, kein Muss.",
          ],
        },
      ],
    },
  },
  "a-home-gym-for-under-300": {
    en: {
      date: "October 7, 2026",
      inline_caption: "A single-cast kettlebell takes swings, carries and drops for years.",
      in_short: [
        "Start with a kettlebell, a pair of dumbbells, bands, a mat, a rope and a roller.",
        "Pick weights you can move 8 to 12 times with clean form.",
        "Add reps and load before you add equipment.",
      ],
      intro:
        "A home gym doesn't need a rack, a bench and a wall of plates. It needs enough load to make your legs, back and arms work, and enough floor to move on. Six things cover it, and they fit under a bed.",
      sections: [
        {
          heading: "What you actually need",
          paragraphs: ["Keep the list short and buy pieces that last ten years:"],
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
    },
    ar: {
      date: "7 أكتوبر 2026",
      inline_caption: "كيتل بيل مصبوبة قطعة واحدة تتحمّل الأرجحة والحمل لسنوات طويلة.",
      in_short: [
        "ابدأ بكيتل بيل وزوج دمبل وأحزمة مقاومة وفوم رولر وقفازات وزجاجة معزولة.",
        "اختر أوزاناً تستطيع تحريكها من 8 إلى 12 تكراراً بأداء سليم.",
        "ارفع التكرارات والوزن قبل شراء معدات إضافية.",
      ],
      intro:
        "الجيم المنزلي لا يحتاج راكاً عملاقاً وبنشاً وجداراً من الأوزان. يحتاج وزناً كافياً لتشغيل الساقين والظهر والذراعين ومساحة أرضية للحركة. ست قطع فقط تغطي كل ذلك ويمكن تخزينها تحت السرير.",
      sections: [
        {
          heading: "ما تحتاجه فعلياً",
          paragraphs: ["اجعل القائمة مختصرة واشترِ قطعاً تدوم عشر سنوات:"],
          bullets: [
            "كيتل بيل مصبوبة، 54$: أرجحة، جوبلت سكوات، وحمل",
            "زوج دمبل سداسي، 59$: ضغط، تجديف، وطعنات",
            "أحزمة مقاومة، 29$: إحماء، شد أكتاف وتمارين الجلوتس",
            "فوم رولر، 45$: استشفاء في أيام الراحة",
            "قفازات تدريب، 29$: ثبات قبضة ودعم للمعصم في الجلسات الطويلة",
            "زجاجة معزولة، 36$: ماء بارد بجانب سجادة التمرين",
          ],
        },
        {
          heading: "اختر الوزن المناسب",
          paragraphs: [
            "اختر وزناً يمكنك رفعه 8 إلى 12 مرة بأداء نظيف بحيث تكون آخر تكرارتين صعبتين. لمعظم المبتدئين يعني هذا كيتل بيل 12 أو 16 كجم وزوج دمبل 10 كجم. الوزن الخفيف جداً خطأ شائع ستتجاوزه خلال شهر واحد.",
          ],
        },
        {
          heading: "جلسة واحدة لكامل الجسم",
          paragraphs: ["ثلاث جولات مع دقيقة راحة بين كل جولة — تمرين كامل في 35 دقيقة:"],
          bullets: [
            "15 أرجحة بالكيتل بيل",
            "10 جوبلت سكوات",
            "10 تجديف بالدمبل لكل جانب",
            "10 ضغط بالدمبل",
            "20 شدّاً بحزام المقاومة",
            "60 ثانية من اللياقة السريعة",
          ],
        },
        {
          heading: "متى تشتري المزيد",
          paragraphs: [
            "عندما تصبح 12 تكرارة سهلة بالكيتل بيل والدمبل، زد التكرارات أولاً، ثم أبطئ مرحلة النزول، وبعدها انتقل للوزن الأعلى. الكيتل بيل الأثقل هي أول ترقية تستحق الشراء؛ إذ أثبتت الدراسات أن تمارين الأرجحة ترفع القوة القصوى والانفجارية معاً.",
          ],
        },
      ],
    },
    fr: {
      date: "7 octobre 2026",
      inline_caption: "Une kettlebell coulée d'une pièce encaisse swings et transports pendant des années.",
      in_short: [
        "Commencez avec kettlebell, paire d'haltères, bandes, rouleau, gants et gourde.",
        "Choisissez des charges manipulables 8 à 12 fois avec une technique propre.",
        "Ajoutez des répétitions et du poids avant d'acheter plus de matériel.",
      ],
      intro:
        "Une salle à la maison n'a pas besoin de cage à squat ni d'un mur de disques. Il suffit d'une charge suffisante pour solliciter jambes, dos et bras, et d'un peu d'espace au sol. Six pièces suffisent et tiennent sous un lit.",
      sections: [
        {
          heading: "Ce dont vous avez vraiment besoin",
          paragraphs: ["Gardez la liste courte et investissez dans des pièces faites pour durer dix ans :"],
          bullets: [
            "Kettlebell en fonte, 54 $ : swings, goblet squats, carries",
            "Paire d'haltères hexagonaux, 59 $ : développés, tirages, fentes",
            "Bandes de résistance, 29 $ : échauffements, pull-aparts, fessiers",
            "Rouleau de massage, 45 $ : récupération les jours de repos",
            "Gants d'entraînement, 29 $ : adhérence et maintien du poignet",
            "Gourde isotherme, 36 $ : eau fraîche à côté de votre tapis",
          ],
        },
        {
          heading: "Choisir le bon poids",
          paragraphs: [
            "Prenez une charge que vous pouvez soulever 8 à 12 fois proprement, avec deux dernières répétitions exigeantes. Pour la plupart, c'est une kettlebell de 12 ou 16 kg et une paire d'haltères de 10 kg. Trop léger est l'erreur la plus fréquente.",
          ],
        },
        {
          heading: "Une séance pour tout le corps",
          paragraphs: ["Trois tours avec une minute de repos entre chaque — un entraînement complet de 35 minutes :"],
          bullets: [
            "15 swings à la kettlebell",
            "10 goblet squats",
            "10 tirages haltère par côté",
            "10 développés aux haltères",
            "20 écartés à la bande",
            "60 secondes de cardio dynamique",
          ],
        },
        {
          heading: "Quand acheter davantage",
          paragraphs: [
            "Quand 12 répétitions deviennent faciles, augmentez d'abord les répétitions, ralentissez la descente, puis passez à la charge supérieure. Une kettlebell plus lourde est le premier achat qui vaut vraiment la peine.",
          ],
        },
      ],
    },
    de: {
      date: "7. Oktober 2026",
      inline_caption: "Eine aus einem Stück gegossene Kettlebell hält Swings und Carries jahrelang stand.",
      in_short: [
        "Starte mit Kettlebell, Kurzhantelpaar, Bändern, Rolle, Handschuhen und Flasche.",
        "Wähle Gewichte für 8 bis 12 saubere Wiederholungen.",
        "Steigere erst Wiederholungen und Last, bevor du mehr kaufst.",
      ],
      intro:
        "Ein Home-Gym braucht kein Power-Rack und keine Scheibenwand. Es braucht genug Last für Beine, Rücken und Arme sowie etwas Platz am Boden. Sechs Teile decken alles ab – und passen unters Bett.",
      sections: [
        {
          heading: "Was du wirklich brauchst",
          paragraphs: ["Halte die Liste kurz und wähle Teile, die zehn Jahre halten:"],
          bullets: [
            "Gusseisen-Kettlebell, 54 $: Swings, Goblet Squats, Carries",
            "Hex-Kurzhantel-Paar, 59 $: Drücken, Rudern, Ausfallschritte",
            "Widerstandsbänder, 29 $: Aufwärmen, Pull-aparts, Gesäßtraining",
            "Faszienrolle, 45 $: Regeneration an Ruhetagen",
            "Trainingshandschuhe, 29 $: Griffkraft und Handgelenkstütze",
            "Isolierflasche, 36 $: Kaltes Wasser direkt neben der Matte",
          ],
        },
        {
          heading: "Das richtige Gewicht wählen",
          paragraphs: [
            "Wähle ein Gewicht für 8 bis 12 saubere Wiederholungen, bei denen die letzten zwei fordernd sind. Für die meisten Einsteiger sind das eine 12- oder 16-kg-Kettlebell und ein 10-kg-Hantelpaar. Zu leicht zu kaufen ist der häufigste Fehler.",
          ],
        },
        {
          heading: "Eine Einheit für den ganzen Körper",
          paragraphs: ["Drei Runden mit je einer Minute Pause – ein komplettes 35-Minuten-Workout:"],
          bullets: [
            "15 Kettlebell-Swings",
            "10 Goblet Squats",
            "10 Kurzhantel-Rudern pro Seite",
            "10 Kurzhantel-Drücken",
            "20 Band Pull-aparts",
            "60 Sekunden zügiges Conditioning",
          ],
        },
        {
          heading: "Wann du erweitern solltest",
          paragraphs: [
            "Wenn 12 Wiederholungen leicht fallen, erhöhe zuerst die Wiederholungen, verlangsame die Absenkphase und kauf dann die nächste Stufe. Eine schwerere Kettlebell ist das sinnvollste erste Upgrade.",
          ],
        },
      ],
    },
  },
};

/**
 * Localized image alt texts for Home sections & Reviews (en, ar, fr, de).
 */
export const HOME_ALT_TRANSLATIONS: Record<string, LocalizedRecord<string>> = {
  "slide-1": {
    en: "Athlete lacing his running shoes on a red track",
    ar: "رياضي يربط حذاء الجري على مضمار أحمر",
    fr: "Athlète laçant ses chaussures de course sur une piste rouge",
    de: "Athlet schnürt seine Laufschuhe auf einer roten Laufbahn",
  },
  "slide-2": {
    en: "Athlete in a ATHLETIC hoodie doing a lunge in the gym",
    ar: "رياضي يرتدي هودي ATHLETIC ويؤدي تمرين الطعن في الصالة",
    fr: "Athlète en sweat ATHLETIC faisant une fente à la salle",
    de: "Athlet im ATHLETIC-Hoodie beim Ausfallschritt im Studio",
  },
  "slide-3": {
    en: "Athlete standing on a stadium running track",
    ar: "رياضي يقف على مضمار الجري في الملعب",
    fr: "Athlète debout sur une piste d'athlétisme",
    de: "Athlet steht auf einer Stadion-Laufbahn",
  },
  "slide-4": {
    en: "Athlete with a shaker resting on stadium steps",
    ar: "رياضي يحمل شايكر ويستريح على مدرجات الملعب",
    fr: "Athlète avec un shaker se reposant sur les gradins",
    de: "Athlet mit Shaker ruht sich auf Stadionstufen aus",
  },
  "cat-fuel": {
    en: "Whey protein, creatine, protein bars and electrolytes on a table",
    ar: "بروتين واي وكرياتين وبارات بروتين وإلكترولايت على طاولة",
    fr: "Whey, créatine, barres protéinées et électrolytes sur une table",
    de: "Whey-Protein, Kreatin, Proteinriegel und Elektrolyte auf einem Tisch",
  },
  "cat-train": {
    en: "Gym bag, tee, socks, hoodie and bottle",
    ar: "حقيبة جيم وتيشيرت وجوارب وهودي وزجاجة ماء",
    fr: "Sac de sport, t-shirt, chaussettes, sweat et gourde",
    de: "Sporttasche, Shirt, Socken, Hoodie und Flasche",
  },
  "cat-lift": {
    en: "Kettlebell, dumbbells, mat, foam roller and band",
    ar: "كيتل بيل ودمبل وسجادة وفوم رولر وحزام مقاومة",
    fr: "Kettlebell, haltères, tapis, rouleau de massage et bande",
    de: "Kettlebell, Kurzhanteln, Matte, Faszienrolle und Band",
  },
  "cat-tracksuits": {
    en: "Hooded 3-stripe windbreaker tracksuits in charcoal grey and crimson red",
    ar: "ترنجات وتربروف بكابتشو و3 خطوط باللون الرمادي الفحمي والأحمر",
    fr: "Survêtements coupe-vent 3 bandes anthracite et rouge",
    de: "3-Streifen Windbreaker-Trainingsanzüge in Anthrazit und Rot",
  },
  "cat-jackets": {
    en: "Insulated hooded winter puffer jackets in olive green and glacier white",
    ar: "جاكيتات بافر شتوية مبطّنة بكابتشو باللون الزيتوني والأبيض الثلجي",
    fr: "Doudounes d'hiver à capuche vert olive et blanc glacier",
    de: "Isolierte Winter-Pufferjacken in Olivgrün und Gletscherweiß",
  },
  "cat-jerseys": {
    en: "Al Ahly SC 2025/26 home, away and third match jerseys",
    ar: "تيشيرتات النادي الأهلي الأساسية والاحتياطية والثالثة لموسم 2025/26",
    fr: "Maillots de match domicile, extérieur et third Al Ahly SC 2025/26",
    de: "Al Ahly SC 2025/26 Heim-, Auswärts- und Ausweichtrikots",
  },
  "cat-bags": {
    en: "Kids 3-piece 3D hardshell school backpack sets with lunch bag and pencil case",
    ar: "أطقم شنط مدرسية 3 قطع بتصميم 3D للأطفال مع لانش باج ومقلمة",
    fr: "Ensembles scolaires 3 pièces rigides 3D pour enfants avec sac goûter et trousse",
    de: "3-teilige 3D-Hartschalen-Schulrucksack-Sets für Kinder mit Lunchbag und Mäppchen",
  },
  "cat-fleece": {
    en: "Men's heavyweight fleece hoodie and jogger tracksuit sets in sand beige and cobalt blue",
    ar: "ترنجات شتوي ميلتون ثقيلة للرجال باللون البيج الرملي والأزرق الكوبالت",
    fr: "Ensembles sweat à capuche et jogging en molleton épais beige sable et bleu cobalt",
    de: "Schwere Herren-Fleece-Hoodie-Sets in Sandbeige und Kobaltblau",
  },
  "cat-pants": {
    en: "Men's and women's woven olive parachute cargo track pants",
    ar: "بناطيل باراشوت كارجو زيتوني للرجال والنساء",
    fr: "Pantalons parachute cargo olive pour homme et femme",
    de: "Gewebte olivgrüne Parachute-Cargo-Hosen für Damen und Herren",
  },
  "cat-sneakers": {
    en: "Air Max Plus III sneakers in crimson red and midnight navy",
    ar: "كوتشيات Air Max Plus III باللون الأحمر القرمزي والكحلي الداكن",
    fr: "Baskets Air Max Plus III rouge carmin et bleu marine",
    de: "Air Max Plus III Sneaker in Karmesinrot und Mitternachtsblau",
  },
  "cat-skates": {
    en: "Cougar inline roller skates in black mint and cyan blue",
    ar: "أحذية اسكيت Cougar باللون الأسود والمينت والسماوي",
    fr: "Rollers Cougar noir menthe et bleu cyan",
    de: "Cougar Inlineskates in Schwarz-Mint und Cyanblau",
  },
  "cat-bikes": {
    en: '26" 21-speed mountain bike in matte black and lime green',
    ar: "دراجة جبلية مقاس 26 بوصة بـ 21 سرعة باللون الأسود المطفي والليموني",
    fr: 'VTT 26" 21 vitesses noir mat et citron vert',
    de: '26"-Mountainbike mit 21 Gängen in Mattschwarz und Limette',
  },
  "std-01": {
    en: "Athlete training with battle ropes",
    ar: "رياضي يتدرب بحبال المقاومة الثقيلة",
    fr: "Athlète s'entraînant aux cordes ondulatoires",
    de: "Athlet trainiert mit Battle Ropes",
  },
  "std-02": {
    en: "Athlete opening an electrolyte sachet next to a bottle",
    ar: "رياضي يفتح ظرف إلكترولايت بجانب زجاجة ماء",
    fr: "Athlète ouvrant un sachet d'électrolytes à côté d'une gourde",
    de: "Athlet öffnet ein Elektrolyt-Sachet neben einer Flasche",
  },
  "std-03": {
    en: "Athlete in a blue long-sleeve tee",
    ar: "رياضي يرتدي قميص تدريب أزرق بأكمام طويلة",
    fr: "Athlète portant un t-shirt bleu à manches longues",
    de: "Athlet in einem blauen Langarm-Shirt",
  },
  "std-04": {
    en: "Athlete carrying a cast kettlebell",
    ar: "رياضي يحمل كيتل بيل من الحديد المصبوب",
    fr: "Athlète portant une kettlebell en fonte",
    de: "Athlet trägt eine Gusseisen-Kettlebell",
  },
  "frame-1": {
    en: "Woman running on asphalt in evening light",
    ar: "رياضية تجري على الأسفلت في ضوء المساء",
    fr: "Femme courant sur l'asphalte à la lumière du soir",
    de: "Läuferin auf Asphalt im Abendlicht",
  },
  "frame-2": {
    en: "Athlete in a ATHLETIC tee sitting in a dark studio",
    ar: "رياضي يرتدي تيشيرت ATHLETIC يجلس في استوديو داكن",
    fr: "Athlète en t-shirt ATHLETIC assis dans un studio sombre",
    de: "Athlet im ATHLETIC-Shirt in einem dunklen Studio",
  },
  "frame-3": {
    en: "Shaker and electrolyte sachets on a running track",
    ar: "شايكر وأظرف إلكترولايت على مضمار الجري",
    fr: "Shaker et sachets d'électrolytes sur une piste de course",
    de: "Shaker und Elektrolyt-Sachets auf einer Laufbahn",
  },
  "review-1": {
    en: "Customer sitting on a stadium running track",
    ar: "عميل يجلس على مضمار الجري في الملعب",
    fr: "Client assis sur une piste d'athlétisme",
    de: "Kunde sitzt auf einer Stadion-Laufbahn",
  },
  "review-2": {
    en: "Runner tying his shoe on a coastal road",
    ar: "عدّاء يربط حذاءه على طريق ساحلي",
    fr: "Coureur nouant sa chaussure sur une route côtière",
    de: "Läufer bindet seinen Schuh auf einer Küstenstraße",
  },
  "review-3": {
    en: "Customer stretching on a blue running track",
    ar: "عميلة تؤدي تمارين إطالة على مضمار جري أزرق",
    fr: "Cliente s'étirant sur une piste bleue",
    de: "Kundin dehnt sich auf einer blauen Laufbahn",
  },
  "review-4": {
    en: "Athlete wearing ATHLETIC Heavyweight Hoodie",
    ar: "رياضية ترتدي هودي ATHLETIC الثقيل",
    fr: "Athlète portant le sweat épais ATHLETIC",
    de: "Athletin im ATHLETIC Schweren Hoodie",
  },
  "review-5": {
    en: "Athlete training with ATHLETIC Hex Dumbbell Pair",
    ar: "رياضية تتمرن بزوج الدمبل السداسي من ATHLETIC",
    fr: "Athlète s'entraînant avec la paire d'haltères hexagonaux ATHLETIC",
    de: "Athletin trainiert mit dem ATHLETIC Hex-Kurzhantel-Paar",
  },
};
