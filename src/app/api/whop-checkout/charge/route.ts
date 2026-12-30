import { NextResponse } from "next/server";
import { handleChargeQuote } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";
import type { ChargeInputs } from "@/lib/whop-checkout/charge-attempt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      key: string;
      inputs: ChargeInputs;
      resend?: true;
      settings: string;
    };
    const result = await runWithRequest(request, () => handleChargeQuote(body));
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/charge]", err);
    return NextResponse.json(
      { error: "Unable to submit payment." },
      { status: 500 },
    );
  }
}
