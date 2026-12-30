import { handleLoadOrderComplete } from "@/lib/whop-checkout/order-complete.server";
import { checkoutPost } from "@/lib/whop-checkout/access.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return checkoutPost(request, handleLoadOrderComplete);
}
