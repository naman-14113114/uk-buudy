import { hasAccess } from "./access.server";
import type { OrderItem } from "./order";
import { readPayment, type OrderPayment } from "./order.server";
import { amountOf, paymentBreakdown, type Amount } from "./order";
import {
  isPaymentCheck,
  isPaymentMissing,
  type PaymentCheck,
  type PaymentMissing,
} from "./order-complete-checks";
import type { PaymentState } from "./payment-state";
import { isRecord } from "./shared";

export type OrderCompleteLine = {
  planId: string;
  label: string;
  subtitle: string;
  quantity: number;
  subtotal: Amount | null;
};

export type OrderCompleteData = {
  paymentId: string;
  state: PaymentState;
  lines: OrderCompleteLine[];
  items: OrderItem[];
  total: Amount | null;
  maskedEmail: string | null;
  shipping: { name: string | null; place: string | null } | null;
  paidWith: string | null;
  paidAt: string | null;
  discount: Amount | null;
  tax: Amount | null;
};

function asText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function maskEmail(email: string | null | undefined): string | null {
  if (!email) return null;
  const at = email.indexOf("@");
  if (at < 1) return null;
  return `${email[0]}***${email.slice(at)}`;
}

function linesFrom(payment: OrderPayment): OrderCompleteLine[] {
  return payment.line_items.map((item) => {
    const rawLabel = asText(item.label);
    const product = asText(item.product_title);
    const plan = asText(item.plan_title);
    const planId = asText(item.plan_id);
    return {
      planId,
      label: rawLabel || product || plan || "Buudy Item",
      subtitle: product && plan && product !== plan ? plan : "",
      quantity: typeof item.quantity === "number" ? item.quantity : 1,
      subtotal: amountOf(item.subtotal),
    };
  });
}

function itemsFrom(payment: OrderPayment): OrderItem[] {
  const items: Array<OrderItem | null> = payment.line_items.map((item) => {
    const planId = asText(item.plan_id);
    const quantity = typeof item.quantity === "number" ? item.quantity : 1;
    return planId ? { planId, quantity } : null;
  });
  return items.filter((item): item is OrderItem => item !== null);
}

function shippingFrom(payment: OrderPayment): OrderCompleteData["shipping"] {
  const address = payment.shipping_address;
  if (!address) return null;
  const firstName = address.name?.trim().split(/\s+/)[0];
  return { name: firstName || null, place: address.country || null };
}

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  card: "Card",
  apple_pay: "Apple Pay",
  google_pay: "Google Pay",
  paypal: "PayPal",
  us_bank_account: "Bank account",
  sepa_debit: "Bank account",
  klarna: "Klarna",
  afterpay_clearpay: "Afterpay",
  affirm: "Affirm",
  cashapp: "Cash App Pay",
  link: "Link",
  balance: "Whop balance",
};

function paidWithFrom(payment: OrderPayment): string | null {
  const name = payment.payment_instrument?.display_name;
  if (name) return name;
  const type = payment.payment_method_type;
  if (!type) return null;
  return (
    PAYMENT_METHOD_LABELS[type] ??
    type.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase())
  );
}

export async function handleLoadOrderComplete(
  input: unknown,
): Promise<OrderCompleteData | PaymentMissing | PaymentCheck | null> {
  const request = isRecord(input) ? input : {};
  const { paymentId, seen } = request;
  if (typeof paymentId !== "string" || !hasAccess(paymentId)) return null;
  const read = await readPayment(
    paymentId,
    typeof seen === "string" ? seen : undefined,
  );
  if (!read || isPaymentCheck(read) || isPaymentMissing(read)) return read;
  const { payment, state } = read;
  return {
    paymentId: payment.id,
    state,
    lines: linesFrom(payment),
    items: itemsFrom(payment),
    total: amountOf(payment.presentment_total ?? payment.total),
    maskedEmail: maskEmail(payment.customer_email),
    shipping: shippingFrom(payment),
    paidWith: paidWithFrom(payment),
    paidAt: payment.paid_at,
    ...paymentBreakdown(payment),
  };
}
