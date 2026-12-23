import { appendAttributionToAbsoluteUrl, type AttributionPayload } from "./attribution";
import { resolveCheckoutProductId } from "./maskLandingPages";

const fallbackCheckoutUrl = "https://buudy.com/cart";

export function getCheckoutUrl() {
  return process.env.NEXT_PUBLIC_CHECKOUT_URL || fallbackCheckoutUrl;
}

export type CheckoutLine = { productId: string; quantity: number; type?: string; subtitle?: string };

export const WHOP_PRODUCT_PLANS: Record<string, string> = {
  "buudy-led-mask": "plan_IY6bXASo3Gh15",
  "buudy-7-colour-led-mask": "plan_IY6bXASo3Gh15",
  "buudy-shower-head": "plan_woiesAARodl7d",
  "buudy-filtered-showerhead": "plan_woiesAARodl7d",
  "buudy-red-torch": "plan_QnRz8CSLzBOhH",
  "buudy-ipl-device": "plan_l0AqhpIR9dKJj",
  "buudy-light-activating-hyaluronic-serum": "plan_j074lrPIrDe34",
  "buudy-hyaluronic-serum": "plan_j074lrPIrDe34",
};

const ADDON_PRODUCT_IDS = new Set([
  "buudy-package-protection",
  "package-protection",
  "buudy-gift-card",
  "gift-card",
  "buudy-skincare-ebook",
  "skincare-ebook",
]);

export function isAddonCheckoutProductId(productId: string) {
  return ADDON_PRODUCT_IDS.has(productId);
}

export function resolveWhopPlanId(productId: string): string | null {
  const canonical = resolveCheckoutProductId(productId);
  return WHOP_PRODUCT_PLANS[canonical] ?? WHOP_PRODUCT_PLANS[productId] ?? null;
}

export function resolveWhopPromoCode(
  codes: readonly string[],
  planIds: readonly string[],
): string {
  const normalized = codes.map((code) => code.trim().toUpperCase()).filter(Boolean);
  if (!normalized.length) return "";

  const has = (code: string) => normalized.includes(code);
  const hasShowerHead = planIds.includes("plan_woiesAARodl7d");
  const hasHighValueProduct = planIds.some((id) =>
    id === "plan_IY6bXASo3Gh15" ||
    id === "plan_woiesAARodl7d" ||
    id === "plan_l0AqhpIR9dKJj",
  );

  if (has("EX64FY32Z556") && hasHighValueProduct) return "EX64FY32Z556";
  if (has("GIFT30") && hasShowerHead) return "GIFT30";

  const hasBuudy = has("BUUDY10") || has("BUUDY");
  const hasSeasonal =
    has("HOLIDAY10") ||
    has("CYBERMONDAY10") ||
    has("CHRISTMAS10") ||
    has("BLACKFRIDAY10");

  if (has("HOLIDAY20")) return "HOLIDAY20";
  if ((hasBuudy && hasSeasonal) || has("BUUDYBF20") || has("BUUDY10BLACKFRIDAY10")) {
    return "BUUDYBF20";
  }
  for (const single of [
    "HOLIDAY10",
    "CYBERMONDAY10",
    "CHRISTMAS10",
    "BLACKFRIDAY10",
    "BUUDY10",
    "VIP50",
  ]) {
    if (has(single)) return single;
  }
  if (hasBuudy) return "BUUDY10";
  return "";
}

export function buildWhopCheckoutUrlForLines(
  lines: readonly CheckoutLine[],
  codes: readonly string[],
  attribution: AttributionPayload = {},
): string | null {
  const productLines = lines.filter((line) => line.type !== "gift");
  if (!productLines.length) return null;

  const purchasable = productLines.filter(
    (line) => !isAddonCheckoutProductId(line.productId),
  );
  if (!purchasable.length) return null;

  const mergedByPlan = new Map<string, number>();
  for (const line of purchasable) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) return null;
    const planId = resolveWhopPlanId(line.productId);
    if (!planId) return null;
    const nextQty = (mergedByPlan.get(planId) ?? 0) + line.quantity;
    if (nextQty > 100) return null;
    mergedByPlan.set(planId, nextQty);
  }

  const whopItems = Array.from(mergedByPlan.entries()).map(([planId, quantity]) => ({
    planId,
    quantity,
  }));
  const primary = whopItems[0];
  if (!primary) return null;

  const promoToSend = resolveWhopPromoCode(
    codes,
    whopItems.map((item) => item.planId),
  );

  const checkout = new URL(`/checkout/${primary.planId}`, "https://buudy.com");
  checkout.searchParams.set("quantity", String(primary.quantity));
  checkout.searchParams.set(
    "items",
    whopItems.map((item) => `${item.planId}:${item.quantity}`).join(","),
  );
  checkout.searchParams.set("checkoutSource", "buudy-uk");
  if (promoToSend) {
    checkout.searchParams.set("promoCode", promoToSend);
  }

  const showerHeadLine = purchasable.find(
    (line) => resolveWhopPlanId(line.productId) === "plan_woiesAARodl7d",
  );
  if (showerHeadLine?.subtitle) {
    const sub = showerHeadLine.subtitle.toLowerCase();
    if (sub.includes("subscription")) {
      checkout.searchParams.set("offer", "subscribe");
      checkout.searchParams.set("frequency", sub.includes("90") ? "90d" : "45d");
    } else if (sub.includes("one-time")) {
      checkout.searchParams.set("offer", "one-time");
    }
  }

  const clean = Object.fromEntries(
    Object.entries(attribution)
      .filter((entry): entry is [string, string] => typeof entry[1] === "string")
      .map(([key, value]) => [key, value.slice(0, 500)]),
  );
  return appendAttributionToAbsoluteUrl(checkout.toString(), clean);
}

// The common Whop checkouts need no server-created session: Whop quotes and
// validates the final amount itself. Unrecognised carts retain server validation.
export function buildFastWhopCheckoutUrl(
  lines: CheckoutLine[],
  codes: string[],
  attribution: AttributionPayload,
): string | null {
  return buildWhopCheckoutUrlForLines(lines, codes, attribution);
}
