"use client";

import { useCallback, useEffect, useState } from "react";
import { resolveWhopPlanIdForLine } from "@/lib/checkout";
import type { CartLine as UkCartLine, CartState } from "@/lib/cart";

export type BridgeCartLine = {
  planId: string;
  title: string;
  quantity: number;
  image?: string;
};

const STORAGE_KEY = "buudy-cart-v2";

function readLines(): BridgeCartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<CartState>;
    const lines = Array.isArray(parsed.lines) ? parsed.lines : [];
    const out: BridgeCartLine[] = [];
    for (const line of lines) {
      if (line.type === "gift") continue;
      const planId = resolveWhopPlanIdForLine(line);
      if (!planId) continue;
      out.push({
        planId,
        title: line.title,
        quantity: line.quantity,
        image: line.image,
      });
    }
    return out;
  } catch {
    return [];
  }
}

function mutateCart(fn: (lines: UkCartLine[]) => UkCartLine[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as CartState;
    const current = Array.isArray(parsed.lines) ? parsed.lines : [];
    const next = { ...parsed, lines: fn(current) };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("storage"));
  } catch {
    // non-fatal
  }
}

function removeLine(planId: string) {
  mutateCart((lines) =>
    lines.filter((line) => resolveWhopPlanIdForLine(line) !== planId),
  );
}

function setQuantity(planId: string, quantity: number) {
  mutateCart((lines) =>
    lines.map((line) =>
      resolveWhopPlanIdForLine(line) === planId ? { ...line, quantity } : line,
    ),
  );
}

function clear() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem("buudy-cart-v1");
    window.dispatchEvent(new Event("buudy:cart-cleared"));
    window.localStorage.removeItem("buudy-cart-checkout-snapshot-v1");
    window.dispatchEvent(new Event("storage"));
  } catch {
    // non-fatal
  }
}

type BridgeState = {
  lines: BridgeCartLine[];
  removeLine: (planId: string) => void;
  setQuantity: (planId: string, quantity: number) => void;
  clear: () => void;
};

type CartSelector<T> = (state: BridgeState) => T;

export function useCartStore<T>(selector: CartSelector<T>): T {
  const [lines, setLines] = useState<BridgeCartLine[]>(() => []);

  const sync = useCallback(() => {
    setLines(readLines());
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(sync);
    window.addEventListener("storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  return selector({ lines, removeLine, setQuantity, clear });
}

useCartStore.getState = (): BridgeState => ({
  lines: readLines(),
  removeLine,
  setQuantity,
  clear,
});

useCartStore.persist = {
  hasHydrated: () => typeof window !== "undefined",
  onFinishHydration: (run: () => void) => {
    if (typeof window !== "undefined") {
      queueMicrotask(run);
    }
    return () => {};
  },
};

export function onCartUnreadable(_cb: () => void): () => void {
  return () => {};
}
