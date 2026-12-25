import { productAsset, productMediaAsset, type ProductImage } from "@/lib/media";
import { market } from "@/lib/market";
import type { Product } from "./products";
import galleryDisplay from "./shower-head-gallery-display.json";

export const SHOWER_HEAD_ID = "buudy-shower-head";
const slug = SHOWER_HEAD_ID;

export const showerHeadAsset = (filename: string) => productAsset(filename, slug);
export const kiierrAsset = (id: string) => `/images/products/shower-head/kiierr/${id}.webp`;

const gallery: ProductImage[] = [
  { src: showerHeadAsset("01-showerhead-gallery-hero.webp"), alt: "Buudy Filtered Showerhead in polished chrome finish, studio angle" },
  { src: showerHeadAsset("02-showerhead-gallery-lifestyle.webp"), alt: "Woman enjoying clear filtered shower water from Buudy chrome showerhead" },
  { src: showerHeadAsset("03-showerhead-gallery-filtration.webp"), alt: "Buudy Filtered Showerhead 25-stage filtration cutaway and breakdown" },
  { src: showerHeadAsset("03-hair-results-lossless.webp"), alt: "Clinical survey results: 93% softer hair and 87% less hair on brush" },
  { src: showerHeadAsset("04-skin-results-lossless.webp"), alt: "Clinical survey results: 89% clearer and more radiant skin" },
  { src: showerHeadAsset("buudy-filtered-showerhead-hair-skin-survey-results.webp"), alt: "Showerhead survey: 93% reported softer hair, 87% saw less hair in the drain and on the brush, and 89% reported clearer skin." },
  { src: kiierrAsset("db515249-d30d-424c-b486-39418c7a7021"), alt: "Before-and-after close-ups of a scalp and cheek" },
];

const displayBySource: Partial<Record<string, ProductImage["display"]>> = galleryDisplay;

const [heroSlide, ...remainingSlides] = gallery.map((image) => ({
  ...image,
  display: displayBySource[image.src],
}));

export const showerHeadGallery: ProductImage[] = [
  heroSlide,
  {
    src: productMediaAsset("buudy-filtered-showerhead-routine.mp4", slug, "videos"),
    alt: "Installing the Buudy Filtered Showerhead and rinsing hair under the spray",
    video: {
      poster: showerHeadAsset("buudy-filtered-showerhead-routine.webp"),
      fullscreenSrc: productMediaAsset("buudy-filtered-showerhead-routine-full.mp4", slug, "videos"),
      fullscreenType: "video/mp4",
    },
  },
  {
    src: productMediaAsset("buudy-filtered-showerhead-water-flow.mp4", slug, "videos"),
    alt: "Water flowing from a chrome showerhead, with close-ups of the spray face and jets",
    video: {
      poster: showerHeadAsset("buudy-filtered-showerhead-water-flow.webp"),
      fullscreenSrc: productMediaAsset("buudy-filtered-showerhead-water-flow-4k.mp4", slug, "videos"),
      fullscreenType: 'video/mp4; codecs="hvc1.1.6.L180.90, mp4a.40.2"',
    },
  },
  ...remainingSlides,
];

export const buudyShowerHead = {
  slug,
  href: `/products/${slug}`,
  name: "Buudy Filtered Showerhead",
  status: "Special offer bundle",
  priceCents: 19900,
  compareAtCents: 29900,
  rating: 4.9,
  reviewCount: 2612,
  description: "A fixed, polished-chrome 25-stage filtered showerhead with a 152 mm spray face and replaceable filter cartridge.",
  gallery,
  hero: gallery[0],
};

export const showerHeadBundleDescription = "Filtered showerhead with its 25-stage filter, plus 2 extra replacement filters (3 cartridges in total — 9 months of pure water).";

export const showerHeadCartProduct: Product = {
  ...buudyShowerHead,
  id: SHOWER_HEAD_ID,
  planId: "plan_woiesAARodl7d",
  isSubscription: false,
  sku: "BUUDY-SHOWER-HEAD-BUNDLE",
  template: "minimal",
  heroTitle: buudyShowerHead.name,
  heroEmphasis: "",
  shortDescription: showerHeadBundleDescription,
  seoTitle: buudyShowerHead.name,
  seoDescription: buudyShowerHead.description,
  currency: market.currency,
  rating: 4.9,
  reviewCount: 2612,
  customerCount: "10,000+",
  promoCode: "",
  promoLabel: "",
  cartImage: gallery[0].src,
  gifts: [
    {
      id: "buudy-replacement-filter-bonus",
      label: "Free Gift",
      name: "Buudy 25-Stage Replacement Filter",
      valueCents: 4500,
      image: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
      href: "/products/buudy-replacement-filter",
    },
  ],
  specs: [],
  included: [
    { quantity: "1", label: "Buudy Filtered Showerhead (polished chrome, 152 mm face)" },
    { quantity: "1", label: "25-Stage Filter Cartridge (pre-installed inside head)" },
    { quantity: "2", label: "Extra Replacement Filter Cartridges (3 filters total)" },
    { quantity: "1", label: "Roll of Teflon Thread-Seal Tape" },
    { quantity: "1", label: "Rubber O-Ring Flow Seal" },
  ],
  highlights: [],
  faqs: [],
  badges: [],
};
