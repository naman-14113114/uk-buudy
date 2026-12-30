import { NextResponse } from "next/server";
import { handleReadHandedQuote } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";
import type { QuoteRequest } from "@/lib/whop-checkout/order.handlers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuoteRequest & { quoteId: string };
    const result = await runWithRequest(request, () =>
      handleReadHandedQuote(body),
    );
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/read-handed-quote]", err);
    return NextResponse.json(null, { status: 500 });
  }
}
