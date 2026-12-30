import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { CHECKOUT_ORIGIN } from "../checkout";
import { getRequestHeader, runWithRequest } from "./request-context.server";
import { PAYMENT_ID } from "./shared";

const production = process.env.NODE_ENV === "production";
const maxAge = 24 * 60 * 60;
const QUOTE_ID = /^pq_[A-Za-z0-9]{1,64}$/;

// Only give the browser that created the quote or payment access to the result.
// The cookie is host-only and never travels in a link or a tracking event.
function signature(id: string, expires: string) {
  const key = process.env.BUUDY_RECEIPT_SECRET || process.env.WHOP_API_KEY;
  if (!key) return null;
  const signingKey = createHmac("sha256", key).update("buudy.co.uk/checkout/access/v1").digest();
  return createHmac("sha256", signingKey).update(id + "." + expires).digest("base64url");
}

function cookieName(id: string) {
  return (production ? "__Host-" : "") + "buudy-" + id;
}

function entries(header: string) {
  return header.split(";").map((part) => part.trim().split("=", 2));
}

export function hasAccess(id: unknown, header = getRequestHeader("cookie") ?? "") {
  if (typeof id !== "string" || !(PAYMENT_ID.test(id) || QUOTE_ID.test(id))) return false;
  const value = entries(header).find(([name]) => name === cookieName(id))?.[1] ?? "";
  if (!/^\d{13}\.[\w-]{43}$/.test(value)) return false;
  const [expires, supplied] = value.split(".");
  if (Number(expires) <= Date.now()) return false;
  const expected = signature(id, expires);
  return Boolean(expected && timingSafeEqual(Buffer.from(expected), Buffer.from(supplied)));
}

export function grantAccess(response: NextResponse, id: string, request: Request) {
  if (!PAYMENT_ID.test(id) && !QUOTE_ID.test(id)) return;
  const expires = String(Date.now() + maxAge * 1000);
  const mac = signature(id, expires);
  if (!mac) return;
  const options = { httpOnly: true, sameSite: "lax" as const, secure: production, path: "/" };
  // Repricing can happen repeatedly on address changes. Bound the number of
  // cookies while allowing concurrent checkouts and recovery of earlier attempts.
  const prefix = cookieName(QUOTE_ID.test(id) ? "pq_" : "pay_");
  const previous = entries(request.headers.get("cookie") ?? "")
    .filter(([name]) => name?.startsWith(prefix) && name !== cookieName(id) && /^[A-Za-z0-9_-]+$/.test(name))
    .sort((a, b) => Number(b[1]?.split(".")[0]) - Number(a[1]?.split(".")[0]));
  for (const [name] of previous.slice(11)) {
    response.cookies.set(name, "", { ...options, maxAge: 0 });
  }
  response.cookies.set(cookieName(id), expires + "." + mac, { ...options, maxAge });
}

export function privateJson(value: unknown, status = 200) {
  return NextResponse.json(value, {
    status, headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
  });
}

export function rejectRequest(request: Request) {
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if ((site && site !== "same-origin" && site !== "none") ||
      (origin && origin !== CHECKOUT_ORIGIN && (production || origin !== new URL(request.url).origin))) {
    return privateJson(null, 403);
  }
  if (request.method === "POST" && request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return privateJson(null, 415);
  }
  if (Number(request.headers.get("content-length")) > 65536) return privateJson(null, 413);
  return null;
}

export async function checkoutBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 65536) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(text + decoder.decode()); } catch { return null; }
}

export async function checkoutPost<T, R>(
  request: Request,
  handle: (body: T) => Promise<R>,
  grant?: (result: R) => string | undefined,
  requireProof?: "quote" | "payment" | "charge",
) {
  const rejection = rejectRequest(request);
  if (rejection) return rejection;
  try {
    const body = await checkoutBody(request);
    if (!body || typeof body !== "object" || Array.isArray(body)) return privateJson(null, 400);
    const data = body as { quoteId?: string; paymentId?: string; inputs?: { quoteId?: string } };
    if (requireProof) {
      const id = requireProof === "charge" ? data.inputs?.quoteId :
        requireProof === "payment" ? data.paymentId : data.quoteId;
      if (!hasAccess(id, request.headers.get("cookie") ?? "")) {
        if (requireProof !== "charge") return privateJson(null);
        return privateJson({ refusal: { code: "checkout_cookie_required", status: 400,
          message: "Refresh your checkout with cookies enabled to get a new quote." } });
      }
    }
    const result = await runWithRequest(request, () => handle(body as T));
    const response = privateJson(result);
    const id = grant?.(result);
    if (id) grantAccess(response, id, request);
    return response;
  } catch {
    console.error("[whop-checkout] Request failed.");
    return privateJson(null, 500);
  }
}
