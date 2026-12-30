import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:",
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "connect-src 'self' https: wss:",
  "frame-src https:",
  "worker-src 'self' blob: https:",
  "media-src 'self' blob: https:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingIncludes: {
    "/api/lifecycle/order-email": ["./public/Buudy-Cleopatra-LED-Mask-User-Manual.pdf"],
    "/api/cron/lifecycle-emails": ["./public/Buudy-Cleopatra-LED-Mask-User-Manual.pdf"],
  },
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.trustpilotreview.shop",
      },
      {
        protocol: "https",
        hostname: "img.thesitebase.net",
      },
      {
        protocol: "https",
        hostname: "img.shopbase.com",
      },
      {
        protocol: "https",
        hostname: "assets.thesitebase.net",
      },
      {
        protocol: "https",
        hostname: "images.videowise.com",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "www.selfnamed.com",
      },
      {
        protocol: "https",
        hostname: "static.selfnamed.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "*.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "prod-selfnamed-com.s3.eu-central-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "media-dynamic.okendo.io",
      },
      {
        protocol: "https",
        hostname: "d4yxl4pe8dqlj.cloudfront.net",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      ...["/checkout/:path*", "/order-complete", "/order-confirmation/:path*", "/api/whop-checkout/:path*"].map((source) => ({
        source,
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      })),
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Canonicalize naked root domain to Apple Pay-verified www.buudy.co.uk (308 permanent)
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "buudy.co.uk",
          },
        ],
        destination: "https://www.buudy.co.uk/:path*",
        permanent: true,
      },
      // xPage Drop exact slugs
      {
        source: "/policies/privacy",
        destination: "/policies/privacy-policy",
        permanent: true,
      },
      {
        source: "/policies/refund_return",
        destination: "/policies/return-policy",
        permanent: true,
      },
      {
        source: "/policies/shipping",
        destination: "/policies/shipping-policy",
        permanent: true,
      },
      {
        source: "/policies/terms_of_service",
        destination: "/policies/terms-of-service",
        permanent: true,
      },
      // Root policy shortcuts to canonical /policies/*
      {
        source: "/privacy-policy",
        destination: "/policies/privacy-policy",
        permanent: true,
      },
      {
        source: "/return-policy",
        destination: "/policies/return-policy",
        permanent: true,
      },
      {
        source: "/shipping-policy",
        destination: "/policies/shipping-policy",
        permanent: true,
      },
      {
        source: "/terms-of-service",
        destination: "/policies/terms-of-service",
        permanent: true,
      },
      {
        source: "/refund-policy",
        destination: "/policies/refund-policy",
        permanent: true,
      },
      {
        source: "/cookies-policy",
        destination: "/policies/cookies-policy",
        permanent: true,
      },
      {
        source: "/policies/order-tracking",
        destination: "/order-tracking",
        permanent: true,
      },
      // E-Book product page redirects
      {
        source: "/pages/skincare-guide",
        destination: "/products/skincare-ebook",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
