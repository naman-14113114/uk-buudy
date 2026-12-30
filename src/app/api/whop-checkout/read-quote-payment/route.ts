import { NextResponse } from "next/server";
import { handleReadQuotePayment } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { quoteId: string };
    const result = await runWithRequest(request, () =>
      handleReadQuotePayment(body),
    );
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/read-quote-payment]", err);
    return NextResponse.json(null, { status: 500 });
  }
}
