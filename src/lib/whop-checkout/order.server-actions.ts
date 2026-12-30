import {
  missing,
  pageRead,
  storefrontAccountId,
  storeSales,
  storeVariantApi,
  whopClient,
} from "./whop-server";
import type {
  ChargedPayment,
  ChargeInputs,
  QuoteReading,
  Refusal,
} from "./charge-attempt";
import type { PaymentState } from "./payment-state";
import { STORE_UPDATED } from "./messages";
import { isStorePlan } from "../checkout";
import { isRecord } from "./shared";
import {
  CHARGE_CALLS,
  QUOTE_CALLS,
  READ_CALLS,
  SALE_CHECK_MS,
} from "./deadline";
import {
  type MethodsRead,
  NO_WALLETS,
  type Order,
  type Quote,
  quoteSendsIp,
} from "./order";
import {
  chargeFor,
  currentSettings,
  STORE_UPDATED_REFUSAL,
  itemsRefusedForSale,
  onePerOrderRefusal,
  createKeptDocuments,
  handedQuoteFor,
  keptDocuments,
  loadOrderFor,
  logFailure,
  refusalOf,
  type OrderRefusal,
  paymentStateFor,
  planConfigurations,
  planLines,
  type OrderRequest,
  type QuoteRequest,
  quoteBody,
  quoteRequestOf,
  quoteWithSaleCheck,
  readQuoteFor,
  unreadIfForbidden,
} from "./order.handlers";
import {
  buyerIp,
  chargeQuoteApi,
  handoverQuoteApi,
  paymentReadApi,
  quoteOf,
  returnCheck,
  sellerDocuments,
  storeOrigins,
} from "./order.server";

const sellerReads = createKeptDocuments();

export async function handleLoadOrder(
  data: OrderRequest,
): Promise<Order | OrderRefusal | null> {
  if (!currentSettings(data)) {
    return { refused: STORE_UPDATED, updated: true };
  }
  try {
    const store = storefrontAccountId();
    return await loadOrderFor(
      {
        store,
        linesFor: (items, lanes) => planLines(storeVariantApi(), items, lanes),
        documents: () =>
          keptDocuments(sellerReads, store, () =>
            pageRead((client, options) =>
              sellerDocuments(client, store, options),
            ),
          ),
        sales: storeSales,
      },
      data,
    );
  } catch (failure) {
    logFailure("Loading an order", failure);
    throw failure;
  }
}

export async function handleQuoteOrder(
  data: QuoteRequest,
): Promise<{ quote: Quote } | { refusal: Refusal }> {
  if (!currentSettings(data)) return { refusal: STORE_UPDATED_REFUSAL };
  const request = quoteRequestOf(data);
  if ("refusal" in request) return request;
  const { items } = request;
  const ip = quoteSendsIp(
    request.presentment,
    Boolean(request.shippingAddress),
  )
    ? buyerIp()
    : undefined;
  try {
    const store = storefrontAccountId();
    const body = quoteBody(store, items, request, ip);
    const variants = storeVariantApi({ calls: QUOTE_CALLS });
    const answer = await quoteWithSaleCheck(
      () => itemsRefusedForSale(variants, store, items, storeSales),
      () => whopClient(QUOTE_CALLS).paymentQuotes.create(body),
      SALE_CHECK_MS,
    );
    return "refusal" in answer
      ? answer
      : { quote: quoteOf(answer.quote, request.promoCode) };
  } catch (failure) {
    const refusal = refusalOf(failure);
    const limited = await onePerOrderRefusal(refusal, items, () =>
      storeVariantApi({ calls: QUOTE_CALLS }),
    );
    if (limited) return { refusal: limited };
    logFailure("Pricing an order", failure, { buyerIds: true });
    return { refusal };
  }
}

export async function handleChargeQuote(data: {
  key: string;
  inputs: ChargeInputs;
  resend?: true;
  settings: string;
}): Promise<{ payment: ChargedPayment } | { refusal: Refusal }> {
  return chargeFor(
    () => ({
      api: {
        payments: whopClient(CHARGE_CALLS).payments,
        paymentQuotes: chargeQuoteApi(whopClient(READ_CALLS)).paymentQuotes,
      },
      store: storefrontAccountId(),
      origins: storeOrigins(),
      ...returnCheck(),
      stale: !currentSettings(data),
    }),
    data,
    refusalOf,
  );
}

export async function handleReadHandedQuote(
  data: QuoteRequest & { quoteId: string },
): Promise<{ quote: Quote } | null> {
  if (!currentSettings(data)) return null;
  const handed = await handedQuoteFor(
    handoverQuoteApi(whopClient(READ_CALLS)),
    storefrontAccountId(),
    data,
    missing,
  );
  return handed
    ? {
        quote: {
          ...quoteOf(handed.quote, handed.promoCode),
          lifetimeMs: handed.lifetimeMs,
        },
      }
    : null;
}

export async function handleReadQuotePayment(data: {
  quoteId: string;
}): Promise<QuoteReading | null> {
  if (!isRecord(data) || typeof data.quoteId !== "string") return null;
  return readQuoteFor(
    paymentReadApi(whopClient(READ_CALLS), "quote"),
    storefrontAccountId(),
    data.quoteId,
    missing,
  );
}

export async function handleReadPaymentState(data: {
  paymentId: string;
}): Promise<PaymentState | null> {
  if (!isRecord(data) || typeof data.paymentId !== "string") return null;
  return paymentStateFor(
    paymentReadApi(whopClient(READ_CALLS), "state"),
    storefrontAccountId(),
    data.paymentId,
  ).catch((failure: unknown) => {
    logFailure("Reading a payment's status", unreadIfForbidden(failure), {
      buyerIds: true,
    });
    return null;
  });
}

export async function handleReadVariantMethods(data: {
  planId: string;
}): Promise<MethodsRead> {
  if (!isRecord(data) || typeof data.planId !== "string" || !isStorePlan(data.planId)) {
    return { configuration: NO_WALLETS };
  }
  const [read = { failed: true }] = await planConfigurations(
    storeVariantApi(),
    storefrontAccountId(),
    [data.planId],
  );
  return read;
}
