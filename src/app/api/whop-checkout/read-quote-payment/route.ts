import { handleReadQuotePayment } from "@/lib/whop-checkout/order.server-actions";
import { checkoutPost } from "@/lib/whop-checkout/access.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return checkoutPost(request, handleReadQuotePayment,
    (result) => result && "payment" in result ? result.payment?.id : undefined, "quote");
}
