import type { Metadata } from "next";
import { SelfnamedBathProductPage } from "@/components/product/SelfnamedBathProductPage";
import {
  bodyCleanserPageConfig,
  buudySensitiveSkinCleanser,
} from "@/data/buudySensitiveSkinCleanser";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
  productJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const pagePath = "/products/buudy-sensitive-skin-face-body-cleanser";

export const metadata: Metadata = {
  title: buudySensitiveSkinCleanser.seoTitle,
  description: buudySensitiveSkinCleanser.seoDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    title: buudySensitiveSkinCleanser.seoTitle,
    description: buudySensitiveSkinCleanser.seoDescription,
    url: absoluteUrl(pagePath),
    type: "website",
    images: [{ url: buudySensitiveSkinCleanser.gallery[0].src }],
  },
};

export default function BuudySensitiveSkinFaceBodyCleanserPage() {
  return (
    <>
      {[
        organizationJsonLd(),
        websiteJsonLd(),
        productJsonLd(buudySensitiveSkinCleanser),
        breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Collections", url: "/collections/all" },
          { name: buudySensitiveSkinCleanser.name, url: pagePath },
        ]),
        faqJsonLd(buudySensitiveSkinCleanser.faqs),
      ].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SelfnamedBathProductPage config={bodyCleanserPageConfig} />
    </>
  );
}
