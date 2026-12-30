import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HideOnPaths } from "@/components/layout/HideOnPaths";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import { AttributionCapture } from "@/components/integrations/AttributionCapture";
import { ClarityAnalytics } from "@/components/integrations/ClarityAnalytics";
import { KlaviyoAnalytics } from "@/components/integrations/KlaviyoAnalytics";
import { MarketingAnalytics } from "@/components/integrations/MarketingAnalytics";
import { TawkToWidget } from "@/components/integrations/TawkToWidget";
import { GlobalImageLoader } from "@/components/ui/GlobalImageLoader";
import { market } from "@/lib/market";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(market.siteUrl),
  title: {
    default: "Best LED Face Mask UK | Buudy Light Therapy",
    template: "%s | Buudy",
  },
  description:
    "UK LED face mask for red light therapy, blue light acne routines, anti-ageing skincare, full face and neck coverage, and salon-grade home treatments.",
  applicationName: "Buudy",
  verification: {
    google: "nqRKsSVoB5bni_WXRqWob9zh6fCXpxqGABAS_XxPr_w",
  },
  keywords: [
    "best LED face mask UK",
    "LED face mask UK",
    "red light therapy mask UK",
    "LED face mask for acne UK",
    "anti ageing LED mask",
    "near infrared face mask",
    "home light therapy mask",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-GB": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    siteName: "Buudy",
    type: "website",
    url: market.siteUrl,
    locale: "en_GB",
    title: "Best LED Face Mask UK | Buudy Light Therapy",
    description:
      "Salon-grade LED face and neck mask for UK skincare routines with 192 LEDs, 7 wavelengths plus 830nm near-infrared, and a launch glow kit.",
    images: [
      {
        url: "/images/products/buudy-led-mask/01-buudy-led-mask-front.webp",
        width: 1200,
        height: 1500,
        alt: "Buudy LED Face Mask with neck coverage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best LED Face Mask UK | Buudy",
    description:
      "192 LEDs, red and blue light therapy, near-infrared support, cordless wearability, and face plus neck coverage.",
    images: ["/images/products/buudy-led-mask/01-buudy-led-mask-front.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${fraunces.variable} ${jetBrains.variable} ${playfair.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          id="microsoft-uet-355060364"
          dangerouslySetInnerHTML={{
            __html: `(function(w, d, t, u, o) {w[u] = w[u] || [], o.ts = (new Date).getTime();var n = d.createElement(t);n.src = "https://bat.bing.net/bat.js?ti=" + o.ti + ("uetq" != u ? "&q=" + u : ""),n.async = 1, n.onload = n.onreadystatechange = function() {var s = this.readyState;s && "loaded" !== s && "complete" !== s ||(o.q = w[u], w[u] = new UET(o), w[u].push("pageLoad"),n.onload = n.onreadystatechange = null)};var i = d.getElementsByTagName(t)[0];i.parentNode.insertBefore(n, i);})(window, document, "script", "uetq", {ti: "355060364",enableAutoSpaTracking: true});`,
          }}
        />
      </head>
      <body>
        <GlobalImageLoader />
        <CartProvider>
          <HideOnPaths paths={["/cart", "/checkout", "/order-complete", "/pages/buudy-led-mask-preview"]}>
            <AnnouncementBar />
            <Header />
          </HideOnPaths>
          <main>{children}</main>
          <HideOnPaths paths={["/cart", "/checkout", "/order-complete", "/pages/buudy-led-mask-preview"]}>
            <Footer />
          </HideOnPaths>
          <HideOnPaths paths={["/checkout", "/order-complete", "/pages/buudy-led-mask-preview"]}>
            <CartDrawer />
          </HideOnPaths>
        </CartProvider>
        <AttributionCapture />
        <MarketingAnalytics />
        <HideOnPaths paths={["/checkout", "/order-complete", "/order-confirmation"]}>
          <ClarityAnalytics />
        </HideOnPaths>
        <HideOnPaths paths={["/checkout", "/order-complete", "/order-confirmation", "/pages/buudy-led-mask-preview"]}>
          <KlaviyoAnalytics />
          <TawkToWidget />
        </HideOnPaths>
      </body>
    </html>
  );
}
