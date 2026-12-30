import { AsyncLocalStorage } from "node:async_hooks";

type RequestContext = {
  headers: Headers;
  url: string;
};

const storage = new AsyncLocalStorage<RequestContext>();

export function runWithRequest<T>(request: Request, fn: () => Promise<T> | T): Promise<T> | T {
  return storage.run({ headers: request.headers, url: request.url }, fn);
}

export function runWithContext<T>(
  ctx: { headers: Headers; url: string },
  fn: () => Promise<T> | T,
): Promise<T> | T {
  return storage.run(ctx, fn);
}

export function getRequestHeader(name: string): string | undefined {
  return storage.getStore()?.headers.get(name) ?? undefined;
}

export function getRequestUrl(_options?: {
  xForwardedHost?: boolean;
  xForwardedProto?: boolean;
}): URL {
  const raw = storage.getStore()?.url;
  if (raw) return new URL(raw);
  return new URL("https://www.buudy.co.uk");
}
