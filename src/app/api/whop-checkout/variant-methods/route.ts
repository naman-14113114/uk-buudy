import { privateJson, rejectRequest } from "@/lib/whop-checkout/access.server";
import { handleReadVariantMethods } from "@/lib/whop-checkout/order.server-actions";
import { runWithRequest } from "@/lib/whop-checkout/request-context.server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const rejection = rejectRequest(request);
  if (rejection) return rejection;
  try {
    const url = new URL(request.url);
    const planId = url.searchParams.get("planId") ?? "";
    const result = await runWithRequest(request, () =>
      handleReadVariantMethods({ planId }),
    );
    return privateJson(result);
  } catch {
    return privateJson({ failed: true }, 500);
  }
}
