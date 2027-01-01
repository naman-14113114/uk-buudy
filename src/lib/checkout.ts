import { appendAttributionToAbsoluteUrl, type AttributionPayload } from "./attribution";
import { resolveCheckoutProductId } from "./maskLandingPages";

export const CHECKOUT_ORIGIN = "https://www.buudy.co.uk";

export type CheckoutLine = {
  productId: string;
  quantity: number;
  type?: string;
  subtitle?: string;
  planId?: string;
  unitPriceCents?: number;
};

export const SHOWERHEAD_ONETIME_PLAN_ID = "plan_woiesAARodl7d";
export const SHOWERHEAD_SUBSCRIBE_45_PLAN_ID = "plan_nEUTP2eVP3iWt";
export const SHOWERHEAD_SUBSCRIBE_90_PLAN_ID = "plan_0gJHJ80KLWzXL";

export const FILTER_ONETIME_1_PLAN_ID = "plan_yoBHvrPDhtwYe";
export const FILTER_ONETIME_3_PLAN_ID = "plan_pZObIwZVGQK4f";
export const FILTER_SUBSCRIBE_45_PLAN_ID = "plan_Kn5vGWxL9ErQM";
export const FILTER_SUBSCRIBE_90_PLAN_ID = "plan_CPy1iswohfHXl";

export const SHAMPOO_ONETIME_PLAN_ID = "plan_U7AXQ9czu3sYB";
export const SHAMPOO_SUBSCRIBE_30_PLAN_ID = "plan_3c2T0U86BVNqw";

export const CLEANSER_ONETIME_PLAN_ID = "plan_EwLcv6iEqWN0j";
export const CLEANSER_SUBSCRIBE_30_PLAN_ID = "plan_InrFKtfUqWFyh";

const SHOWERHEAD_PLAN_IDS = new Set([
  SHOWERHEAD_ONETIME_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
]);

const SHAMPOO_PLAN_IDS = new Set([
  SHAMPOO_ONETIME_PLAN_ID,
  SHAMPOO_SUBSCRIBE_30_PLAN_ID,
]);

const CLEANSER_PLAN_IDS = new Set([
  CLEANSER_ONETIME_PLAN_ID,
  CLEANSER_SUBSCRIBE_30_PLAN_ID,
]);

export const WHOP_PRODUCT_PLANS: Record<string, string> = {
  "buudy-led-mask": "plan_IY6bXASo3Gh15",
  "buudy-7-colour-led-mask": "plan_IY6bXASo3Gh15",
  "buudy-shower-head": SHOWERHEAD_ONETIME_PLAN_ID,
  "buudy-filtered-showerhead": SHOWERHEAD_ONETIME_PLAN_ID,
  "buudy-replacement-filter": FILTER_ONETIME_1_PLAN_ID,
  "replacement-filter": FILTER_ONETIME_1_PLAN_ID,
  "buudy-sensitive-scalp-shampoo": SHAMPOO_ONETIME_PLAN_ID,
  "buudy-sensitive-skin-face-body-cleanser": CLEANSER_ONETIME_PLAN_ID,
  "buudy-red-torch": "plan_QnRz8CSLzBOhH",
  "buudy-ipl-device": "plan_l0AqhpIR9dKJj",
  "buudy-light-activating-hyaluronic-serum": "plan_j074lrPIrDe34",
  "buudy-hyaluronic-serum": "plan_j074lrPIrDe34",
};

const KNOWN_WHOP_PLAN_IDS = new Set<string>([
  ...Object.values(WHOP_PRODUCT_PLANS),
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
  FILTER_ONETIME_3_PLAN_ID,
  FILTER_SUBSCRIBE_45_PLAN_ID,
  FILTER_SUBSCRIBE_90_PLAN_ID,
  SHAMPOO_SUBSCRIBE_30_PLAN_ID,
  CLEANSER_SUBSCRIBE_30_PLAN_ID,
]);

const SUBSCRIPTION_WHOP_PLAN_IDS = new Set<string>([
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
  FILTER_SUBSCRIBE_45_PLAN_ID,
  FILTER_SUBSCRIBE_90_PLAN_ID,
  SHAMPOO_SUBSCRIBE_30_PLAN_ID,
  CLEANSER_SUBSCRIBE_30_PLAN_ID,
]);

export function isWhopSubscriptionPlan(planId: string | null | undefined): boolean {
  return Boolean(planId && SUBSCRIPTION_WHOP_PLAN_IDS.has(planId));
}

export function singleUnitOnly(planId: string | null | undefined): boolean {
  return isWhopSubscriptionPlan(planId) || planId === WHOP_PRODUCT_PLANS["buudy-ipl-device"] ||
    planId === WHOP_PRODUCT_PLANS["buudy-red-torch"];
}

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
  return Object.hasOwn(WHOP_PRODUCT_PLANS, canonical) ? WHOP_PRODUCT_PLANS[canonical] : null;
}

export function isStorePlan(planId: string): boolean {
  return KNOWN_WHOP_PLAN_IDS.has(planId);
}

const FILTER_PLAN_IDS = new Set([
  FILTER_ONETIME_1_PLAN_ID, FILTER_ONETIME_3_PLAN_ID, FILTER_SUBSCRIBE_45_PLAN_ID, FILTER_SUBSCRIBE_90_PLAN_ID,
]);

export function resolveWhopPlanIdForLine(line: CheckoutLine): string | null {
  const canonical = resolveCheckoutProductId(line.productId);
  const basePlan = resolveWhopPlanId(canonical);
  if (!basePlan) return null;
  if (line.planId) {
    if (basePlan === SHOWERHEAD_ONETIME_PLAN_ID && SHOWERHEAD_PLAN_IDS.has(line.planId)) return line.planId;
    if (basePlan === FILTER_ONETIME_1_PLAN_ID && FILTER_PLAN_IDS.has(line.planId)) return line.planId;
    if (basePlan === SHAMPOO_ONETIME_PLAN_ID && SHAMPOO_PLAN_IDS.has(line.planId)) return line.planId;
    if (basePlan === CLEANSER_ONETIME_PLAN_ID && CLEANSER_PLAN_IDS.has(line.planId)) return line.planId;
    return line.planId === basePlan ? basePlan : null;
  }

  const sub = (line.subtitle || "").toLowerCase();

  if (canonical === "buudy-shower-head" || canonical === "buudy-filtered-showerhead") {
    if (sub.includes("subscription")) {
      return sub.includes("90") ? SHOWERHEAD_SUBSCRIBE_90_PLAN_ID : SHOWERHEAD_SUBSCRIBE_45_PLAN_ID;
    }
    return SHOWERHEAD_ONETIME_PLAN_ID;
  }

  if (canonical === "buudy-replacement-filter" || canonical === "replacement-filter") {
    if (sub.includes("subscription")) {
      return sub.includes("90") ? FILTER_SUBSCRIBE_90_PLAN_ID : FILTER_SUBSCRIBE_45_PLAN_ID;
    }
    if (sub.includes("3-pack") || sub.includes("3 pack") || line.unitPriceCents === 9900) {
      return FILTER_ONETIME_3_PLAN_ID;
    }
    return FILTER_ONETIME_1_PLAN_ID;
  }

  if (canonical === "buudy-sensitive-scalp-shampoo") {
    if (sub.includes("subscription") || line.unitPriceCents === 4900) {
      return SHAMPOO_SUBSCRIBE_30_PLAN_ID;
    }
    return SHAMPOO_ONETIME_PLAN_ID;
  }

  if (canonical === "buudy-sensitive-skin-face-body-cleanser") {
    if (sub.includes("subscription") || line.unitPriceCents === 4900) {
      return CLEANSER_SUBSCRIBE_30_PLAN_ID;
    }
    return CLEANSER_ONETIME_PLAN_ID;
  }

  return resolveWhopPlanId(line.productId);
}

export function resolveWhopPromoCode(
  codes: readonly string[],
  planIds: readonly string[],
): string {
  const normalized = codes.map((code) => code.replace(/\s+/g, "").toUpperCase()).filter(Boolean);
  if (!normalized.length) return "";

  const has = (code: string) => normalized.includes(code);
  const hasShowerHead = planIds.some((id) => SHOWERHEAD_PLAN_IDS.has(id));
  const hasHighValueProduct = planIds.some((id) =>
    id === "plan_IY6bXASo3Gh15" ||
    SHOWERHEAD_PLAN_IDS.has(id) ||
    id === "plan_l0AqhpIR9dKJj" ||
    id === FILTER_ONETIME_3_PLAN_ID,
  );

  if (has("EX64FY32Z556") && hasHighValueProduct) return "EX64FY32Z556";
  if (has("SHOWER40") && hasShowerHead) return "SHOWER40";
  if (has("GIFT30") && hasShowerHead) return "GIFT30";

  const hasBuudy = has("BUUDY10") || has("BUUDY");
  const hasSeasonal =
    has("NEWYEAR10") ||
    has("HOLIDAY10") ||
    has("CYBERMONDAY10") ||
    has("CHRISTMAS10") ||
    has("BLACKFRIDAY10");

  if (has("NEWYEAR20")) return "NEWYEAR20";
  if (has("HOLIDAY20")) return "HOLIDAY20";
  if ((hasBuudy && hasSeasonal) || has("BUUDYBF20") || has("BUUDY10BLACKFRIDAY10")) {
    return "BUUDYBF20";
  }
  for (const single of [
    "NEWYEAR10",
    "HOLIDAY10",
    "CYBERMONDAY10",
    "CHRISTMAS10",
    "BLACKFRIDAY10",
    "BUUDY10",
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

  // Free gifts travel with the base product. Never silently drop a paid line.
  if (productLines.some((line) => isAddonCheckoutProductId(line.productId))) return null;
  const purchasable = productLines;

  const mergedByPlan = new Map<string, number>();
  for (const line of purchasable) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) return null;
    const planId = resolveWhopPlanIdForLine(line);
    if (!planId) return null;
    const nextQty = (mergedByPlan.get(planId) ?? 0) + line.quantity;
    if (nextQty > 100 || (singleUnitOnly(planId) && nextQty !== 1)) return null;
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

  const checkout = new URL(`/checkout/${primary.planId}`, CHECKOUT_ORIGIN);
  checkout.searchParams.set("quantity", String(primary.quantity));
  checkout.searchParams.set(
    "items",
    whopItems.map((item) => `${item.planId}:${item.quantity}`).join(","),
  );
  checkout.searchParams.set("checkoutSource", "buudy-uk");
  if (promoToSend) {
    checkout.searchParams.set("promoCode", promoToSend);
  }

  const showerHeadLine = purchasable.find((line) => {
    const pid = resolveWhopPlanIdForLine(line);
    return Boolean(pid && SHOWERHEAD_PLAN_IDS.has(pid));
  });
  if (showerHeadLine?.subtitle) {
    const sub = showerHeadLine.subtitle.toLowerCase();
    const resolvedId = resolveWhopPlanIdForLine(showerHeadLine);
    if (
      resolvedId === SHOWERHEAD_SUBSCRIBE_45_PLAN_ID ||
      resolvedId === SHOWERHEAD_SUBSCRIBE_90_PLAN_ID ||
      sub.includes("subscription")
    ) {
      checkout.searchParams.set("offer", "subscribe");
      checkout.searchParams.set(
        "frequency",
        resolvedId === SHOWERHEAD_SUBSCRIBE_90_PLAN_ID || sub.includes("90") ? "90d" : "45d",
      );
    } else if (sub.includes("one-time") || resolvedId === SHOWERHEAD_ONETIME_PLAN_ID) {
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
