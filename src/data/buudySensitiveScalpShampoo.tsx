import { market } from "@/lib/market";
import type { Product } from "./products";
import type { BathProductConfig } from "@/components/product/SelfnamedBathProductPage";

export const SHAMPOO_ID = "buudy-sensitive-scalp-shampoo";
export const SHAMPOO_SUBSCRIBE_PRICE_CENTS = 4900;
export const SHAMPOO_ONETIME_PRICE_CENTS = 9900;

export const shampooAsset = (filename: string) =>
  `/images/products/buudy-sensitive-scalp-shampoo/${filename}`;

export const buudySensitiveScalpShampoo: Product = {
  id: SHAMPOO_ID,
  sku: "BUUDY-SHAMPOO-SENS-400",
  slug: SHAMPOO_ID,
  template: "cleanser",
  name: "Buudy Sensitive Scalp Shampoo (400ml)",
  heroTitle: "Buudy Sensitive Scalp Shampoo",
  heroEmphasis: "",
  shortDescription: "GENTLE, LOW-FRAGRANCE COSMOS NATURAL SHAMPOO FOR DRY, REACTIVE & SENSITIVE SCALPS (400ml)",
  description:
    "Unisex, gentle daily shampoo formulated specifically for dry, delicate, and easily irritated scalps. Powered by soothing Betaine, Hydrolysed Wheat Protein, and organic Plum, Linden Flower, and Jasmine extracts with 98% natural origin ingredients certified COSMOS Natural by ECOCERT Greenlife. Cleanses thoroughly without stripping natural scalp lipids — crafted to pair seamlessly with the Buudy 25-Stage Filtered Showerhead.",
  seoTitle: "Buudy Sensitive Scalp Shampoo 400ml | Gentle Hard-Water Shampoo UK",
  seoDescription:
    "COSMOS Natural Sensitive Scalp Shampoo (400ml) with betaine, wheat protein, and organic plum & linden extracts. Unisex, phthalate-free, 98% natural origin. Free UK delivery.",
  currency: market.currency,
  priceCents: SHAMPOO_ONETIME_PRICE_CENTS,
  compareAtCents: 11900,
  rating: 4.9,
  reviewCount: 10,
  customerCount: "10,000+",
  promoCode: "",
  promoLabel: "SAVE £50 ON SUB",
  cartImage: shampooAsset("buudy-sensitive-scalp-shampoo-hero-plum-plinth-uk.webp"),
  stickyCartImage: shampooAsset("buudy-sensitive-scalp-shampoo-hero-plum-plinth-uk.webp"),
  gallery: [
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-hero-plum-plinth-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml white pump bottle on cream travertine plinth against deep plum backdrop UK",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-inside-formula-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo inside the formula infographic highlighting betaine, wheat protein, organic plum, linden flower and jasmine extract",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-macro-drop-collar-uk.webp"),
      alt: "Close-up macro of glistening clear Buudy Sensitive Scalp Shampoo droplet from pump nozzle against deep plum silk",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-scalp-benefits-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo scalp and hair benefits infographic showing gentle cleanse, calm scalp, soft shine and unisex phthalate-free scent",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-plum-hand-hold-uk.webp"),
      alt: "Hand holding Buudy Sensitive Scalp Shampoo 400ml pump bottle against draped plum silk backdrop",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-botanical-ingredients-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml surrounded by fresh organic plums, linden blossoms and jasmine flowers on travertine stone",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-formula-numbers-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo formula in numbers infographic: 98% natural origin, 400ml, COSMOS Natural, unisex",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-shower-shelf-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml on warm limestone shower ledge beside folded cream linen towel UK",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-lather-texture-uk.webp"),
      alt: "Silky translucent botanical shampoo gel blending into soft airy lather on cream marble slab UK",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-scalp-massage-lifestyle-uk.webp"),
      alt: "Woman washing hair under warm shower lathering gentle Buudy Sensitive Scalp Shampoo into scalp",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-how-to-use-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo who it's for and 3-step how to use guide with filtered water",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-editorial-vanity-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml styled on sunlit travertine bathroom vanity with ribbed glass and linen towel",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-key-ingredients-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo key ingredients infographic: betaine, wheat protein, organic plum, linden and jasmine",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-two-core-standards-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo two core standards infographic: 98% natural origin and 400ml COSMOS Natural",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-who-is-it-for-infographic-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo who is it for infographic: scalp concerns, hair types, how to use and showerhead pairing",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-two-hand-pump-ritual-uk.webp"),
      alt: "Two hands cradling Buudy Sensitive Scalp Shampoo 400ml pump bottle in warm sunlit window shadows",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-mirror-over-shoulder-uk.webp"),
      alt: "Over-the-shoulder bathroom mirror editorial holding Buudy Sensitive Scalp Shampoo 400ml in warm amber light",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-travertine-sink-flatlay-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml lying diagonally across sunlit travertine bathroom sink ledge",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-macro-clear-gel-drip-uk.webp"),
      alt: "Macro close-up of crystal-clear botanical Buudy Sensitive Scalp Shampoo gel dripping down white pump shoulder",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-linen-vanity-vignette-uk.webp"),
      alt: "Sunlit linen tabletop vignette dispensing a clear droplet of Buudy Sensitive Scalp Shampoo beside scalloped ceramics",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-art-book-flatlay-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml overhead editorial flatlay resting on open monochrome art book",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-macro-clear-gel-pour-uk.webp"),
      alt: "Ultra-tight macro of viscous crystal-clear Buudy Sensitive Scalp Shampoo gel pouring over white pump collar",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-two-hand-pump-catch-uk.webp"),
      alt: "Close-up dispensing a clear glossy dollop of Buudy Sensitive Scalp Shampoo onto fingertip",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-horizontal-gel-pour-uk.webp"),
      alt: "Minimalist studio shot of clear Buudy Sensitive Scalp Shampoo gel pouring onto horizontal 400ml pump bottle",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-plum-hand-hold-alt-uk.webp"),
      alt: "Hand holding Buudy Sensitive Scalp Shampoo 400ml tilted against solid deep plum studio backdrop",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-crystal-coupe-ribbon-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml styled in clear crystal coupe glass with plum satin ribbon on scalloped plates",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-diagonal-travertine-flatlay-uk.webp"),
      alt: "Overhead diagonal flatlay of Buudy Sensitive Scalp Shampoo 400ml on warm beige travertine stone",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-two-hands-dispensing-ritual-uk.webp"),
      alt: "Two-hand ritual pressing Buudy Sensitive Scalp Shampoo pump nozzle to release a clear botanical gel droplet",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-manicure-bottle-portrait-uk.webp"),
      alt: "Olive-manicured hand holding Buudy Sensitive Scalp Shampoo 400ml against draped warm cream fabric",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-front-back-sage-duo-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml front and back pump bottles side by side on sage-grey stone counter",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-hand-lather-swatch-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml held above silky clear gel swatch transforming into airy micro-lather on hand",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-bottle-over-hand-gel-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml held above glistening clear botanical shampoo gel ribbon on back of hand",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-front-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml cream-label pump bottle studio front view UK",
    },
    {
      src: shampooAsset("buudy-sensitive-scalp-shampoo-back-uk.webp"),
      alt: "Buudy Sensitive Scalp Shampoo 400ml back label showing full INCI ingredients and ECOCERT COSMOS Natural symbols UK",
    },
  ],
  gifts: [],
  specs: [
    { label: "Size / Volume", value: "400 ml / 13.53 fl oz" },
    { label: "Best For", value: "Dry, itchy, delicate & reactive scalps (men & women)" },
    { label: "Key Actives", value: "Betaine, Hydrolysed Wheat Protein & Organic Plum Extract" },
    { label: "Natural Origin", value: "98% natural origin of total ingredients" },
    { label: "Fragrance", value: "Minimal natural-origin scent (phthalate-free)" },
    { label: "Certification", value: "ECOCERT COSMOS Natural · Vegan · Made in Latvia" },
  ],
  included: [
    { quantity: "1x", label: "400 ml Buudy Sensitive Scalp Shampoo (Recyclable HDPE #2 Pump Bottle)" },
  ],
  highlights: [
    "Aqua/Water",
    "Sodium Coco-Sulfate",
    "Cocamidopropyl Betaine",
    "Coco-Glucoside",
    "Betaine",
    "Glyceryl Oleate",
    "Prunus Domestica (Plum) Fruit Extract*",
    "Sodium Chloride",
    "Citric Acid",
    "Parfum/Fragrance",
    "Benzyl Alcohol",
    "Hydrolyzed Wheat Protein",
    "Tilia Cordata (Linden) Flower Extract*",
    "Sodium Benzoate",
    "Potassium Sorbate",
    "Jasminum Officinale (Jasmine) Extract",
    "Leuconostoc/Radish Root Ferment Filtrate",
  ],
  keyBenefits: [
    "Gently lifts daily buildup without stripping protective scalp lipids",
    "Betaine and organic linden flower extract soothe dry, tight, reactive scalps",
    "Hydrolysed wheat protein helps leave hair soft, light, and manageable",
    "Minimal phthalate-free natural scent suited equally for men and women",
  ],
  productSignals: [
    "98% Natural Origin",
    "COSMOS Natural",
    "Unisex Formula",
    "Phthalate Free",
    "Vegan",
    "Made in EU",
  ],
  badges: [
    "ECOCERT COSMOS Natural",
    "ISO 22716:2007 GMP",
    "98% Natural Origin",
    "Recyclable HDPE #2 Bottle",
  ],
  faqs: [
    {
      question: "Is Buudy Sensitive Scalp Shampoo suitable for both men and women?",
      answer:
        "Yes — it is a fully unisex, low-fragrance formula designed for anyone with a dry, delicate, or easily irritated scalp. Only a minimal amount of phthalate-free natural fragrance is used to balance the raw botanical base.",
    },
    {
      question: "Why pair it with a filtered showerhead?",
      answer:
        "Unfiltered UK hard water carries chlorine and dissolved minerals that dry out the scalp barrier and dull shampoo lather. Rinsing with low-chlorine filtered water lets gentle cleansers lather effortlessly and leave your scalp calm and residue-free.",
    },
    {
      question: "Can I use this shampoo every day?",
      answer:
        "Yes. The gentle coco-glucoside and betaine cleansing base is formulated for regular everyday washing without leaving hair feeling stripped, tight, or heavy.",
    },
    {
      question: "How does the £49 Subscribe & Save option work?",
      answer:
        "Choose Subscribe & Save to receive your 400 ml bottle monthly for £49 (saving £50 vs the £99 one-time price) with free tracked UK delivery. You can pause, skip, or cancel anytime.",
    },
    {
      question: "Is it certified natural and vegan?",
      answer:
        "Yes. 98% of the total ingredients are of natural origin, independently certified COSMOS Natural by ECOCERT Greenlife, vegan, and manufactured in Latvia under ISO 22716 GMP standards.",
    },
  ],
};

export const shampooPageConfig: BathProductConfig = {
  product: buudySensitiveScalpShampoo,
  subscriptionPriceCents: SHAMPOO_SUBSCRIBE_PRICE_CENTS,
  eyebrow: "Buudy Hair & Scalp Care · 400 ml",
  headline: (
    <>
      Calm cleansing for{" "}
      <em className="buudy-italic">sensitive, dry scalps.</em>
    </>
  ),
  subline:
    "A gentle, unisex COSMOS Natural daily shampoo powered by Betaine, Wheat Protein, and organic Plum & Linden Flower extracts. Built for hard-water UK showers and reactive scalps.",
  bullets: [
    "98% natural origin cleansing base without harsh stripping",
    "Betaine + wheat protein for soft, manageable hair & calm roots",
    "Minimal phthalate-free scent made for both men and women",
  ],
  volumeLabel: "400 ml / 13.53 fl oz",
  reviewSummaryLabel: "UNISEX · ECOCERT COSMOS NATURAL",
  formulaEyebrow: "Inside the Formula",
  formulaTitle: (
    <>
      Gentle plant cleansers,{" "}
      <em className="buudy-italic">balanced for daily comfort</em>.
    </>
  ),
  formulaCopy:
    "Formulated for dry, tight, and easily irritated scalps. Combines soothing Betaine and Hydrolysed Wheat Protein with organic Plum Fruit, Linden Flower, and Jasmine extracts to cleanse thoroughly while helping preserve essential moisture.",
  formulaImage: shampooAsset("buudy-sensitive-scalp-shampoo-lather-texture-uk.webp"),
  formulaImageAlt: "Silky gel shampoo and soft micro-lather macro texture on cream marble",
  keyActives: [
    {
      tag: "Betaine",
      name: "Moisture Barrier Support",
      role: "Sugar-beet derived humectant that calms scalp discomfort and helps reduce post-wash tightness.",
    },
    {
      tag: "Wheat",
      name: "Hydrolysed Protein",
      role: "Conditions hair fibres during washing for softer, smoother, more resilient-feeling strands.",
    },
    {
      tag: "Organic",
      name: "Plum & Linden Extracts",
      role: "Botanical flower and fruit extracts that comfort delicate skin and keep the scalp balanced.",
    },
  ],
  supportingIngredients: [
    "Coco-Glucoside",
    "Glyceryl Oleate",
    "Organic Plum Fruit Extract",
    "Organic Linden Flower Extract",
    "Jasmine Extract",
    "Radish Root Ferment",
  ],
  texturePercent: 45,
  textureLabel: "Silky gel wash",
  finishPercent: 28,
  finishLabel: "Clean, weightless lift",
  finishEndLabel: "Rich",
  aromaLabel: "Minimal natural-origin scent (phthalate-free, gender-neutral)",
  detailCards: [
    {
      num: "01",
      eyebrow: "Natural Origin",
      stat: "98%",
      title: "Ingredients of natural origin",
      copy: "Crafted with gentle plant-derived surfactants and organic botanical extracts — zero silicones or parabens.",
      foot: "ECOCERT COSMOS Natural Standard",
      tone: "plum",
    },
    {
      num: "02",
      eyebrow: "Scalp Focus",
      stat: "Calm",
      title: "Built for dry & reactive scalps",
      copy: "Cleanses gently without stripping the lipid barrier that keeps tight, itchy scalps comfortable.",
      foot: "Suitable for daily washing",
      tone: "cream",
    },
    {
      num: "03",
      eyebrow: "Unisex Design",
      stat: "All",
      title: "Shared bathroom staple",
      copy: "Minimal phthalate-free fragrance designed equally for men and women in one clean 400 ml pump bottle.",
      foot: "400 ml / 13.53 fl oz",
      tone: "gold",
    },
    {
      num: "04",
      eyebrow: "Hair Feel",
      stat: "Soft",
      title: "Wheat protein conditioning",
      copy: "Leaves hair feeling light, smooth, and easy to comb without heavy silicone buildup.",
      foot: "Safe for everyday routines",
      tone: "soft",
    },
    {
      num: "05",
      eyebrow: "Origin",
      stat: "EU",
      title: "Made in Latvia under GMP",
      copy: "Formulated and bottled under ISO 22716:2007 Good Manufacturing Practice quality control.",
      foot: "EU Cosmetic Compliant",
      tone: "cream",
    },
    {
      num: "06",
      eyebrow: "Hard Water Pair",
      stat: "Step 2",
      title: "Best after filtered water",
      copy: "Pairs with the Buudy 25-Stage Filtered Showerhead for cleaner rinsing and calmer scalp skin.",
      foot: "View Filtered Showerhead",
      href: "/products/buudy-shower-head",
      tone: "plum",
    },
  ],
  ritualSteps: [
    {
      step: "01",
      title: "Wet with filtered water",
      copy: "Saturate hair and scalp thoroughly under warm filtered water to prep strands without chlorine irritation.",
    },
    {
      step: "02",
      title: "Massage 1–2 pumps gently",
      copy: "Work a creamy lather across your scalp with fingertips for 30–60 seconds to lift buildup and excess oil.",
    },
    {
      step: "03",
      title: "Rinse clean & follow care",
      copy: "Rinse thoroughly with warm water. Repeat if desired, then towel dry gently and follow your normal routine.",
    },
  ],
  formulaStandards: [
    "ECOCERT COSMOS Natural",
    "98% Natural Origin",
    "Phthalate Free",
    "Unisex Formula",
    "Vegan Friendly",
    "No Heavy Silicones",
  ],
  partnerBadges: [
    "ISO 22716:2007 GMP",
    "Made in Latvia, EU",
    "Recyclable HDPE #2",
  ],
  pairNote: {
    eyebrow: "Complete Your Shower Routine",
    title: "Pair with the Buudy Filtered Showerhead",
    copy: "Chlorine and hard-water minerals undermine even the gentlest shampoo. Start with 25-stage filtered water so your cleanser works on a clean slate.",
    href: "/products/buudy-shower-head",
    ctaLabel: "Shop Showerhead",
    image: "/images/products/buudy-shower-head/01-showerhead-gallery-hero.webp",
    imageAlt: "Buudy 25-Stage Filtered Showerhead in polished chrome",
  },
};
