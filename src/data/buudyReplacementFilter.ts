import type { ProductImage } from "@/lib/media";
import { market } from "@/lib/market";
import { FILTER_ONETIME_1_PLAN_ID } from "@/lib/checkout";
import type { Product } from "./products";

export const REPLACEMENT_FILTER_ID = "buudy-replacement-filter";
const slug = REPLACEMENT_FILTER_ID;

export const filterAsset = (filename: string) =>
  `/images/products/buudy-replacement-filter/${filename}`;

export const replacementFilterGallery: ProductImage[] = [
  {
    src: filterAsset("01-filter-hero.webp"),
    alt: "Buudy 25-Stage Replacement Filter Cartridge in smooth matte white finish",
  },
  {
    src: filterAsset("02-filter-cutaway.webp"),
    alt: "Buudy 25-Stage Replacement Filter cutaway showing KDF-55 and calcium sulfite filtration media",
  },
  {
    src: filterAsset("05-filter-3pack-bundle.webp"),
    alt: "Buudy 25-Stage Replacement Filter 3-Pack Studio Trio (9 Months Supply)",
  },
  {
    src: filterAsset("06-filter-chrome-chamber.webp"),
    alt: "Buudy polished-chrome showerhead housing showing clean white replacement filter installation",
  },
  {
    src: filterAsset("03-filter-top-mesh.webp"),
    alt: "Overhead view of stainless steel micro-mesh inlet screen on Buudy replacement cartridge",
  },
  {
    src: filterAsset("04-filter-angle.webp"),
    alt: "Angled studio view of Buudy 25-Stage Replacement Filter Cartridge",
  },
];

export const buudyReplacementFilter = {
  slug,
  href: `/products/${slug}`,
  name: "Buudy 25-Stage Replacement Filter",
  status: "Universal Refill Cartridge",
  priceCents: 4500,
  compareAtCents: 4500,
  subscribePriceCents: 3500,
  pack3PriceCents: 9900,
  pack3CompareAtCents: 13500,
  rating: 4.9,
  reviewCount: 2612,
  description:
    "25-stage replacement cartridge engineered with KDF-55, Calcium Sulfite, Vitamin C, and activated carbon to keep your Buudy Filtered Showerhead performing at full purity for up to 90 days.",
  gallery: replacementFilterGallery,
  hero: replacementFilterGallery[0],
};

export const replacementFilterCartProduct: Product = {
  ...buudyReplacementFilter,
  id: REPLACEMENT_FILTER_ID,
  sku: "BUUDY-REPLACEMENT-FILTER",
  planId: FILTER_ONETIME_1_PLAN_ID,
  isSubscription: false,
  template: "minimal",
  heroTitle: buudyReplacementFilter.name,
  heroEmphasis: "",
  shortDescription:
    "Single 25-Stage Replacement Cartridge (3 Months / 10,000 Gal) — One-Time",
  seoTitle: "Buudy 25-Stage Replacement Filter Cartridge | Buudy UK",
  seoDescription: buudyReplacementFilter.description,
  currency: market.currency,
  rating: 4.9,
  reviewCount: 2612,
  customerCount: "10,000+",
  promoCode: "",
  promoLabel: "",
  cartImage: filterAsset("04-filter-angle.webp"),
  stickyCartImage: filterAsset("04-filter-angle.webp"),
  gifts: [],
  specs: [
    { label: "Filtration core", value: "25-Stage KDF-55, Calcium Sulfite, Vitamin C & Carbon" },
    { label: "Filter capacity", value: "10,000 gallons (~90 days for 1 person / 45 days for 2+)" },
    { label: "Cartridge shell", value: "Unbranded smooth matte white BPA-free housing" },
    { label: "Swap time", value: "Under 30 seconds — twist open & drop in, zero tools" },
  ],
  included: [
    { quantity: "1", label: "Buudy 25-Stage Replacement Filter Cartridge (White)" },
  ],
  highlights: [
    "Neutralizes chlorine, heavy metals, pipe rust & limescale residue",
    "Restores full flow pressure & supports softer hair + calmer scalp",
    "Tool-free 30-second twist swap inside your chrome showerhead",
  ],
  faqs: [],
  badges: [],
};
