import { appendAttributionToAbsoluteUrl, type AttributionPayload } from "./attribution";
import { resolveCheckoutProductId } from "./maskLandingPages";

const fallbackCheckoutUrl = "https://buudy.com/cart";

export function getCheckoutUrl() {
  return process.env.NEXT_PUBLIC_CHECKOUT_URL || fallbackCheckoutUrl;
}

type CheckoutLine = { productId: string; quantity: number; type?: string };

// The common mask checkout needs no server-created session: Whop quotes and
// validates the final amount itself. Unrecognised carts retain server validation.
export function buildFastWhopCheckoutUrl(
  lines: CheckoutLine[],
  codes: string[],
  attribution: AttributionPayload,
): string | null {
  const products = lines.filter(line => line.type !== "gift");
  if (!products.length) return null;

  // Single serum purchase
  const isSerumOnly = products.length === 1 && products[0].productId === "buudy-light-activating-hyaluronic-serum";
  if (isSerumOnly) {
    const quantity = products[0].quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) return null;
    const planId = "plan_j074lrPIrDe34";
    const checkout = new URL(`/checkout/${planId}`, "https://buudy.com");
    checkout.searchParams.set("quantity", String(quantity));
    checkout.searchParams.set("items", `${planId}:${quantity}`);
    checkout.searchParams.set("checkoutSource", "buudy-uk");
    const clean = Object.fromEntries(Object.entries(attribution).filter((entry): entry is [string, string] => typeof entry[1] === "string").map(([key, value]) => [key, value.slice(0, 500)]));
    return appendAttributionToAbsoluteUrl(checkout.toString(), clean);
  }

  // Single filtered showerhead purchase
  const isShowerHeadOnly = products.length === 1 && products[0].productId === "buudy-shower-head";
  if (isShowerHeadOnly) {
    const quantity = products[0].quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) return null;
    const planId = "plan_woiesAARodl7d";
    const checkout = new URL(`/checkout/${planId}`, "https://buudy.com");
    checkout.searchParams.set("quantity", String(quantity));
    checkout.searchParams.set("items", `${planId}:${quantity}`);
    checkout.searchParams.set("checkoutSource", "buudy-uk");
    const promoCodes = codes.map(code => code.trim().toUpperCase()).filter(Boolean);
    if (promoCodes.includes("EX64FY32Z556")) {
      checkout.searchParams.set("promoCode", "EX64FY32Z556");
    } else if (promoCodes.includes("GIFT30")) {
      checkout.searchParams.set("promoCode", "GIFT30");
    }
    const clean = Object.fromEntries(Object.entries(attribution).filter((entry): entry is [string, string] => typeof entry[1] === "string").map(([key, value]) => [key, value.slice(0, 500)]));
    return appendAttributionToAbsoluteUrl(checkout.toString(), clean);
  }

  if (products.some(line => resolveCheckoutProductId(line.productId) !== "buudy-led-mask" || !Number.isInteger(line.quantity) || line.quantity < 1)) return null;
  const quantity = products.reduce((sum, line) => sum + line.quantity, 0);
  if (quantity > 100) return null;
  const promoCodes = codes.map(code => code.trim().toUpperCase()).filter(Boolean);
  if (promoCodes.some(code => !["AUTO", "GLOWKIT", "BUUDY", "BUUDY10", "BLACKFRIDAY10", "CYBERMONDAY10", "CHRISTMAS10", "HOLIDAY10", "BUUDYBF20", "BUUDY10BLACKFRIDAY10", "EX64FY32Z556", "VIP50"].includes(code))) return null;
  const checkout = new URL("/checkout/plan_IY6bXASo3Gh15", "https://buudy.com");
  checkout.searchParams.set("quantity", String(quantity));
  checkout.searchParams.set("items", `plan_IY6bXASo3Gh15:${quantity}`);
  checkout.searchParams.set("checkoutSource", "buudy-uk");
  const hasGiftCard30 = promoCodes.includes("EX64FY32Z556");
  const hasBuudy = promoCodes.includes("BUUDY10") || promoCodes.includes("BUUDY");
  const hasChristmas = promoCodes.includes("CHRISTMAS10");
  const hasHoliday = promoCodes.includes("HOLIDAY10");
  const hasCyberMonday = promoCodes.includes("CYBERMONDAY10");
  const hasBlackFriday = promoCodes.includes("BLACKFRIDAY10");

  let promoToSend = "";
  if (hasGiftCard30) {
    promoToSend = "EX64FY32Z556";
  } else if (hasBuudy && (hasHoliday || hasCyberMonday || hasChristmas || hasBlackFriday)) {
    promoToSend = "BUUDYBF20";
  } else if (hasHoliday) {
    promoToSend = "HOLIDAY10";
  } else if (hasCyberMonday) {
    promoToSend = "CYBERMONDAY10";
  } else if (hasChristmas) {
    promoToSend = "CHRISTMAS10";
  } else if (hasBlackFriday) {
    promoToSend = "BLACKFRIDAY10";
  } else if (hasBuudy) {
    promoToSend = "BUUDY10";
  } else if (promoCodes.includes("BUUDYBF20") || promoCodes.includes("BUUDY10BLACKFRIDAY10")) {
    promoToSend = "BUUDYBF20";
  }
  checkout.searchParams.set("promoCode", promoToSend);
  const clean = Object.fromEntries(Object.entries(attribution).filter((entry): entry is [string, string] => typeof entry[1] === "string").map(([key, value]) => [key, value.slice(0, 500)]));
  return appendAttributionToAbsoluteUrl(checkout.toString(), clean);
}
