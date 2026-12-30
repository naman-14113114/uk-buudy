import { NextResponse } from "next/server";
import { handleLoadOrderComplete } from "@/lib/whop-checkout/order-complete.server";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await runWithRequest(request, () =>
      handleLoadOrderComplete(body),
    );
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/order-complete]", err);
    return NextResponse.json(null, { status: 500 });
  }
}
