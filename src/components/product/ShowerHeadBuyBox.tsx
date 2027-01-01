"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  IconCheck,
  IconHelpCircle,
  IconLock,
} from "@tabler/icons-react";
import { ShowerHeadAddToCart } from "@/components/product/ShowerHeadAddToCart";
import { StickyAddToCart } from "@/components/product/StickyAddToCart";
import {
  SHOWERHEAD_CLEANSER_FRONT_IMAGE,
  SHOWERHEAD_FILTER_IMAGE,
  SHOWERHEAD_ONETIME_GIFTS,
  SHOWERHEAD_SHAMPOO_FRONT_IMAGE,
  SHOWERHEAD_SUBSCRIBE_GIFTS,
  showerHeadCartProduct,
} from "@/data/buudyShowerHead";
import type { Product } from "@/data/products";
import {
  SHOWERHEAD_ONETIME_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
} from "@/lib/checkout";
import { formatMoney } from "@/lib/money";

export type ShowerHeadOfferMode = "subscribe" | "one-time";

interface ShowerHeadOfferContextValue {
  offerMode: ShowerHeadOfferMode;
  setOfferMode: (mode: ShowerHeadOfferMode) => void;
  selectedProduct: Product;
}

const ShowerHeadOfferContext =
  createContext<ShowerHeadOfferContextValue | null>(null);

const SUBSCRIBE_PRICE_CENTS = 14900;
const ONETIME_PRICE_CENTS = 19900;
const COMPARE_AT_CENTS = 29900;

const FILTER_SUB_CENTS = 3500;
const FILTER_ONETIME_CENTS = 4500;
const SHAMPOO_ONETIME_CENTS = 9900;
const CLEANSER_ONETIME_CENTS = 9900;
const SUB_GIFT_VALUE_CENTS = FILTER_SUB_CENTS + SHAMPOO_ONETIME_CENTS; // £35 + £99 = £134 FREE
const ONETIME_GIFT_VALUE_CENTS =
  FILTER_ONETIME_CENTS + SHAMPOO_ONETIME_CENTS + CLEANSER_ONETIME_CENTS; // £45 + £99 + £99 = £243 FREE

export function ShowerHeadOfferProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [offerMode, setOfferMode] = useState<ShowerHeadOfferMode>("subscribe");

  const selectedProduct = useMemo<Product>(() => {
    const isSubscribe = offerMode === "subscribe";
    return {
      ...showerHeadCartProduct,
      planId: isSubscribe
        ? SHOWERHEAD_SUBSCRIBE_90_PLAN_ID
        : SHOWERHEAD_ONETIME_PLAN_ID,
      isSubscription: isSubscribe,
      priceCents: isSubscribe ? SUBSCRIBE_PRICE_CENTS : ONETIME_PRICE_CENTS,
      compareAtCents: COMPARE_AT_CENTS,
      gifts: isSubscribe
        ? SHOWERHEAD_SUBSCRIBE_GIFTS
        : SHOWERHEAD_ONETIME_GIFTS,
      shortDescription: isSubscribe
        ? `Filter Subscription · Includes 1 Extra Filter + Shampoo (400 ml) FREE (${formatMoney(FILTER_SUB_CENTS, showerHeadCartProduct.currency)} every 90 days after)`
        : "One-Time Bundle · Showerhead + 1 Extra Filter + Shampoo (400 ml) + Face & Body Cleanser (390 ml) FREE",
    };
  }, [offerMode]);

  const value = useMemo<ShowerHeadOfferContextValue>(
    () => ({
      offerMode,
      setOfferMode,
      selectedProduct,
    }),
    [offerMode, selectedProduct],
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

type GiftTileItem = {
  id: string;
  title: string;
  sublabel: string;
  image: string;
  alt: string;
  strikeCents: number;
  unlocked: boolean;
  eyebrow: string;
};

function ColdLifeGiftBar({
  mode,
  currency,
  onUnlockAllClick,
}: {
  mode: ShowerHeadOfferMode;
  currency: Product["currency"];
  onUnlockAllClick: () => void;
}) {
  const isSubscribe = mode === "subscribe";

  const tiles: GiftTileItem[] = isSubscribe
    ? [
        {
          id: "filter-sub",
          title: "1× Extra Filter",
          sublabel: "25-stage refill",
          image: SHOWERHEAD_FILTER_IMAGE,
          alt: "Buudy 25-Stage Replacement Filter Cartridge",
          strikeCents: FILTER_SUB_CENTS,
          unlocked: true,
          eyebrow: "INCLUDED",
        },
        {
          id: "shampoo-sub",
          title: "Scalp Shampoo",
          sublabel: "400 ml bottle",
          image: SHOWERHEAD_SHAMPOO_FRONT_IMAGE,
          alt: "Buudy Sensitive Scalp Shampoo 400ml front view",
          strikeCents: SHAMPOO_ONETIME_CENTS,
          unlocked: true,
          eyebrow: "INCLUDED",
        },
        {
          id: "cleanser-sub-locked",
          title: "Body Cleanser",
          sublabel: "390 ml bottle",
          image: SHOWERHEAD_CLEANSER_FRONT_IMAGE,
          alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml front view (One-Time only)",
          strikeCents: CLEANSER_ONETIME_CENTS,
          unlocked: false,
          eyebrow: "AT £199",
        },
      ]
    : [
        {
          id: "filter-ot",
          title: "1× Extra Filter",
          sublabel: "25-stage refill",
          image: SHOWERHEAD_FILTER_IMAGE,
          alt: "Buudy 25-Stage Replacement Filter Cartridge",
          strikeCents: FILTER_ONETIME_CENTS,
          unlocked: true,
          eyebrow: "INCLUDED",
        },
        {
          id: "shampoo-ot",
          title: "Scalp Shampoo",
          sublabel: "400 ml bottle",
          image: SHOWERHEAD_SHAMPOO_FRONT_IMAGE,
          alt: "Buudy Sensitive Scalp Shampoo 400ml front view",
          strikeCents: SHAMPOO_ONETIME_CENTS,
          unlocked: true,
          eyebrow: "INCLUDED",
        },
        {
          id: "cleanser-ot",
          title: "Body Cleanser",
          sublabel: "390 ml bottle",
          image: SHOWERHEAD_CLEANSER_FRONT_IMAGE,
          alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml front view",
          strikeCents: CLEANSER_ONETIME_CENTS,
          unlocked: true,
          eyebrow: "INCLUDED",
        },
      ];

  return (
    <div className="mt-3.5 rounded-xl border border-[var(--border)] bg-[var(--cream)]/65 px-3 py-3 sm:px-3.5 sm:py-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">
          New Year Gifts
        </p>
        <p className="font-sans text-[11px] font-bold text-[var(--plum)]">
          {isSubscribe
            ? `2 of 3 unlocked · ${formatMoney(SUB_GIFT_VALUE_CENTS, currency)} FREE`
            : `All 3 unlocked · ${formatMoney(ONETIME_GIFT_VALUE_CENTS, currency)} FREE`}
        </p>
      </div>
      <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">
        {isSubscribe
          ? "Filter subscription price & Shampoo one-time price waived · Choose One-Time for all 3"
          : "All 3 individual one-time prices waived · Added free at checkout"}
      </p>

      {/* ColdLife 3-Node Progress Rail */}
      <div className="mt-2.5 flex items-center" aria-hidden="true">
        {tiles.map((tile, idx) => (
          <div key={tile.id} className="flex flex-1 items-center">
            {idx > 0 && (
              <span
                className={`h-[3px] flex-1 ${
                  tile.unlocked ? "bg-[var(--plum)]" : "bg-[var(--border)]"
                }`}
              />
            )}
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                tile.unlocked
                  ? "border-[var(--plum)] bg-[var(--plum)] text-[var(--cream)]"
                  : "border-[var(--border)] bg-white text-[var(--muted)]"
              }`}
            >
              {tile.unlocked ? (
                <IconCheck size={11} stroke={3} />
              ) : (
                <IconLock size={10} stroke={2.2} />
              )}
            </span>
            {idx < tiles.length - 1 && (
              <span
                className={`h-[3px] flex-1 ${
                  tiles[idx + 1].unlocked ? "bg-[var(--plum)]" : "bg-[var(--border)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* ColdLife 3 Gift Tiles */}
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {tiles.map((tile) => {
          const inner = (
            <>
              <span
                className={`absolute right-1.5 top-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full shadow-xs ${
                  tile.unlocked
                    ? "bg-[var(--plum)] text-[var(--cream)]"
                    : "border border-[var(--border)] bg-white text-[var(--muted)]"
                }`}
                aria-hidden="true"
              >
                {tile.unlocked ? (
                  <IconCheck size={11} stroke={3} />
                ) : (
                  <IconLock size={10} stroke={2.2} />
                )}
              </span>

              <div className="relative mx-auto aspect-square w-full max-w-[78px] overflow-hidden rounded-lg bg-[#e8e8eb]">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes="84px"
                  className={`object-cover ${
                    tile.unlocked ? "" : "grayscale-[0.6] opacity-60"
                  }`}
                />
              </div>

              <span className="mt-1.5 block text-[9.5px] font-bold uppercase tracking-wider text-[var(--muted)]">
                {tile.eyebrow}
              </span>
              <p className="mt-0.5 text-[11px] font-bold leading-tight text-[var(--plum)]">
                {tile.title}
              </p>
              <p className="mt-1 text-[11px] leading-none">
                <strong
                  className={`font-bold ${
                    tile.unlocked ? "text-[var(--plum)]" : "text-[var(--muted)]"
                  }`}
                >
                  FREE
                </strong>{" "}
                <span className="line-through text-[var(--muted)]">
                  {formatMoney(tile.strikeCents, currency)}
                </span>
              </p>
            </>
          );

          if (!tile.unlocked) {
            return (
              <button
                key={tile.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onUnlockAllClick();
                }}
                title="Switch to One Time Purchase to unlock all 3 free gifts"
                className="relative flex flex-col items-center rounded-xl border border-dashed border-[var(--border)] bg-white/60 p-2 text-center transition hover:border-[var(--plum)]/50 hover:bg-white cursor-pointer"
              >
                {inner}
              </button>
            );
          }

          return (
            <div
              key={tile.id}
              className="relative flex flex-col items-center rounded-xl border border-[rgba(58,31,61,0.12)] bg-white p-2 text-center"
            >
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ShowerHeadBuyBox() {
  const { offerMode, setOfferMode, selectedProduct } = useShowerHeadOffer();
  const [showWhySubscribe, setShowWhySubscribe] = useState(false);

  const currency = showerHeadCartProduct.currency;
  const subscribePrice = formatMoney(SUBSCRIBE_PRICE_CENTS, currency);
  const oneTimePrice = formatMoney(ONETIME_PRICE_CENTS, currency);
  const compareAt = formatMoney(COMPARE_AT_CENTS, currency);
  const filterRefillPrice = formatMoney(FILTER_SUB_CENTS, currency);
  const subGiftValue = formatMoney(SUB_GIFT_VALUE_CENTS, currency);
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
          Lock in the {subscribePrice} Filtered Showerhead today with{" "}
          <strong className="font-semibold text-[var(--plum)]">
            2 FREE gifts ({subGiftValue} value)
          </strong>
          : 1 extra filter ({filterRefillPrice} refill value) + Sensitive Scalp
          Shampoo 400 ml ({formatMoney(SHAMPOO_ONETIME_CENTS, currency)} one-time
          value — not a subscription). Only your filter auto-renews at{" "}
          <strong className="font-semibold text-[var(--plum)]">
            {filterRefillPrice} every 90 days
          </strong>{" "}
          — pause, skip, or cancel anytime.
        </div>
      )}

      {/* Stacked Vertical Offer Radio Cards with NEW YEAR GIFTS Inside Active Container */}
      <div
        role="radiogroup"
        aria-label="Purchase offer type"
        className="mt-2.5 flex flex-col gap-2.5"
      >
        {/* Option 1: Subscribe & Save (Filter ONLY — £35 every 90 days) */}
        <div
          role="radio"
          tabIndex={0}
          aria-checked={offerMode === "subscribe"}
          onClick={() => setOfferMode("subscribe")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOfferMode("subscribe");
            }
          }}
          className={`relative w-full rounded-2xl p-4 sm:p-5 text-left transition-all cursor-pointer ${
            offerMode === "subscribe"
              ? "border-2 border-[var(--plum)] bg-[var(--card)] shadow-sm"
              : "border border-[var(--border)] bg-white/80 hover:border-[var(--plum)]/45"
          }`}
        >
          <span className="absolute right-4 top-4 rounded-full border border-[rgba(184,149,86,0.5)] bg-[var(--plum)] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f3dca8]">
            50% OFF
          </span>

          <div className="flex items-center gap-2.5 pr-20">
            <span
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
              aria-hidden="true"
            >
              {offerMode === "subscribe" && (
                <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
              )}
            </span>
            <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
              Showerhead + Filter Subscription
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2.5 pl-6">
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

          <p className="mt-2 pl-6 text-xs sm:text-sm text-[var(--plum)] font-medium leading-snug">
            Then{" "}
            <strong className="font-bold text-[var(--plum)]">
              {filterRefillPrice} every 90 days
            </strong>{" "}
            <span className="text-[11.5px] font-normal text-[var(--muted)]">
              (filter refill only · pause or cancel anytime)
            </span>
          </p>

          {offerMode === "subscribe" && (
            <ColdLifeGiftBar
              mode="subscribe"
              currency={currency}
              onUnlockAllClick={() => setOfferMode("one-time")}
            />
          )}
        </div>

        {/* Option 2: One Time Purchase */}
        <div
          role="radio"
          tabIndex={0}
          aria-checked={offerMode === "one-time"}
          onClick={() => setOfferMode("one-time")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOfferMode("one-time");
            }
          }}
          className={`relative w-full rounded-2xl p-4 sm:p-5 text-left transition-all cursor-pointer ${
            offerMode === "one-time"
              ? "border-2 border-[var(--plum)] bg-[var(--card)] shadow-sm"
              : "border border-[var(--border)] bg-white/80 hover:border-[var(--plum)]/45"
          }`}
        >
          <span className="absolute right-4 top-4 rounded-full border border-[rgba(184,149,86,0.5)] bg-[var(--plum)] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f3dca8]">
            33% OFF
          </span>

          <div className="flex items-center gap-2.5 pr-20">
            <span
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
              aria-hidden="true"
            >
              {offerMode === "one-time" && (
                <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
              )}
            </span>
            <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
              One Time Purchase
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2.5 pl-6">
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

          <p className="mt-2 pl-6 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
            Filtered showerhead (with 1 installed filter) + all 3 free gifts.
            No subscription.
          </p>

          {offerMode === "one-time" && (
            <ColdLifeGiftBar
              mode="one-time"
              currency={currency}
              onUnlockAllClick={() => setOfferMode("one-time")}
            />
          )}
        </div>
      </div>

      {/* ColdLife-Style Switch & Save Nudge Card when One-Time selected */}
      {offerMode === "one-time" && (
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[rgba(58,31,61,0.25)] bg-white px-4 py-3.5">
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
              Get 1 extra filter + Shampoo (400 ml) free, then{" "}
              {filterRefillPrice} every 90 days (filter refill only).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOfferMode("subscribe")}
            className="shrink-0 rounded-full bg-[var(--plum)] px-4 py-2 text-xs font-bold text-[var(--cream)] hover:opacity-90 transition cursor-pointer"
          >
            Switch &amp; Save {switchSave}
          </button>
        </div>
      )}

      {/* Countdown Bar + Add to Cart CTA */}
      <div className="mt-3">
        <ShowerHeadAddToCart
          product={selectedProduct}
          ctaPriceLabel={activeCtaPrice}
        />
      </div>
    </div>
  );
}

export function ShowerHeadStickyAddToCart() {
  const { selectedProduct } = useShowerHeadOffer();
  return <StickyAddToCart product={selectedProduct} />;
}
