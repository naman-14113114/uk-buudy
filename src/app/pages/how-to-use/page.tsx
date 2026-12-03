import type { Metadata } from "next";
import { HowToUseMaskPage } from "@/components/guide/HowToUseMaskPage";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Use Your Buudy LED Mask | Video & Visual Setup Guide",
  description:
    "Official Buudy 7 Colour LED Mask video walkthrough and 8-step visual setup guide covering USB-C safety lockout, top master switch, and outer bronze forehead touch sensors.",
  alternates: {
    canonical: "/pages/how-to-use",
  },
  openGraph: {
    title: "How to Use Your Buudy LED Mask | Video & Visual Guide",
    description:
      "Step-by-step video demonstrations and illustrated controls for the Buudy 7 Colour LED Mask.",
    url: absoluteUrl("/pages/how-to-use"),
  },
};

export default function Page() {
  return <HowToUseMaskPage />;
}
