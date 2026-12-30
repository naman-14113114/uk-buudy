import type {
  ChargedPayment,
  ChargeInputs,
  QuoteReading,
  Refusal,
} from "./charge-attempt";
import type { PaymentState } from "./payment-state";
import type { MethodsRead, Order, Quote } from "./order";
import type { OrderRefusal, OrderRequest, QuoteRequest } from "./order.handlers";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Checkout request failed (${res.status}) for ${url}`);
  }
  return (await res.json()) as T;
}

export async function loadOrder({
  data,
}: {
  data: OrderRequest;
}): Promise<Order | OrderRefusal | null> {
  return postJson<Order | OrderRefusal | null>("/api/whop-checkout/load", data);
}

export async function quoteOrder({
  data,
}: {
  data: QuoteRequest;
}): Promise<{ quote: Quote } | { refusal: Refusal }> {
  return postJson<{ quote: Quote } | { refusal: Refusal }>(
    "/api/whop-checkout/quote",
    data,
  );
}

export async function chargeQuote({
  data,
}: {
  data: {
    key: string;
    inputs: ChargeInputs;
    resend?: true;
    settings: string;
  };
}): Promise<{ payment: ChargedPayment } | { refusal: Refusal }> {
  return postJson<{ payment: ChargedPayment } | { refusal: Refusal }>(
    "/api/whop-checkout/charge",
    data,
  );
}

export async function readHandedQuote({
  data,
}: {
  data: QuoteRequest & { quoteId: string };
}): Promise<{ quote: Quote } | null> {
  return postJson<{ quote: Quote } | null>(
    "/api/whop-checkout/read-handed-quote",
    data,
  );
}

export async function readQuotePayment({
  data,
}: {
  data: { quoteId: string };
}): Promise<QuoteReading | null> {
  return postJson<QuoteReading | null>(
    "/api/whop-checkout/read-quote-payment",
    data,
  );
}

export async function readPaymentState({
  data,
}: {
  data: { paymentId: string };
}): Promise<PaymentState | null> {
  return postJson<PaymentState | null>(
    "/api/whop-checkout/read-payment-state",
    data,
  );
}

export async function readVariantMethods({
  data,
}: {
  data: { planId: string };
}): Promise<MethodsRead> {
  const res = await fetch(
    `/api/whop-checkout/variant-methods?planId=${encodeURIComponent(data.planId)}`,
    { cache: "no-store" },
  );
  if (!res.ok) {
    throw new Error(`Failed reading variant methods (${res.status})`);
  }
  return (await res.json()) as MethodsRead;
}
