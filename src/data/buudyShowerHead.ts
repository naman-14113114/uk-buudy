import { productAsset, type ProductImage } from "@/lib/media";
import type { Product } from "./products";

export const SHOWER_HEAD_ID = "buudy-shower-head";
const slug = SHOWER_HEAD_ID;

export const showerHeadAsset = (filename: string) => productAsset(filename, slug);
export const kiierrAsset = (id: string) => `/images/products/shower-head/kiierr/${id}.webp`;

const gallery: ProductImage[] = [
  { src: showerHeadAsset("buudy-filtered-showerhead-hero.png"), alt: "Buudy Filtered Showerhead in polished chrome finish, front angle" },
  { src: "/media/products/buudy-shower-head/videos/kiierr-flow.mp4", alt: "Buudy Filtered Showerhead water flow and pressure demonstration video" },
  { src: showerHeadAsset("02-shower-lifestyle.webp"), alt: "Woman enjoying clear filtered shower water with soft healthy hair" },
  { src: showerHeadAsset("04-15-stage-filtration.jpg"), alt: "Buudy Filtered Showerhead 15-stage filtration cutaway and breakdown" },
  { src: showerHeadAsset("03-hair-results.png"), alt: "Clinical survey results: 93% softer hair and 87% less hair on brush" },
  { src: showerHeadAsset("04-skin-results.png"), alt: "Clinical survey results: 89% clearer and more radiant skin" },
  { src: kiierrAsset("3f63e004-39cb-45cf-9afd-9abe90170997"), alt: "Running water stream from Buudy Filtered Showerhead against dark tile" },
  { src: showerHeadAsset("buudy-filtered-showerhead-hair-skin-survey-results.webp"), alt: "Showerhead survey: 93% reported softer hair, 87% saw less hair in the drain and on the brush, and 89% reported clearer skin." },
  { src: kiierrAsset("db515249-d30d-424c-b486-39418c7a7021"), alt: "20-stage replaceable filtration cartridge cutaway exploded view" },
  { src: kiierrAsset("5b1e0cf2-ae80-4de7-b67d-9cffbd07ea62"), alt: "Buudy Filtered Showerhead 24h Cyber Monday Extended bundle with extra cartridges and Teflon tape" },
  { src: kiierrAsset("6573e93e-bd54-47b8-b70d-352d76f97e5e"), alt: "Buudy Filtered Showerhead fitted to fixed wall shower arm in modern bathroom" },
];

export const buudyShowerHead = {
  slug,
  href: `/products/${slug}`,
  name: "Buudy Filtered Showerhead",
  status: "24h Cyber Monday Extended bundle",
  priceCents: 14900,
  compareAtCents: 29900,
  rating: 4.8,
  reviewCount: 2643,
  description: "A fixed, polished-chrome 20-stage filtered showerhead with a 152 mm spray face and replaceable filter cartridge.",
  gallery,
  hero: gallery[0],
};

export const showerHeadBundleDescription = "Filtered showerhead with its 20-stage filter, plus 2 extra replacement filters (3 cartridges in total — 9 months of pure water).";

export const showerHeadCartProduct: Product = {
  ...buudyShowerHead,
  id: SHOWER_HEAD_ID,
  sku: "BUUDY-SHOWER-HEAD-BUNDLE",
  template: "minimal",
  heroTitle: buudyShowerHead.name,
  heroEmphasis: "",
  shortDescription: showerHeadBundleDescription,
  seoTitle: buudyShowerHead.name,
  seoDescription: buudyShowerHead.description,
  currency: "GBP",
  rating: 4.8,
  reviewCount: 2643,
  customerCount: "2,600+",
  promoCode: "",
  promoLabel: "",
  cartImage: showerHeadAsset("buudy-filtered-showerhead-hero.png"),
  gifts: [],
  specs: [],
  included: [
    { quantity: "1", label: "Buudy Filtered Showerhead (polished chrome, 152 mm face)" },
    { quantity: "1", label: "20-Stage Filter Cartridge (pre-installed inside head)" },
    { quantity: "2", label: "Extra Replacement Filter Cartridges (3 filters total)" },
    { quantity: "1", label: "Roll of Teflon Thread-Seal Tape" },
    { quantity: "1", label: "Rubber O-Ring Flow Seal" },
  ],
  highlights: [],
  faqs: [],
  badges: [],
};
