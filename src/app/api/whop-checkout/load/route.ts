import { NextResponse } from "next/server";
import { handleLoadOrder } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";
import type { OrderRequest } from "@/lib/whop-checkout/order.handlers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderRequest;
    const result = await runWithRequest(request, () => handleLoadOrder(body));
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[whop-checkout/load]", err);
    return NextResponse.json(
      { error: "Unable to load checkout order." },
      { status: 500 },
    );
  }
}
