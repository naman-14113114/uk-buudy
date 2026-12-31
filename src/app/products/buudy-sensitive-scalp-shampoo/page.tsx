import type { Metadata } from "next";
import { SelfnamedBathProductPage } from "@/components/product/SelfnamedBathProductPage";
import {
  buudySensitiveScalpShampoo,
  shampooPageConfig,
} from "@/data/buudySensitiveScalpShampoo";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
  productJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const pagePath = "/products/buudy-sensitive-scalp-shampoo";

export const metadata: Metadata = {
  title: buudySensitiveScalpShampoo.seoTitle,
  description: buudySensitiveScalpShampoo.seoDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    title: buudySensitiveScalpShampoo.seoTitle,
    description: buudySensitiveScalpShampoo.seoDescription,
    url: absoluteUrl(pagePath),
    type: "website",
    images: [{ url: buudySensitiveScalpShampoo.gallery[0].src }],
  },
};

export default function BuudySensitiveScalpShampooPage() {
  return (
    <>
      {[
        organizationJsonLd(),
        websiteJsonLd(),
        productJsonLd(buudySensitiveScalpShampoo),
        breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Collections", url: "/collections/all" },
          { name: buudySensitiveScalpShampoo.name, url: pagePath },
        ]),
        faqJsonLd(buudySensitiveScalpShampoo.faqs),
      ].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SelfnamedBathProductPage config={shampooPageConfig} />
    </>
  );
}
