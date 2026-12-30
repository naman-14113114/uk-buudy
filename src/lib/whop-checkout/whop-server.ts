import { WhopClient, WhopError } from "@whop/sdk";
import { API_VERSION_DATE } from "./api-version";
import {
  createStoreReads,
  createStoreSales,
  KeptMiss,
  type KeptVariantApi,
  keptVariantApi,
  type StoreSales,
} from "./order.handlers";
import {
  CATALOG_READ_MS,
  PAGE_READ_MS,
  within,
} from "./deadline";

export type ClientCalls = { timeoutInSeconds?: number; maxRetries?: number };

const clients = new Map<string, WhopClient>();

export function storefrontAccountId(): string {
  const id = (process.env.WHOP_ACCOUNT_ID || "biz_NOljDJuOUzJuNA").trim();
  if (!id) {
    throw new Error("WHOP_ACCOUNT_ID is not configured.");
  }
  return id;
}

export function whopClient(calls: ClientCalls = {}): WhopClient {
  const token = process.env.WHOP_API_KEY ?? "";
  if (!token) {
    throw new Error("WHOP_API_KEY is not configured on the server.");
  }
  const key = JSON.stringify(calls);
  const known = clients.get(key);
  if (known) return known;
  const client = new WhopClient({
    token,
    baseUrl: `${process.env.WHOP_API_ORIGIN ?? "https://api.whop.com"}/api/v1`,
    apiVersionDate: API_VERSION_DATE,
    ...calls,
  });
  clients.set(key, client);
  return client;
}

const storeReads = createStoreReads();
export const storeSales: StoreSales = createStoreSales();

export function missing(failure: unknown): boolean {
  return (
    failure instanceof KeptMiss ||
    (failure instanceof WhopError && failure.statusCode === 404)
  );
}

type ReadBudget = { calls: ClientCalls; deadlineMs: number };

export const PAGE_READ: ReadBudget = {
  calls: { timeoutInSeconds: 4, maxRetries: 1 },
  deadlineMs: Math.max(PAGE_READ_MS, 8_000),
};

export const PAYMENT_READ: ReadBudget = {
  calls: { timeoutInSeconds: 4, maxRetries: 1 },
  deadlineMs: 10_000,
};

export const CATALOG_READ: ReadBudget = {
  calls: { timeoutInSeconds: 4, maxRetries: 1 },
  deadlineMs: CATALOG_READ_MS,
};

export function pageRead<T>(
  read: (
    client: WhopClient,
    options: { abortSignal: AbortSignal },
  ) => Promise<T>,
  budget: ReadBudget = PAGE_READ,
): Promise<T> {
  return within(
    read(whopClient(budget.calls), {
      abortSignal: AbortSignal.timeout(budget.deadlineMs),
    }),
    budget.deadlineMs,
  );
}

export function storeVariantApi(
  budget: ReadBudget | { calls: ClientCalls } = PAGE_READ,
): KeptVariantApi {
  return keptVariantApi(
    {
      variants: {
        retrieve: ({ id }) =>
          "deadlineMs" in budget
            ? pageRead(
                (client, options) => client.variants.retrieve({ id }, options),
                budget,
              )
            : whopClient(budget.calls).variants.retrieve({ id }),
      },
    },
    storefrontAccountId(),
    storeReads,
    missing,
  );
}
