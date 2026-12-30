import { NextResponse } from "next/server";
import { handleReadPaymentState } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { paymentId: string };
    const result = await runWithRequest(request, () =>
      handleReadPaymentState(body),
    );
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/read-payment-state]", err);
    return NextResponse.json(null, { status: 500 });
  }
}
