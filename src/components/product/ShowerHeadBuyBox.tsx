"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  IconAward,
  IconDiscount2,
  IconHelpCircle,
  IconTruck,
} from "@tabler/icons-react";
import Link from "next/link";
import { ShowerHeadAddToCart } from "@/components/product/ShowerHeadAddToCart";
import { StickyAddToCart } from "@/components/product/StickyAddToCart";
import { showerHeadCartProduct } from "@/data/buudyShowerHead";
import type { Product } from "@/data/products";
import {
  SHOWERHEAD_ONETIME_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
} from "@/lib/checkout";
import { formatMoney } from "@/lib/money";

export type ShowerHeadOfferMode = "subscribe" | "one-time";
export type ShowerHeadFrequency = "45" | "90";

interface ShowerHeadOfferContextValue {
  offerMode: ShowerHeadOfferMode;
  setOfferMode: (mode: ShowerHeadOfferMode) => void;
  frequency: ShowerHeadFrequency;
  setFrequency: (freq: ShowerHeadFrequency) => void;
  selectedProduct: Product;
}

const ShowerHeadOfferContext =
  createContext<ShowerHeadOfferContextValue | null>(null);

const SUBSCRIBE_PRICE_CENTS = 14900;
const ONETIME_PRICE_CENTS = 19900;
const COMPARE_AT_CENTS = 29900;
const REFILL_PRICE_CENTS = 3500;
const REFILL_COMPARE_CENTS = 4500;

const LOYALTY_REWARDS = [
  { step: "Filter #2", benefit: "Extra 10% Off", icon: IconDiscount2 },
  { step: "Filter #3", benefit: "Free Shipping", icon: IconTruck },
  { step: "Filter #4", benefit: "Extra 20% Off", icon: IconAward },
] as const;

export function ShowerHeadOfferProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [offerMode, setOfferMode] = useState<ShowerHeadOfferMode>("subscribe");
  const [frequency, setFrequency] = useState<ShowerHeadFrequency>("45");

  const selectedProduct = useMemo<Product>(() => {
    const isSubscribe = offerMode === "subscribe";
    const freqLabel =
      frequency === "45" ? "45 days (2+ people)" : "90 days (1 person)";
    const planId = isSubscribe
      ? frequency === "45"
        ? SHOWERHEAD_SUBSCRIBE_45_PLAN_ID
        : SHOWERHEAD_SUBSCRIBE_90_PLAN_ID
      : SHOWERHEAD_ONETIME_PLAN_ID;
    return {
      ...showerHeadCartProduct,
      planId,
      isSubscription: isSubscribe,
      priceCents: isSubscribe ? SUBSCRIBE_PRICE_CENTS : ONETIME_PRICE_CENTS,
      compareAtCents: COMPARE_AT_CENTS,
      shortDescription: isSubscribe
        ? `Filter Subscription · ${freqLabel} — Includes 2 FREE Extra Filters (${formatMoney(REFILL_PRICE_CENTS, showerHeadCartProduct.currency)}/refill after)`
        : "One-Time Bundle · Showerhead + 2 Extra Filters (3 Cartridges — 9 Months Supply)",
    };
  }, [offerMode, frequency]);

  const value = useMemo<ShowerHeadOfferContextValue>(
    () => ({
      offerMode,
      setOfferMode,
      frequency,
      setFrequency,
      selectedProduct,
    }),
    [offerMode, frequency, selectedProduct],
  );

  return (
    <ShowerHeadOfferContext.Provider value={value}>
      {children}
    </ShowerHeadOfferContext.Provider>
  );
}

function useShowerHeadOffer(): ShowerHeadOfferContextValue {
  const ctx = useContext(ShowerHeadOfferContext);
  if (!ctx) {
    throw new Error(
      "useShowerHeadOffer must be used inside ShowerHeadOfferProvider",
    );
  }
  return ctx;
}

export function ShowerHeadBuyBox() {
  const { offerMode, setOfferMode, frequency, setFrequency, selectedProduct } =
    useShowerHeadOffer();
  const [showWhySubscribe, setShowWhySubscribe] = useState(false);

  const currency = showerHeadCartProduct.currency;
  const subscribePrice = formatMoney(SUBSCRIBE_PRICE_CENTS, currency);
  const oneTimePrice = formatMoney(ONETIME_PRICE_CENTS, currency);
  const compareAt = formatMoney(COMPARE_AT_CENTS, currency);
  const refillPrice = formatMoney(REFILL_PRICE_CENTS, currency);
  const refillCompare = formatMoney(REFILL_COMPARE_CENTS, currency);
  const switchSave = formatMoney(
    ONETIME_PRICE_CENTS - SUBSCRIBE_PRICE_CENTS,
    currency,
  );
  const activeCtaPrice =
    offerMode === "subscribe" ? subscribePrice : oneTimePrice;

  return (
    <div className="w-full">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <p className="font-playfair text-base sm:text-lg font-bold text-[var(--plum)]">
          Choose Your Offer
        </p>
        <button
          type="button"
          onClick={() => setShowWhySubscribe((prev) => !prev)}
          aria-expanded={showWhySubscribe}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--plum)] underline decoration-[var(--gold)]/70 underline-offset-4 hover:text-[var(--gold)] transition-colors cursor-pointer"
        >
          <IconHelpCircle size={14} stroke={1.75} aria-hidden="true" />
          <span>Why subscribe?</span>
        </button>
      </div>

      {showWhySubscribe && (
        <div className="mt-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5 text-xs leading-relaxed text-[var(--muted)]">
          Lock in the {subscribePrice} Filtered Showerhead offer with{" "}
          <strong className="font-semibold text-[var(--plum)]">
            2 FREE Extra Filters ({formatMoney(9000, currency)} value — 3 cartridges total)
          </strong>{" "}
          plus{" "}
          <strong className="font-semibold text-[var(--plum)]">
            {refillPrice} replacement cartridges
          </strong>{" "}
          delivered on your schedule. Pause, skip, or cancel anytime.
        </div>
      )}

      {/* Segmented Offer Switcher */}
      <div
        role="tablist"
        aria-label="Purchase offer type"
        className="mt-2.5 grid grid-cols-2 rounded-xl border border-[var(--border)] bg-[rgba(247,241,232,.7)] p-1 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={offerMode === "subscribe"}
          onClick={() => setOfferMode("subscribe")}
          className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            offerMode === "subscribe"
              ? "bg-[var(--plum)] text-[var(--cream)] shadow-xs"
              : "text-[var(--plum)]/80 hover:text-[var(--plum)]"
          }`}
        >
          <span>Subscribe &amp; Save</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={offerMode === "one-time"}
          onClick={() => setOfferMode("one-time")}
          className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            offerMode === "one-time"
              ? "bg-[var(--plum)] text-[var(--cream)] shadow-xs"
              : "text-[var(--plum)]/80 hover:text-[var(--plum)]"
          }`}
        >
          <span>One Time Purchase</span>
        </button>
      </div>

      {/* Active Offer Card */}
      {offerMode === "subscribe" ? (
        <div className="relative mt-3 rounded-2xl border-2 border-[var(--plum)] bg-[var(--card)] p-4 sm:p-5 shadow-sm">
          <span className="absolute right-4 top-4 rounded-full border border-[rgba(184,149,86,0.5)] bg-[var(--plum)] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f3dca8]">
            50% OFF
          </span>

          {/* Radio Title */}
          <div className="flex items-center gap-2.5 pr-20">
            <span
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
            </span>
            <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
              Showerhead + Filter Subscription
            </span>
          </div>

          {/* Initial Price */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            <span className="buudy-display text-3xl sm:text-[2.15rem] leading-none text-[var(--plum)]">
              {subscribePrice}
            </span>
            <span className="buudy-display text-base sm:text-lg line-through text-[var(--muted)]">
              {compareAt}
            </span>
            <span className="rounded-full bg-[rgba(184,149,86,0.22)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--plum)]">
              SAVE {formatMoney(COMPARE_AT_CENTS - SUBSCRIBE_PRICE_CENTS, currency)}
            </span>
          </div>

          {/* Included 2 Free Filters Callout */}
          <div className="mt-2.5 rounded-xl border border-emerald-700/20 bg-emerald-50/75 px-3 py-2 text-xs leading-snug text-emerald-950">
            <strong className="font-bold">+ 2 FREE Extra Replacement Filters Included ({formatMoney(9000, currency)} value)</strong>
            <span className="block mt-0.5 text-emerald-900/90">
              Includes Showerhead (with 1 pre-installed filter) + 2 FREE extra cartridges (3 cartridges total — 9 months supply).
            </span>
          </div>

          {/* Filter Delivery Price */}
          <p className="mt-2 text-xs sm:text-sm text-[var(--plum)] font-medium">
            Filter refills after:{" "}
            <strong className="font-bold text-[var(--plum)]">
              {refillPrice}
            </strong>{" "}
            <span className="line-through text-[var(--muted)]">
              {refillCompare}
            </span>{" "}
            <span className="text-[11.5px] font-normal text-[var(--muted)]">
              (pause or cancel anytime)
            </span>
          </p>

          {/* Frequency Selector (45 days / 2+ people vs 90 days / 1 person) */}
          <div
            className="mt-3 grid grid-cols-2 gap-2.5"
            role="radiogroup"
            aria-label="Filter delivery schedule"
          >
            {(
              [
                { value: "45", days: "45 days", household: "2+ people" },
                { value: "90", days: "90 days", household: "1 person" },
              ] as const
            ).map(({ value, days, household }) => {
              const selected = frequency === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setFrequency(value)}
                  className={`flex flex-col items-center justify-center rounded-xl border px-3 py-2 text-center transition-all cursor-pointer ${
                    selected
                      ? "border-[var(--plum)] bg-[var(--plum)] text-[var(--cream)] shadow-xs"
                      : "border-[var(--border)] bg-white text-[var(--plum)] hover:border-[var(--plum)]/50"
                  }`}
                >
                  <span className="font-sans text-xs sm:text-sm font-bold leading-tight">
                    {days}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] leading-tight ${
                      selected ? "text-[var(--cream)]/85" : "text-[var(--muted)]"
                    }`}
                  >
                    {household}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-[11.5px] text-[var(--muted)]">
            Pause or cancel anytime · Free tracked UK delivery
          </p>

          {/* Loyalty Rewards Row */}
          <div className="mt-3.5 border-t border-dashed border-[var(--border)] pt-3.5 text-center">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--plum)]">
              FREE Loyalty Rewards
            </p>
            <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">
              The longer you subscribe, the more you earn!
            </p>

            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {LOYALTY_REWARDS.map(({ step, benefit, icon: Icon }) => (
                <div
                  key={step}
                  className="flex flex-col items-center rounded-xl border border-dashed border-[rgba(184,149,86,0.55)] bg-white/80 px-2 py-1.5 text-center"
                >
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--gold)]">
                    {step}
                  </span>
                  <Icon
                    size={17}
                    stroke={1.65}
                    className="my-1 text-[var(--plum)]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold leading-tight text-[var(--plum)]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          <div className="relative rounded-2xl border-2 border-[var(--plum)] bg-[var(--card)] p-4 sm:p-5 shadow-sm">
            <span className="absolute right-4 top-4 rounded-full border border-[rgba(184,149,86,0.5)] bg-[var(--plum)] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f3dca8]">
              33% OFF
            </span>

            <div className="flex items-center gap-2.5 pr-20">
              <span
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
              </span>
              <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
                One Time Bundle
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <span className="buudy-display text-3xl sm:text-[2.15rem] leading-none text-[var(--plum)]">
                {oneTimePrice}
              </span>
              <span className="buudy-display text-base sm:text-lg line-through text-[var(--muted)]">
                {compareAt}
              </span>
              <span className="rounded-full bg-[rgba(184,149,86,0.22)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--plum)]">
                SAVE {formatMoney(COMPARE_AT_CENTS - ONETIME_PRICE_CENTS, currency)}
              </span>
            </div>

            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
              Filtered showerhead with its 25-stage filter + 2 extra replacement
              filters (9 months supply). No subscription.
            </p>
          </div>

          {/* ColdLife-Style Switch & Save Upsell Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[rgba(184,149,86,0.45)] bg-white px-4 py-3">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[var(--plum)]">
                Same showerhead. Save {switchSave} today{" "}
                <span className="ml-1 font-semibold text-[var(--gold)]">
                  {subscribePrice}
                </span>{" "}
                <span className="line-through text-[var(--muted)] font-normal">
                  {oneTimePrice}
                </span>
              </p>
              <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">
                Unlock loyalty rewards &amp; locked {refillPrice} filter refills.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOfferMode("subscribe")}
              className="shrink-0 rounded-full bg-[var(--plum)] px-3.5 py-2 text-xs font-bold text-[var(--cream)] hover:opacity-90 transition cursor-pointer"
            >
              Switch &amp; Save {switchSave}
            </button>
          </div>
        </div>
      )}

      {/* Charged Today Summary Row */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs sm:text-sm text-[var(--muted)]">
        <span>
          Charged today:{" "}
          <strong className="font-bold text-[var(--plum)]">
            {activeCtaPrice}
          </strong>
        </span>
        <span>
          {offerMode === "subscribe" ? (
            <>
              Then{" "}
              <strong className="font-semibold text-[var(--plum)]">
                {refillPrice} every {frequency} days
              </strong>
            </>
          ) : (
            "Includes 3 cartridges (9 months)"
          )}
        </span>
      </div>

      {/* Countdown Bar + Add to Cart CTA */}
      <div className="mt-2">
        <ShowerHeadAddToCart
          product={selectedProduct}
          ctaPriceLabel={activeCtaPrice}
        />
      </div>

      <p className="mt-2 text-center text-[11.5px] text-[var(--muted)]">
        Universal UK ½&quot; BSP fit · Works with combi &amp; standard showers · 2-min tool-free install
      </p>

      {/* Replacement Cartridge Quick Link */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-xs">
        <span className="text-[var(--muted)]">
          Already own the Buudy Filtered Showerhead?
        </span>
        <Link
          href="/products/buudy-replacement-filter"
          className="shrink-0 font-bold text-[var(--plum)] underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--gold)]"
        >
          Shop Filters →
        </Link>
      </div>
    </div>
  );
}

export function ShowerHeadStickyAddToCart() {
  const { selectedProduct } = useShowerHeadOffer();
  return <StickyAddToCart product={selectedProduct} />;
}
