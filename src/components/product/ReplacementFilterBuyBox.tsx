"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  IconAward,
  IconCheck,
  IconDiscount2,
  IconHelpCircle,
  IconRefresh,
  IconTruck,
} from "@tabler/icons-react";
import { ShowerHeadAddToCart } from "@/components/product/ShowerHeadAddToCart";
import { StickyAddToCart } from "@/components/product/StickyAddToCart";
import {
  filterAsset,
  replacementFilterCartProduct,
} from "@/data/buudyReplacementFilter";
import type { Product } from "@/data/products";
import {
  FILTER_ONETIME_1_PLAN_ID,
  FILTER_ONETIME_3_PLAN_ID,
  FILTER_SUBSCRIBE_45_PLAN_ID,
  FILTER_SUBSCRIBE_90_PLAN_ID,
} from "@/lib/checkout";
import { formatMoney } from "@/lib/money";

export type FilterOfferMode = "subscribe" | "one-time";
export type FilterFrequency = "45" | "90";
export type FilterPackSize = "1" | "3";

interface FilterOfferContextValue {
  offerMode: FilterOfferMode;
  setOfferMode: (mode: FilterOfferMode) => void;
  frequency: FilterFrequency;
  setFrequency: (freq: FilterFrequency) => void;
  packSize: FilterPackSize;
  setPackSize: (pack: FilterPackSize) => void;
  selectedProduct: Product;
}

const FilterOfferContext = createContext<FilterOfferContextValue | null>(null);

const SUB_PRICE_CENTS = 3500;
const SINGLE_PRICE_CENTS = 4500;
const PACK3_PRICE_CENTS = 9900;
const PACK3_COMPARE_CENTS = 13500;

const LOYALTY_REWARDS = [
  { step: "Refill #2", benefit: "Extra 10% Off", icon: IconDiscount2 },
  { step: "Refill #3", benefit: "Free Shipping", icon: IconTruck },
  { step: "Refill #4", benefit: "Extra 20% Off", icon: IconAward },
] as const;

export function ReplacementFilterOfferProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [offerMode, setOfferMode] = useState<FilterOfferMode>("subscribe");
  const [frequency, setFrequency] = useState<FilterFrequency>("90");
  const [packSize, setPackSize] = useState<FilterPackSize>("1");

  const selectedProduct = useMemo<Product>(() => {
    const isSubscribe = offerMode === "subscribe";
    if (isSubscribe) {
      const freqLabel =
        frequency === "45" ? "45 days (2+ people)" : "90 days (1 person)";
      return {
        ...replacementFilterCartProduct,
        planId:
          frequency === "45"
            ? FILTER_SUBSCRIBE_45_PLAN_ID
            : FILTER_SUBSCRIBE_90_PLAN_ID,
        isSubscription: true,
        priceCents: SUB_PRICE_CENTS,
        compareAtCents: SINGLE_PRICE_CENTS,
        cartImage: filterAsset("04-filter-angle.webp"),
        stickyCartImage: filterAsset("04-filter-angle.webp"),
        shortDescription: `Filter Subscription · Delivered every ${freqLabel}`,
      };
    }

    if (packSize === "3") {
      return {
        ...replacementFilterCartProduct,
        planId: FILTER_ONETIME_3_PLAN_ID,
        isSubscription: false,
        priceCents: PACK3_PRICE_CENTS,
        compareAtCents: PACK3_COMPARE_CENTS,
        cartImage: filterAsset("05-filter-3pack-bundle.webp"),
        stickyCartImage: filterAsset("05-filter-3pack-bundle.webp"),
        shortDescription:
          "3-Pack Replacement Cartridges (9 Months Supply) — One-Time Bundle",
      };
    }

    return {
      ...replacementFilterCartProduct,
      planId: FILTER_ONETIME_1_PLAN_ID,
      isSubscription: false,
      priceCents: SINGLE_PRICE_CENTS,
      compareAtCents: SINGLE_PRICE_CENTS,
      cartImage: filterAsset("04-filter-angle.webp"),
      stickyCartImage: filterAsset("04-filter-angle.webp"),
      shortDescription:
        "Single 25-Stage Replacement Cartridge (3 Months / 10,000 Gal) — One-Time",
    };
  }, [offerMode, frequency, packSize]);

  const value = useMemo<FilterOfferContextValue>(
    () => ({
      offerMode,
      setOfferMode,
      frequency,
      setFrequency,
      packSize,
      setPackSize,
      selectedProduct,
    }),
    [offerMode, frequency, packSize, selectedProduct],
  );

  return (
    <FilterOfferContext.Provider value={value}>
      {children}
    </FilterOfferContext.Provider>
  );
}

function useFilterOffer(): FilterOfferContextValue {
  const ctx = useContext(FilterOfferContext);
  if (!ctx) {
    throw new Error(
      "useFilterOffer must be used inside ReplacementFilterOfferProvider",
    );
  }
  return ctx;
}

export function ReplacementFilterBuyBox() {
  const {
    offerMode,
    setOfferMode,
    frequency,
    setFrequency,
    packSize,
    setPackSize,
    selectedProduct,
  } = useFilterOffer();
  const [showWhyReplace, setShowWhyReplace] = useState(false);

  const currency = replacementFilterCartProduct.currency;
  const subPrice = formatMoney(SUB_PRICE_CENTS, currency);
  const singlePrice = formatMoney(SINGLE_PRICE_CENTS, currency);
  const pack3Price = formatMoney(PACK3_PRICE_CENTS, currency);
  const pack3Compare = formatMoney(PACK3_COMPARE_CENTS, currency);
  const activeCtaPrice = formatMoney(selectedProduct.priceCents, currency);

  return (
    <div className="w-full">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <p className="font-playfair text-base sm:text-lg font-bold text-[var(--plum)]">
          Choose Your Filter Option
        </p>
        <button
          type="button"
          onClick={() => setShowWhyReplace((prev) => !prev)}
          aria-expanded={showWhyReplace}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--plum)] underline decoration-[var(--gold)]/70 underline-offset-4 hover:text-[var(--gold)] transition-colors cursor-pointer"
        >
          <IconHelpCircle size={14} stroke={1.75} aria-hidden="true" />
          <span>Why replace on schedule?</span>
        </button>
      </div>

      {showWhyReplace && (
        <div className="mt-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5 text-xs leading-relaxed text-[var(--muted)]">
          Each 25-stage cartridge is rated for{" "}
          <strong className="font-semibold text-[var(--plum)]">
            10,000 gallons (~90 days for 1 person, ~45 days for 2+ people)
          </strong>
          . Once KDF-55, Vitamin C, and calcium sulfite reach saturation,
          chlorine and heavy-metal reduction drops off — swapping on schedule
          keeps water purity peak all year round.
        </div>
      )}

      {/* Segmented Offer Switcher */}
      <div
        role="tablist"
        aria-label="Replacement filter purchase type"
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
          <span>Subscribe &amp; Save 22%</span>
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
          <span>One-Time Purchase</span>
        </button>
      </div>

      {/* Active Offer Card */}
      {offerMode === "subscribe" ? (
        <div className="relative mt-3 rounded-2xl border-2 border-[var(--plum)] bg-[var(--card)] p-4 sm:p-5 shadow-sm">
          <span className="absolute right-4 top-4 rounded-full border border-[rgba(184,149,86,0.5)] bg-[var(--plum)] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f3dca8]">
            SAVE £10
          </span>

          <div className="flex items-center gap-2.5 pr-20">
            <span
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
            </span>
            <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
              Auto-Delivered Replacement Filter
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
            <span className="buudy-display text-3xl sm:text-[2.15rem] leading-none text-[var(--plum)]">
              {subPrice}
            </span>
            <span className="buudy-display text-base sm:text-lg line-through text-[var(--muted)]">
              {singlePrice}
            </span>
            <span className="rounded-full bg-[rgba(184,149,86,0.22)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--plum)]">
              22% OFF · FREE UK SHIPPING
            </span>
          </div>

          <ul className="mt-2.5 space-y-1 text-xs text-[var(--plum)]/90">
            <li className="flex items-center gap-1.5">
              <IconCheck size={14} className="shrink-0 text-emerald-700" aria-hidden="true" />
              <span>Fresh white 25-stage cartridge shipped automatically before saturation</span>
            </li>
            <li className="flex items-center gap-1.5">
              <IconRefresh size={14} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
              <span>Pause, skip a shipment, or cancel anytime with one click</span>
            </li>
          </ul>

          {/* Frequency Selector (45d vs 90d) */}
          <div
            className="mt-3 grid grid-cols-2 gap-2.5"
            role="radiogroup"
            aria-label="Filter refill delivery schedule"
          >
            {(
              [
                { value: "45", days: "Every 45 days", household: "2+ people · Shared bath" },
                { value: "90", days: "Every 90 days", household: "1 person · Standard cycle" },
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

          {/* Loyalty Rewards Row */}
          <div className="mt-3.5 border-t border-dashed border-[var(--border)] pt-3.5 text-center">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--plum)]">
              Subscriber Perks
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {LOYALTY_REWARDS.map(({ step, benefit, icon: Icon }) => (
                <div
                  key={step}
                  className="flex flex-col items-center rounded-xl border border-dashed border-[rgba(184,149,86,0.55)] bg-white/80 px-2 py-2 text-center"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--gold)]">
                    {step}
                  </span>
                  <Icon
                    size={16}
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
        <div className="mt-3 space-y-2.5">
          {/* 3-Pack Bundle Card (Recommended One-Time Value) */}
          <button
            type="button"
            onClick={() => setPackSize("3")}
            className={`relative w-full text-left rounded-2xl border-2 p-4 transition-all cursor-pointer ${
              packSize === "3"
                ? "border-[var(--plum)] bg-[var(--card)] shadow-sm"
                : "border-[var(--border)] bg-white hover:border-[var(--plum)]/50"
            }`}
          >
            <span className="absolute right-4 top-4 rounded-full border border-[rgba(184,149,86,0.5)] bg-[var(--plum)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f3dca8]">
              SAVE £36 · 27% OFF
            </span>

            <div className="flex items-center gap-2.5 pr-28">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]">
                {packSize === "3" && (
                  <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
                )}
              </span>
              <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
                3-Pack Filters (9 Months Supply)
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-2.5 pl-6">
              <span className="buudy-display text-2xl sm:text-3xl leading-none text-[var(--plum)]">
                {pack3Price}
              </span>
              <span className="buudy-display text-sm sm:text-base line-through text-[var(--muted)]">
                {pack3Compare}
              </span>
              <span className="text-xs font-semibold text-emerald-800">
                Only £33 / filter
              </span>
            </div>
            <p className="mt-1.5 pl-6 text-xs text-[var(--muted)]">
              3 sealed unbranded white 25-stage cartridges. No subscription.
            </p>
          </button>

          {/* 1-Pack Single Card */}
          <button
            type="button"
            onClick={() => setPackSize("1")}
            className={`relative w-full text-left rounded-2xl border-2 p-4 transition-all cursor-pointer ${
              packSize === "1"
                ? "border-[var(--plum)] bg-[var(--card)] shadow-sm"
                : "border-[var(--border)] bg-white hover:border-[var(--plum)]/50"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]">
                  {packSize === "1" && (
                    <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
                  )}
                </span>
                <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
                  1x Replacement Filter (3 Months)
                </span>
              </div>
              <span className="buudy-display text-xl sm:text-2xl leading-none text-[var(--plum)]">
                {singlePrice}
              </span>
            </div>
            <p className="mt-1.5 pl-6 text-xs text-[var(--muted)]">
              Single 25-stage replacement cartridge (10,000 gallons). No subscription.
            </p>
          </button>

          {/* Switch & Save Strip */}
          {packSize === "1" && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[rgba(184,149,86,0.45)] bg-white px-4 py-3">
              <div>
                <p className="text-xs sm:text-sm font-bold text-[var(--plum)]">
                  Save £10 with Subscribe &amp; Save{" "}
                  <span className="ml-1 font-semibold text-[var(--gold)]">
                    {subPrice}
                  </span>{" "}
                  <span className="line-through text-[var(--muted)] font-normal">
                    {singlePrice}
                  </span>
                </p>
                <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">
                  Pause, skip, or cancel anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOfferMode("subscribe")}
                className="shrink-0 rounded-full bg-[var(--plum)] px-3.5 py-2 text-xs font-bold text-[var(--cream)] hover:opacity-90 transition cursor-pointer"
              >
                Switch &amp; Save £10
              </button>
            </div>
          )}
        </div>
      )}

      {/* Charged Today Summary Row */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs sm:text-sm text-[var(--muted)]">
        <span>
          Charged today:{" "}
          <strong className="font-bold text-[var(--plum)]">
            {activeCtaPrice}
          </strong>
        </span>
        <span>
          {offerMode === "subscribe" ? (
            <>
              Renews at{" "}
              <strong className="font-semibold text-[var(--plum)]">
                {subPrice} every {frequency} days
              </strong>
            </>
          ) : packSize === "3" ? (
            "Includes 3 cartridges (9 months supply)"
          ) : (
            "Includes 1 cartridge (3 months supply)"
          )}
        </span>
      </div>

      {/* Countdown Bar + Add to Cart CTA */}
      <div className="mt-3">
        <ShowerHeadAddToCart
          product={selectedProduct}
          ctaPriceLabel={activeCtaPrice}
        />
      </div>

      {/* Cross-Link to Full Chrome Showerhead Hardware */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-xs">
        <span className="text-[var(--muted)]">
          Don&apos;t have the chrome showerhead yet?
        </span>
        <Link
          href="/products/buudy-shower-head"
          className="shrink-0 font-bold text-[var(--plum)] underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--gold)]"
        >
          Shop Showerhead Bundle →
        </Link>
      </div>
    </div>
  );
}

export function ReplacementFilterStickyAddToCart() {
  const { selectedProduct } = useFilterOffer();
  return <StickyAddToCart product={selectedProduct} />;
}
