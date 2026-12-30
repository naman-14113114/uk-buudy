import { NextResponse } from "next/server";
import { handleReadVariantMethods } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const planId = url.searchParams.get("planId") ?? "";
    const result = await runWithRequest(request, () =>
      handleReadVariantMethods({ planId }),
    );
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/variant-methods]", err);
    return NextResponse.json({ failed: true }, { status: 500 });
  }
}
