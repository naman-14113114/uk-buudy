import { market } from "@/lib/market";
import type { Product } from "./products";
import type { BathProductConfig } from "@/components/product/SelfnamedBathProductPage";

export const BODY_CLEANSER_ID = "buudy-sensitive-skin-face-body-cleanser";
export const BODY_CLEANSER_SUBSCRIBE_PRICE_CENTS = 4900;
export const BODY_CLEANSER_ONETIME_PRICE_CENTS = 9900;

export const bodyCleanserAsset = (filename: string) =>
  `/images/products/buudy-sensitive-skin-face-body-cleanser/${filename}`;

export const buudySensitiveSkinCleanser: Product = {
  id: BODY_CLEANSER_ID,
  sku: "BUUDY-CLEANSER-FB-390",
  slug: BODY_CLEANSER_ID,
  template: "cleanser",
  name: "Buudy Sensitive Skin Face & Body Cleanser (390ml)",
  heroTitle: "Buudy Sensitive Skin Face & Body Cleanser",
  heroEmphasis: "",
  shortDescription: "pH 4.6–5.0 GENTLE DUAL-USE FACE & BODY WASH FOR SENSITIVE & DRY SKIN (390ml)",
  description:
    "Lightweight dual-use face and body cleanser engineered at skin-respecting pH 4.6–5.0 to purify daily impurities without stripping natural barrier moisture. Certified COSMOS Natural by ECOCERT Greenlife with 98% natural origin ingredients including Sodium PCA, Lactic Acid, and organic Plum, Linden Flower, and Jasmine extracts. Allergen-label-free gentle scent suited to sensitive, dehydrated, and redness-prone skin across the whole household.",
  seoTitle: "Buudy Sensitive Skin Face & Body Cleanser 390ml | pH 4.6-5.0 UK",
  seoDescription:
    "ECOCERT COSMOS Natural dual-use Sensitive Skin Face & Body Cleanser (390ml). Skin-neutral pH 4.6–5.0, 98% natural origin, allergen-free scent. Free tracked UK delivery.",
  currency: market.currency,
  priceCents: BODY_CLEANSER_ONETIME_PRICE_CENTS,
  compareAtCents: 11900,
  rating: 4.9,
  reviewCount: 10,
  customerCount: "10,000+",
  promoCode: "",
  promoLabel: "SAVE £50 ON SUB",
  cartImage: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-hero-plum-plinth-uk.webp"),
  stickyCartImage: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-hero-plum-plinth-uk.webp"),
  gallery: [
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-hero-plum-plinth-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml white pump bottle on cream travertine pedestal against deep plum backdrop UK",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-inside-formula-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser inside the formula infographic highlighting Sodium PCA, Lactic Acid, organic plum, linden and jasmine extract",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-macro-drop-collar-uk.webp"),
      alt: "Close-up macro of clear Buudy Sensitive Skin Face and Body Cleanser droplet from pump nozzle against plum silk",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-skin-benefits-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser benefits infographic: dual-use cleanse, pH 4.6-5.0 barrier balance, Sodium PCA hydration and allergen-free scent",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-plum-hand-hold-uk.webp"),
      alt: "Hand holding Buudy Sensitive Skin Face and Body Cleanser 390ml pump bottle against draped plum silk backdrop",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-botanical-ingredients-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml surrounded by fresh organic plums, linden flowers and jasmine on stone",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-formula-numbers-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser formula in numbers infographic: 98% natural origin, pH 4.6-5.0, 390ml, COSMOS Natural",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-shower-shelf-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml on warm travertine shower shelf beside frosted glass UK",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-fluid-texture-uk.webp"),
      alt: "Lightweight clear hydrating face and body cleanser fluid swirl with delicate micro-bubbles on ivory ceramic UK",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-skin-glow-lifestyle-uk.webp"),
      alt: "Hydrated calm shoulder and collarbone skin after showering in waffle linen robe",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-how-to-use-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser who it's for and 3-step how to use guide with lukewarm filtered water",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-editorial-vanity-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml styled on sunlit travertine bathroom vanity with fluted glass tumbler and waffle towel",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-key-ingredients-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser key ingredients infographic: Sodium PCA, lactic acid, organic plum, linden and jasmine",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-two-core-standards-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser two core standards infographic: pH 4.6-5.0 and 98% natural origin COSMOS Natural",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-who-is-it-for-infographic-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser who is it for infographic: skin concerns, skin types, how to use and showerhead pairing",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-neck-collarbone-portrait-uk.webp"),
      alt: "Editorial beauty portrait holding Buudy Sensitive Skin Face and Body Cleanser 390ml against sunlit neck and collarbone",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-two-hand-pump-ritual-uk.webp"),
      alt: "Two hands cradling Buudy Sensitive Skin Face and Body Cleanser 390ml pump bottle in warm sunlit shadows",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-mirror-over-shoulder-uk.webp"),
      alt: "Over-the-shoulder bathroom mirror editorial holding Buudy Sensitive Skin Face and Body Cleanser 390ml in warm amber light",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-travertine-sink-flatlay-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml lying diagonally across sunlit travertine bathroom sink ledge",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-macro-clear-fluid-drip-uk.webp"),
      alt: "Macro close-up of crystal-clear Buudy Sensitive Skin Face and Body Cleanser fluid dripping down white pump shoulder",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-torso-cradle-portrait-uk.webp"),
      alt: "Minimalist torso-level portrait cradling Buudy Sensitive Skin Face and Body Cleanser 390ml in cupped palms",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-linen-vanity-vignette-uk.webp"),
      alt: "Sunlit linen tabletop vignette dispensing clear Buudy Sensitive Skin Face and Body Cleanser beside scalloped ceramic plates",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-art-book-flatlay-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml overhead flatlay on open monochrome art book",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-macro-clear-fluid-pour-uk.webp"),
      alt: "Ultra-tight macro of viscous crystal-clear Buudy Sensitive Skin Face and Body Cleanser pouring over white pump collar",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-smiling-skin-portrait-uk.webp"),
      alt: "Smiling skincare portrait holding Buudy Sensitive Skin Face and Body Cleanser 390ml beside luminous jawline and shoulder",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-hand-gel-swatch-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml held above glossy clear hydrating gel swatch on hand",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-two-hand-pump-catch-uk.webp"),
      alt: "Close-up dispensing a clear glossy dollop of Buudy Sensitive Skin Face and Body Cleanser onto fingertip",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-horizontal-fluid-pour-uk.webp"),
      alt: "Minimalist studio shot of clear Buudy Sensitive Skin Face and Body Cleanser pouring onto horizontal 390ml pump bottle",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-plum-hand-hold-alt-uk.webp"),
      alt: "Hand holding Buudy Sensitive Skin Face and Body Cleanser 390ml tilted against solid deep plum studio backdrop",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-crystal-coupe-ribbon-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml styled in clear crystal coupe glass with plum satin ribbon on scalloped plates",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-diagonal-travertine-flatlay-uk.webp"),
      alt: "Overhead diagonal flatlay of Buudy Sensitive Skin Face and Body Cleanser 390ml on warm beige travertine stone",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-model-collarbone-warm-uk.webp"),
      alt: "Warm sunlit beauty portrait holding Buudy Sensitive Skin Face and Body Cleanser 390ml near neck and collarbone",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-bottle-over-hand-gel-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml held above clear hydrating cleanser gel ribbon on back of hand",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-two-hands-dispensing-ritual-uk.webp"),
      alt: "Two-hand ritual pressing Buudy Sensitive Skin Face and Body Cleanser pump nozzle releasing a clear droplet",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-manicure-bottle-portrait-uk.webp"),
      alt: "Olive-manicured hand holding Buudy Sensitive Skin Face and Body Cleanser 390ml against draped warm cream fabric",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-front-back-sage-duo-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml front and back pump bottles side by side on sage-grey stone counter",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-front-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml cream-label pump bottle studio front view UK",
    },
    {
      src: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-back-uk.webp"),
      alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml back label with INCI ingredients and ECOCERT COSMOS Natural symbols UK",
    },
  ],
  gifts: [],
  specs: [
    { label: "Size / Volume", value: "390 ml / 13.19 fl oz" },
    { label: "pH Level", value: "pH 4.6 – 5.0 (Skin-Barrier Friendly)" },
    { label: "Texture & Finish", value: "Lightweight fluid · Weightless rinse" },
    { label: "Best For", value: "Sensitive, dry, tight & redness-prone face & body skin" },
    { label: "Natural Origin", value: "98% natural origin · Allergen-label-free scent" },
    { label: "Certification", value: "ECOCERT COSMOS Natural · Vegan · Made in Latvia" },
  ],
  included: [
    { quantity: "1x", label: "390 ml Buudy Sensitive Skin Face & Body Cleanser (Recyclable HDPE #2 Pump Bottle)" },
  ],
  highlights: [
    "Aqua/Water",
    "Coco-Glucoside",
    "Cocamidopropyl Betaine",
    "Glycerin",
    "Xanthan Gum",
    "Sodium PCA",
    "Sodium Levulinate",
    "Lactic Acid",
    "Acacia Senegal Gum",
    "Parfum/Fragrance",
    "Sodium Anisate",
    "Prunus Domestica (Plum) Fruit Extract*",
    "Tilia Cordata (Linden) Flower Extract*",
    "Jasminum Officinale (Jasmine) Flower Extract",
    "Leuconostoc/Radish Root Ferment Filtrate",
  ],
  keyBenefits: [
    "Dual-use pH 4.6–5.0 formula replaces separate face and body bottles",
    "Cleanses gently without tightness, stripping, or heavy residue",
    "Sodium PCA & glycerin help maintain hydration right out of the shower",
    "Allergen-label-free natural-origin aroma crafted for sensitive skin",
  ],
  productSignals: [
    "pH 4.6–5.0",
    "98% Natural Origin",
    "COSMOS Natural",
    "Face & Body",
    "Allergen-Label Free",
    "Made in EU",
  ],
  badges: [
    "ECOCERT COSMOS Natural",
    "pH 4.6–5.0 Balanced",
    "98% Natural Origin",
    "Recyclable HDPE #2 Bottle",
  ],
  faqs: [
    {
      question: "Can I really use this on both my face and body?",
      answer:
        "Yes. It is specifically balanced at skin-friendly pH 4.6–5.0 with gentle coco-glucoside surfactants, making it mild enough for daily facial cleansing (including before Buudy LED Mask sessions) and generous enough for full-body shower use.",
    },
    {
      question: "What does it smell like?",
      answer:
        "It uses a mild, allergen-label-free natural-origin fragrance — soft, powdery floral notes with delicate vanilla and frangipani — strictly to balance the raw botanical ingredients without overpowering sensitive noses.",
    },
    {
      question: "Does it leave skin tight or dry in UK hard water?",
      answer:
        "No. Glycerin and Sodium PCA help retain moisture during rinsing. For the softest skin feel, pair it with the Buudy 25-Stage Filtered Showerhead to reduce chlorine and mineral residue in the water itself.",
    },
    {
      question: "How does the £49 Subscribe & Save option work?",
      answer:
        "Subscribe & Save locks in monthly delivery of a fresh 390 ml bottle for £49 (saving £50 vs the £99 one-time price) with free tracked UK delivery. Pause, skip, or cancel anytime.",
    },
    {
      question: "Is it certified natural and vegan?",
      answer:
        "Yes. 98% of the total ingredients are of natural origin, certified COSMOS Natural by ECOCERT Greenlife, vegan, and produced in Latvia under ISO 22716 GMP standards.",
    },
  ],
};

export const bodyCleanserPageConfig: BathProductConfig = {
  product: buudySensitiveSkinCleanser,
  subscriptionPriceCents: BODY_CLEANSER_SUBSCRIBE_PRICE_CENTS,
  eyebrow: "Buudy Face & Body Care · 390 ml",
  headline: (
    <>
      One gentle cleanse for{" "}
      <em className="buudy-italic">face &amp; body.</em>
    </>
  ),
  subline:
    "A lightweight, skin-neutral pH 4.6–5.0 cleanser certified COSMOS Natural with 98% natural origin ingredients. Gently purifies sensitive, dry skin without stripping your moisture barrier.",
  bullets: [
    "Dual-use pH 4.6–5.0 formula for face, neck, and full body",
    "Sodium PCA + glycerin help keep skin soft after every shower",
    "Lightweight fluid texture with a clean, weightless rinse",
  ],
  volumeLabel: "390 ml / 13.19 fl oz",
  reviewSummaryLabel: "pH 4.6–5.0 · ECOCERT COSMOS NATURAL",
  formulaEyebrow: "Inside the Formula",
  formulaTitle: (
    <>
      Respecting your skin barrier,{" "}
      <em className="buudy-italic">every time you rinse</em>.
    </>
  ),
  formulaCopy:
    "Harsh shower gels disrupt skin's acid mantle and leave skin feeling tight before you even step onto the bath mat. Balanced at pH 4.6–5.0 with Coco-Glucoside, Sodium PCA, Lactic Acid, and organic Plum & Linden Flower extracts, this fluid cleanser lifts impurities gently and leaves zero film.",
  formulaImage: bodyCleanserAsset("buudy-sensitive-skin-face-body-cleanser-fluid-texture-uk.webp"),
  formulaImageAlt: "Clear lightweight face and body cleanser fluid macro texture with pearlescent bubbles",
  keyActives: [
    {
      tag: "pH 4.6–5",
      name: "Barrier-Balanced",
      role: "Calibrated close to healthy skin's natural pH to cleanse calmly without tightness or stripping.",
    },
    {
      tag: "Na-PCA",
      name: "Natural Humectant",
      role: "Attracts and binds hydration on skin during cleansing alongside vegetable glycerin.",
    },
    {
      tag: "Organic",
      name: "Plum & Linden Extracts",
      role: "Comforting botanical extracts that soothe delicate, dehydrated, and redness-prone skin.",
    },
  ],
  supportingIngredients: [
    "Coco-Glucoside",
    "Glycerin",
    "Lactic Acid (pH buffer)",
    "Organic Plum Fruit Extract",
    "Organic Linden Flower Extract",
    "Jasmine Flower Extract",
  ],
  texturePercent: 25,
  textureLabel: "Lightweight fluid",
  finishPercent: 18,
  finishLabel: "Weightless, clean rinse",
  finishEndLabel: "Rich",
  aromaLabel: "Mild allergen-label-free natural-origin aroma (soft powdery floral, light vanilla & frangipani)",
  detailCards: [
    {
      num: "01",
      eyebrow: "Skin pH",
      stat: "4.6–5.0",
      title: "Acid-mantle friendly pH",
      copy: "Matches healthy skin's natural range so daily washing protects comfort instead of leaving skin tight.",
      foot: "Face & Body Safe",
      tone: "plum",
    },
    {
      num: "02",
      eyebrow: "Natural Origin",
      stat: "98%",
      title: "Ingredients of natural origin",
      copy: "Independently certified COSMOS Natural by ECOCERT Greenlife with plant-derived cleansing agents.",
      foot: "ECOCERT COSMOS Standard",
      tone: "cream",
    },
    {
      num: "03",
      eyebrow: "Texture",
      stat: "Light",
      title: "Fluid, weightless finish",
      copy: "Glides smoothly over damp skin and rinses completely clean with zero soapy residue.",
      foot: "390 ml / 13.19 fl oz",
      tone: "gold",
    },
    {
      num: "04",
      eyebrow: "Versatility",
      stat: "2-in-1",
      title: "Face + full body in one bottle",
      copy: "Simplifies your shower shelf — gentle enough before LED Mask sessions and big enough for daily body washes.",
      foot: "Family & household ready",
      tone: "soft",
    },
    {
      num: "05",
      eyebrow: "Origin",
      stat: "EU",
      title: "Made in Latvia under GMP",
      copy: "Produced under ISO 22716:2007 Good Manufacturing Practice standards with recyclable HDPE #2 packaging.",
      foot: "EU Cosmetic Compliant",
      tone: "cream",
    },
    {
      num: "06",
      eyebrow: "Hard Water Pair",
      stat: "Step 1",
      title: "Clean water changes everything",
      copy: "Pair with the Buudy 25-Stage Filtered Showerhead to reduce chlorine and minerals that dry skin out.",
      foot: "View Filtered Showerhead",
      href: "/products/buudy-shower-head",
      tone: "plum",
    },
  ],
  ritualSteps: [
    {
      step: "01",
      title: "Dampen skin with filtered water",
      copy: "Rinse face and body under lukewarm filtered water to soften surface impurities without chlorine dryness.",
    },
    {
      step: "02",
      title: "Massage gently across skin",
      copy: "Use 1 pump for face and 2–3 pumps across the body. Massage smoothly to lift daily grime and sweat.",
    },
    {
      step: "03",
      title: "Rinse & seal in moisture",
      copy: "Rinse thoroughly and pat dry gently. Follow immediately with your favourite Buudy serum or moisturiser.",
    },
  ],
  formulaStandards: [
    "ECOCERT COSMOS Natural",
    "pH 4.6–5.0 Balanced",
    "98% Natural Origin",
    "Allergen-Label Free",
    "Face & Body Dual-Use",
    "Vegan Friendly",
  ],
  partnerBadges: [
    "ISO 22716:2007 GMP",
    "Made in Latvia, EU",
    "Recyclable HDPE #2",
  ],
  pairNote: {
    eyebrow: "Complete Your Shower Routine",
    title: "Pair with the Buudy Filtered Showerhead",
    copy: "Even the gentlest pH-balanced cleanser fights an uphill battle in chlorinated hard water. Filter your shower water first for noticeably calmer skin.",
    href: "/products/buudy-shower-head",
    ctaLabel: "Shop Showerhead",
    image: "/images/products/buudy-shower-head/01-showerhead-gallery-hero.webp",
    imageAlt: "Buudy 25-Stage Filtered Showerhead in polished chrome",
  },
};
