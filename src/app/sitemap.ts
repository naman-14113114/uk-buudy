import type { MetadataRoute } from "next";
import { market } from "@/lib/market";

const routes = [
  { path: "/", lastModified: "2026-06-16" },
  { path: "/products/buudy-led-mask", lastModified: "2026-06-16" },
  { path: "/products/buudy-shower-head", lastModified: "2026-12-31" },
  { path: "/products/buudy-replacement-filter", lastModified: "2026-12-24" },
  { path: "/products/buudy-sensitive-scalp-shampoo", lastModified: "2026-12-31" },
  { path: "/products/buudy-sensitive-skin-face-body-cleanser", lastModified: "2026-12-31" },
  { path: "/pages/best-led-face-mask-uk", lastModified: "2026-06-16" },
  { path: "/products/red-light-torch", lastModified: "2026-06-16" },
  { path: "/pages/contact-us", lastModified: "2026-06-16" },
  { path: "/pages/about-us", lastModified: "2026-06-16" },
  { path: "/pages/faqs", lastModified: "2026-06-16" },
  { path: "/pages/how-to-use", lastModified: "2026-12-03" },
  { path: "/order-tracking", lastModified: "2026-10-13" },
  { path: "/pages/skincare-quiz", lastModified: "2026-06-16" },
  { path: "/pages/premium-travel-box", lastModified: "2026-06-16" },
  { path: "/pages/buudy-led-torch", lastModified: "2026-06-16" },
  { path: "/pages/skincare-ebook", lastModified: "2026-09-29" },
  { path: "/products/skincare-ebook", lastModified: "2026-10-17" },
  { path: "/products/buudy-gift-card", lastModified: "2026-10-17" },
  { path: "/products/buudy-package-protection", lastModified: "2026-10-17" },
  { path: "/ebook", lastModified: "2026-09-29" },
  { path: "/pages/press", lastModified: "2026-09-29" },
  { path: "/press", lastModified: "2026-09-29" },
  { path: "/policies/shipping-policy", lastModified: "2026-06-16" },
  { path: "/policies/return-policy", lastModified: "2026-06-16" },
  { path: "/policies/refund-policy", lastModified: "2026-06-16" },
  { path: "/policies/privacy-policy", lastModified: "2026-06-16" },
  { path: "/policies/terms-of-service", lastModified: "2026-06-16" },
  { path: "/policies/cookies-policy", lastModified: "2026-06-16" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${market.siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified: new Date(route.lastModified),
  }));
}
