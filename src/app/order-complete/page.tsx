import type { Metadata } from "next";
import { headers } from "next/headers";
import { OrderCompletePageClient } from "@/components/whop-checkout/OrderCompletePageClient";
import { handleLoadOrderComplete } from "@/lib/whop-checkout/order-complete.server";
import { runWithContext } from "@/lib/whop-checkout/request-context.server";
import { PAYMENT_ID } from "@/lib/whop-checkout/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false, follow: false },
};

function paymentIdFrom(search: Record<string, unknown>): string {
  for (const key of ["payment_id", "payment", "receipt_id"]) {
    const value = search[key];
    if (typeof value === "string" && PAYMENT_ID.test(value)) {
      return value;
    }
  }
  return "";
}

export default async function OrderCompleteRoutePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawSearch = await searchParams;
  const search: Record<string, unknown> = {};
  for (const key of ["payment_id", "payment", "receipt_id", "order", "rt", "status"]) {
    const value = rawSearch[key];
    if (typeof value === "string") search[key] = value;
  }

  const paymentId = paymentIdFrom(search);
  const reqHeaders = await headers();
  const hdrs = new Headers();
  reqHeaders.forEach((v, k) => hdrs.set(k, v));

  const loaded = paymentId
    ? await runWithContext(
        { headers: hdrs, url: "https://www.buudy.co.uk/order-complete" },
        () => handleLoadOrderComplete({ paymentId }),
      )
    : null;

  return <OrderCompletePageClient loaded={loaded} search={search} />;
}
