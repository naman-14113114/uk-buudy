import type { Metadata } from "next";
import { headers } from "next/headers";
import { CheckoutPageClient } from "@/components/whop-checkout/CheckoutPageClient";
import { ITEM_UNAVAILABLE } from "@/lib/whop-checkout/messages";
import { checkoutLink } from "@/lib/whop-checkout/order";
import { handleLoadOrder } from "@/lib/whop-checkout/order.server-actions";
import { runWithContext } from "@/lib/whop-checkout/request-context.server";
import {
  CHECKOUT_SETTINGS,
  settingsFingerprint,
} from "@/lib/whop-checkout/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Secure Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutRoutePage({
  params,
  searchParams,
}: {
  params: Promise<{ planId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { planId } = await params;
  const rawSearch = await searchParams;
  const search: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rawSearch)) {
    search[k] = Array.isArray(v) ? v[0] : v;
  }

  const link = checkoutLink(planId, {
    quantity: search.quantity,
    items: search.items,
  });

  const reqHeaders = await headers();
  const hdrs = new Headers();
  reqHeaders.forEach((v, k) => hdrs.set(k, v));

  let loaded = null;
  if (!link) {
    loaded = { refused: ITEM_UNAVAILABLE };
  } else {
    try {
      loaded = await runWithContext(
        { headers: hdrs, url: "https://www.buudy.co.uk/checkout/" + encodeURIComponent(planId) },
        () =>
          handleLoadOrder({
            ...link,
            withTerms: CHECKOUT_SETTINGS.requireTermsAgreement,
            settings: settingsFingerprint(),
          }),
      );
    } catch (err) {
      console.error("[checkout/[planId]] SSR load failed:", err);
      loaded = null;
    }
  }

  return (
    <CheckoutPageClient
      planId={planId}
      search={search}
      loaded={loaded}
    />
  );
}
