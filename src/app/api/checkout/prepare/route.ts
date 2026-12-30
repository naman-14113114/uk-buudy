import { checkoutBody, rejectRequest } from "@/lib/whop-checkout/access.server";
import { NextResponse, type NextRequest } from "next/server";
import { buildWhopCheckoutUrlForLines } from "@/lib/checkout";
import { z } from "zod";
import { normalizeCheckoutProductIds } from "@/lib/maskLandingPages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const prepareSchema = z.object({
  quantity: z.number().int().min(1).max(100).optional(),
  cart: z.object({
    lines: z.array(z.object({
      productId: z.string().min(1).max(100),
      quantity: z.number().int().min(1).max(100),
      type: z.enum(["product", "gift"]).optional(),
      planId: z.string().max(64).optional(),
      subtitle: z.string().max(300).optional(),
      unitPriceCents: z.number().int().min(0).optional(),
    })).min(1).max(100),
    manualPromoCode: z.string().max(60).optional(),
    manualPromoCodes: z.array(z.string().max(60)).max(20).optional(),
    promoCodes: z.array(z.string().max(60)).max(20).optional(),
  }).optional(),
  attribution: z.record(z.string(), z.union([z.string().max(2000), z.null()])).optional(),
}).refine((body) => body.cart || body.quantity, "The cart is empty.");

export async function POST(request: NextRequest) {
  const rejection = rejectRequest(request);
  if (rejection) return rejection;
  const clientCountry =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-country-code") ||
    request.headers.get("x-country");

  if (
    clientCountry &&
    (clientCountry.trim().toUpperCase() === "MA" ||
      clientCountry.trim().toUpperCase() === "MOROCCO")
  ) {
    return NextResponse.json(
      { error: "The checkout has not been connected, and no order has been placed." },
      { status: 400 },
    );
  }

  const parsed = prepareSchema.safeParse(await checkoutBody(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check your cart quantities and try again." }, { status: 400 });
  }
  const { cart, quantity, attribution } = parsed.data;
  const lines = cart
    ? normalizeCheckoutProductIds(cart.lines)
    : [{ productId: "buudy-led-mask", quantity: quantity ?? 1 }];
  const checkoutUrl = buildWhopCheckoutUrlForLines(
    lines,
    [...(cart?.manualPromoCodes ?? []), ...(cart?.promoCodes ?? []), cart?.manualPromoCode ?? ""],
    Object.fromEntries(Object.entries(attribution ?? {}).filter((entry): entry is [string, string] =>
      typeof entry[1] === "string",
    )),
  );
  if (!checkoutUrl) {
    return NextResponse.json(
      { error: "One of these products or quantities is unavailable. Review your bag or contact support." },
      { status: 400 },
    );
  }
  return NextResponse.json({ checkoutUrl }, { headers: { "Cache-Control": "no-store" } });
}
