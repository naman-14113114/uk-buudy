"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Tag } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { formatMoney } from "@/lib/money";
import { getDisplayLines, isSubscriptionCartLine } from "@/lib/cart";
import {
  FILTER_SUBSCRIBE_90_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
} from "@/lib/checkout";
import { Button } from "@/components/ui/Button";
import { useCart } from "./CartProvider";
import { PromoCodeBox } from "./PromoCodeBox";

type CartSummaryProps = {
  action?: "cart" | "summary";
  children?: ReactNode;
};

export function CartSummary({ action = "summary", children }: CartSummaryProps) {
  const { lines, totals, closeCart, manualPromoCode, manualPromoCodes } = useCart();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isPriceUpdated, setIsPriceUpdated] = useState(false);
  const prevTotalRef = useRef(totals.totalCents);

  useEffect(() => {
    if (prevTotalRef.current !== totals.totalCents) {
      prevTotalRef.current = totals.totalCents;
      setIsPriceUpdated(true);
      const timer = setTimeout(() => setIsPriceUpdated(false), 350);
      return () => clearTimeout(timer);
    }
  }, [totals.totalCents]);

  const activeCodes =
    manualPromoCodes && manualPromoCodes.length > 0
      ? manualPromoCodes
      : manualPromoCode
      ? [manualPromoCode]
      : [];
  const activePromoCode =
    activeCodes.length > 1
      ? activeCodes.join(" + ")
      : activeCodes[0] || "";

  const productSavingsCents = totals.savingsCents;

  const giftLines = getDisplayLines(lines).filter(
    (line) =>
      line.type === "gift" &&
      line.quantity > 0 &&
      (line.compareAtCents ?? 0) > 0,
  );
  const giftOfferDiscountCents = giftLines.reduce(
    (total, line) => total + (line.compareAtCents ?? 0) * line.quantity,
    0,
  );
  const totalSavingsCents =
    productSavingsCents + giftOfferDiscountCents + totals.promoDiscountCents;
  const subscriptionLines = getDisplayLines(lines).filter(
    (line) => line.type === "product" && line.quantity > 0 && isSubscriptionCartLine(line),
  );
  const hasSubscription = subscriptionLines.length > 0;
  const isShowerheadLine = (line: (typeof subscriptionLines)[number]) =>
    line.productId === "buudy-shower-head" ||
    line.productId === "buudy-filtered-showerhead" ||
    line.slug === "buudy-shower-head";
  const isMonthlyBathLine = (line: (typeof subscriptionLines)[number]) =>
    line.productId === "buudy-sensitive-scalp-shampoo" ||
    line.slug === "buudy-sensitive-scalp-shampoo" ||
    line.productId === "buudy-sensitive-skin-face-body-cleanser" ||
    line.slug === "buudy-sensitive-skin-face-body-cleanser";
  const isMonthlyBathOnlySub =
    hasSubscription && subscriptionLines.every((line) => isMonthlyBathLine(line) || isShowerheadLine(line));
  const isFilterOnlySub =
    hasSubscription && subscriptionLines.every((line) => !isMonthlyBathLine(line) && !isShowerheadLine(line));
  const recurringSummary = subscriptionLines
    .map((line) => {
      if (isShowerheadLine(line)) {
        return "£133 every 30 days";
      }
      if (isMonthlyBathLine(line)) {
        return `${formatMoney(line.unitPriceCents)} every 30 days`;
      }
      const days =
        line.planId === SHOWERHEAD_SUBSCRIBE_90_PLAN_ID ||
        line.planId === FILTER_SUBSCRIBE_90_PLAN_ID ||
        (line.subtitle || "").includes("90")
          ? 90
          : 45;
      return `£35 every ${days} days`;
    })
    .join(" + ");
  const firstRecurringDays = subscriptionLines[0]
    ? isMonthlyBathLine(subscriptionLines[0]) || isShowerheadLine(subscriptionLines[0])
      ? "30"
      : subscriptionLines[0].planId === SHOWERHEAD_SUBSCRIBE_90_PLAN_ID ||
          subscriptionLines[0].planId === FILTER_SUBSCRIBE_90_PLAN_ID ||
          (subscriptionLines[0].subtitle || "").includes("90")
        ? "90"
        : "45"
    : "30";

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
      {totalSavingsCents > 0 ? (
        <>
          <button
            aria-controls="cart-price-breakdown"
            aria-expanded={detailsOpen}
            className="flex w-full items-center justify-between gap-4 py-2 text-sm transition"
            onClick={() => setDetailsOpen((current) => !current)}
            type="button"
          >
            <span className="flex items-center gap-2 font-medium text-[var(--plum)]">
              Total discount
              <ChevronDown
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  detailsOpen ? "rotate-180" : ""
                }`}
                size={14}
              />
            </span>
            <span className="font-bold text-[var(--plum)]">
              -{formatMoney(totalSavingsCents)}
            </span>
          </button>

          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
              detailsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
            id="cart-price-breakdown"
          >
            <div className="overflow-hidden">
              <div className="space-y-3 pb-3 pt-2 text-sm">
                {productSavingsCents > 0 ? (
                  <div className="flex justify-between gap-4">
                    <span className="flex items-center gap-1.5 uppercase text-[var(--muted)]">
                      <Tag aria-hidden="true" size={14} className="shrink-0" />
                      New Year Sale Offer
                    </span>
                    <span className="font-semibold text-[var(--muted)] shrink-0">
                      -{formatMoney(productSavingsCents)}
                    </span>
                  </div>
                ) : null}
                {giftLines.map((line) => (
                  <div className="flex justify-between gap-4" key={line.id}>
                    <span className="flex items-center gap-1.5 uppercase text-[var(--muted)]">
                      <Tag aria-hidden="true" size={14} />
                      Free {line.title}
                    </span>
                    <span className="font-semibold text-[var(--muted)]">
                      -{formatMoney((line.compareAtCents ?? 0) * line.quantity)}
                    </span>
                  </div>
                ))}
                {totals.promoDiscountCents > 0 ? (
                  <div className="flex justify-between gap-4">
                    <span className="flex items-center gap-1.5 uppercase text-[var(--muted)]">
                      <Tag aria-hidden="true" size={14} />
                      {activePromoCode || "Promo Discount"}
                    </span>
                    <span className="font-semibold text-[var(--muted)]">
                      -{formatMoney(totals.promoDiscountCents)}
                    </span>
                  </div>
                ) : null}
                <div className="flex justify-between gap-4">
                  <span className="flex items-center gap-1.5 uppercase text-[var(--muted)]">
                    <Tag aria-hidden="true" size={14} className="shrink-0" />
                    Free tracked Shipping
                  </span>
                  <span className="font-semibold text-[var(--muted)] shrink-0">
                    Free
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {action === "summary" ? (
        <div className={totalSavingsCents > 0 ? "mt-4" : ""}>
          <PromoCodeBox key={totals.itemCount > 0 ? "active" : "empty"} />
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
        <span className="buudy-display block text-xl uppercase text-[var(--plum)]">
          {hasSubscription ? "Due Today" : "Sub Total"}
        </span>
        <span
          className={`buudy-display block text-right text-4xl transition-all duration-300 ease-out ${
            isPriceUpdated ? "opacity-60 text-[var(--gold)]" : "opacity-100 text-[var(--plum)]"
          }`}
        >
          {formatMoney(totals.totalCents)}
        </span>
      </div>

      {hasSubscription ? (
        <div className="mt-3 rounded-xl border border-[rgba(184,149,86,0.45)] bg-[var(--cream)] px-3.5 py-2.5 text-xs text-[var(--plum)]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold">
              {isMonthlyBathOnlySub ? "Recurring monthly refill" : "Recurring refills after"}
            </span>
            <span className="font-bold">{recurringSummary}</span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-[var(--muted)]">
            {isMonthlyBathOnlySub
              ? "Starts 30 days after your first order · Pause or cancel anytime."
              : `Starts after your first ${firstRecurringDays} days · Pause or cancel anytime.`}
          </p>
        </div>
      ) : null}

      {children ? <div className="mt-4">{children}</div> : null}

      {hasSubscription && action === "summary" ? (
        <p className="mt-3 text-[11px] leading-relaxed text-[var(--muted)]">
          One or more items in your bag is an auto-renewing {isMonthlyBathOnlySub ? "monthly subscription" : isFilterOnlySub ? "filter subscription" : "subscription"}. By continuing to checkout, you agree to be charged {recurringSummary} after your initial period until you pause or cancel via{" "}
          <a href="mailto:support@buudy.co.uk" className="underline hover:text-[var(--plum)]">
            support@buudy.co.uk
          </a>.
        </p>
      ) : null}

      {action === "cart" ? (
        <Button asChild className="mt-5 w-full" onClick={closeCart}>
          <Link href="/cart">
            Go to cart
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </Button>
      ) : null}
    </div>
  );
}
