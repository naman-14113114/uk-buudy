import { loadWhop, type WhopConstructor } from "@whop/elements";
import type { AttemptStorage } from "./charge-attempt";
import { cookieStorage, FRAMED_COOKIE } from "./cookie-storage";
import type { OrderLocks } from "./order-marks";
import {
  ORDER_COMPLETE_PATH,
  ORDER_PARAM,
  RETURN_TOKEN_PARAM,
  returnOriginOf,
  whopEnvironment,
} from "./shared";

const ELEMENTS_SRC = process.env.NEXT_PUBLIC_WHOP_ELEMENTS_SRC;
export const ENVIRONMENT = whopEnvironment(process.env.NEXT_PUBLIC_WHOP_ENVIRONMENT);
export const RETURN_ORIGIN =
  process.env.NODE_ENV === "development"
    ? returnOriginOf(process.env.NEXT_PUBLIC_WHOP_RETURN_ORIGIN)
    : undefined;

export function loadElements(): Promise<WhopConstructor> {
  if (ELEMENTS_SRC && !document.querySelector("script[data-whop-elements]")) {
    const script = document.createElement("script");
    script.src = ELEMENTS_SRC;
    script.async = true;
    script.setAttribute("data-whop-elements", "");
    document.head.append(script);
  }
  return loadWhop();
}

export function returnUrl(order?: string, token?: string): string {
  if (typeof window === "undefined") return "";
  const url = new URL(
    `${RETURN_ORIGIN ?? window.location.origin}${ORDER_COMPLETE_PATH}`,
  );
  if (order) url.searchParams.set(ORDER_PARAM, order);
  if (token) url.searchParams.set(RETURN_TOKEN_PARAM, token);
  return url.toString();
}

export const tabStorage = (): AttemptStorage => window.sessionStorage;
export const storeStorage = (): AttemptStorage => window.localStorage;
export const storeCookies = (): AttemptStorage =>
  cookieStorage({
    read: () => document.cookie,
    write: (cookie) => {
      document.cookie = cookie;
    },
    attributes: window.top === window ? undefined : FRAMED_COOKIE,
  });

export function storeLocks(): OrderLocks | null {
  if (typeof navigator === "undefined" || !("locks" in navigator)) return null;
  return {
    exclusive: async (name, run) =>
      navigator.locks.request(name, { mode: "exclusive" }, run),
  };
}
