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
  IconAward,
  IconCheck,
  IconDiscount2,
  IconHelpCircle,
  IconLock,
  IconTruck,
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
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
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
const SHAMPOO_SUB_CENTS = 4900;
const SHAMPOO_ONETIME_CENTS = 9900;
const CLEANSER_SUB_CENTS = 4900;
const CLEANSER_ONETIME_CENTS = 9900;
const COMBINED_RENEWAL_CENTS =
  FILTER_SUB_CENTS + SHAMPOO_SUB_CENTS + CLEANSER_SUB_CENTS; // £133 every 30 days

const LOYALTY_REWARDS = [
  { step: "Month #2", benefit: "Extra 10% Off", icon: IconDiscount2 },
  { step: "Month #3", benefit: "Free Shipping", icon: IconTruck },
  { step: "Month #4", benefit: "Extra 20% Off", icon: IconAward },
] as const;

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
        ? SHOWERHEAD_SUBSCRIBE_45_PLAN_ID
        : SHOWERHEAD_ONETIME_PLAN_ID,
      isSubscription: isSubscribe,
      priceCents: isSubscribe ? SUBSCRIBE_PRICE_CENTS : ONETIME_PRICE_CENTS,
      compareAtCents: COMPARE_AT_CENTS,
      gifts: isSubscribe
        ? SHOWERHEAD_SUBSCRIBE_GIFTS
        : SHOWERHEAD_ONETIME_GIFTS,
      shortDescription: isSubscribe
        ? `Subscription · Includes 1 Extra Filter + Shampoo (400 ml) + Face & Body Cleanser (390 ml) FREE (${formatMoney(COMBINED_RENEWAL_CENTS, showerHeadCartProduct.currency)} every 30 days after)`
        : "One-Time Bundle · Showerhead + 2 Extra Filters + Face & Body Cleanser (390 ml) FREE",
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
  lockedBadge?: string;
};

function ColdLifeGiftBar({
  mode,
  currency,
  onUnlockClick,
}: {
  mode: ShowerHeadOfferMode;
  currency: Product["currency"];
  onUnlockClick: () => void;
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
        },
        {
          id: "shampoo-sub",
          title: "Scalp Shampoo",
          sublabel: "400 ml bottle",
          image: SHOWERHEAD_SHAMPOO_FRONT_IMAGE,
          alt: "Buudy Sensitive Scalp Shampoo 400ml front view",
          strikeCents: SHAMPOO_SUB_CENTS,
          unlocked: true,
        },
        {
          id: "cleanser-sub",
          title: "Body Cleanser",
          sublabel: "390 ml bottle",
          image: SHOWERHEAD_CLEANSER_FRONT_IMAGE,
          alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml front view",
          strikeCents: CLEANSER_SUB_CENTS,
          unlocked: true,
        },
      ]
    : [
        {
          id: "filter-ot",
          title: "2× Extra Filters",
          sublabel: "90-day refills",
          image: SHOWERHEAD_FILTER_IMAGE,
          alt: "Buudy 25-Stage Replacement Filter Cartridges",
          strikeCents: FILTER_ONETIME_CENTS * 2,
          unlocked: true,
        },
        {
          id: "cleanser-ot",
          title: "Body Cleanser",
          sublabel: "390 ml bottle",
          image: SHOWERHEAD_CLEANSER_FRONT_IMAGE,
          alt: "Buudy Sensitive Skin Face and Body Cleanser 390ml front view",
          strikeCents: CLEANSER_ONETIME_CENTS,
          unlocked: true,
        },
        {
          id: "shampoo-ot",
          title: "Scalp Shampoo",
          sublabel: "400 ml bottle",
          image: SHOWERHEAD_SHAMPOO_FRONT_IMAGE,
          alt: "Buudy Sensitive Scalp Shampoo 400ml front view (Subscribe only)",
          strikeCents: SHAMPOO_ONETIME_CENTS,
          unlocked: false,
          lockedBadge: "SUB ONLY",
        },
      ];

  const unlockedCount = tiles.filter((t) => t.unlocked).length;
  const freeValueCents = isSubscribe
    ? COMBINED_RENEWAL_CENTS // £133 subscription value
    : FILTER_ONETIME_CENTS * 2 + CLEANSER_ONETIME_CENTS; // £189 one-time value

  return (
    <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-1.5">
        <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">
          Included Free Gifts
        </p>
        <p className="font-sans text-[11px] font-bold text-[var(--plum)]">
          {unlockedCount} of 3 unlocked ·{" "}
          {formatMoney(freeValueCents, currency)} FREE
        </p>
      </div>
      <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">
        {isSubscribe
          ? "All 3 free gifts included today (individual subscription prices waived)."
          : "Switch to Subscribe & Save to unlock Shampoo FREE + save £50 today."}
      </p>

      {/* Progress Rail (ColdLife style) */}
      <div className="mt-2.5 flex items-center gap-1" aria-hidden="true">
        {tiles.map((tile, idx) => (
          <div key={tile.id} className="flex flex-1 items-center gap-1">
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                tile.unlocked
                  ? "border-[var(--plum)] bg-[var(--plum)] text-[var(--cream)]"
                  : "border-[var(--border)] bg-white text-[var(--muted)]"
              }`}
            >
              {tile.unlocked ? (
                <IconCheck size={10} stroke={3} />
              ) : (
                <IconLock size={9} stroke={2.2} />
              )}
            </span>
            {idx < tiles.length - 1 && (
              <span
                className={`h-[2px] flex-1 rounded-full ${
                  tiles[idx + 1].unlocked ? "bg-[var(--plum)]" : "bg-[var(--border)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* 3 Gift Tiles */}
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {tiles.map((tile) => {
          const content = (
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

              <div className="relative mx-auto aspect-square w-full max-w-[82px] overflow-hidden rounded-lg bg-[#e8e8eb] border border-[var(--border)]/60">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes="84px"
                  className={`object-cover ${
                    tile.unlocked ? "" : "grayscale-[0.55] opacity-65"
                  }`}
                />
              </div>

              <span className="mt-1.5 block text-[9.5px] font-bold uppercase tracking-wider text-[var(--gold)]">
                {tile.unlocked ? "INCLUDED" : tile.lockedBadge}
              </span>
              <p className="mt-0.5 text-[11px] font-bold leading-tight text-[var(--plum)]">
                {tile.title}
              </p>
              <p className="text-[10px] leading-tight text-[var(--muted)]">
                {tile.sublabel}
              </p>

              <p className="mt-1.5 text-[11px] leading-none">
                {tile.unlocked ? (
                  <>
                    <strong className="font-bold text-emerald-800">FREE</strong>{" "}
                    <span className="line-through text-[var(--muted)]">
                      {formatMoney(tile.strikeCents, currency)}
                    </span>
                  </>
                ) : (
                  <span className="font-semibold text-[var(--muted)]">
                    Not included
                  </span>
                )}
              </p>
            </>
          );

          if (!tile.unlocked) {
            return (
              <button
                key={tile.id}
                type="button"
                onClick={onUnlockClick}
                title="Switch to Subscribe & Save to unlock Shampoo FREE"
                className="relative flex flex-col items-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--cream)]/70 p-2 text-center opacity-80 transition hover:opacity-100 hover:border-[var(--plum)]/50 cursor-pointer"
              >
                {content}
              </button>
            );
          }

          return (
            <div
              key={tile.id}
              className="relative flex flex-col items-center rounded-xl border border-[rgba(58,31,61,0.16)] bg-white p-2 text-center"
            >
              {content}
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
  const renewalTotal = formatMoney(COMBINED_RENEWAL_CENTS, currency);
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
          Get the {subscribePrice} Filtered Showerhead today with{" "}
          <strong className="font-semibold text-[var(--plum)]">
            3 FREE gifts ({renewalTotal} subscription value)
          </strong>
          : 1 extra filter ({formatMoney(FILTER_SUB_CENTS, currency)}), Sensitive
          Scalp Shampoo 400 ml ({formatMoney(SHAMPOO_SUB_CENTS, currency)}), and
          Face &amp; Body Cleanser 390 ml (
          {formatMoney(CLEANSER_SUB_CENTS, currency)}). Renews monthly as one
          bundle at{" "}
          <strong className="font-semibold text-[var(--plum)]">
            {renewalTotal} every 30 days
          </strong>{" "}
          — pause, skip, or cancel anytime.
        </div>
      )}

      {/* Segmented Offer Switcher (ColdLife style in Buudy theme) */}
      <div
        role="tablist"
        aria-label="Purchase offer type"
        className="mt-2.5 grid grid-cols-2 rounded-full border border-[var(--border)] bg-[rgba(247,241,232,.85)] p-1 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={offerMode === "subscribe"}
          onClick={() => setOfferMode("subscribe")}
          className={`flex items-center justify-center rounded-full px-3 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            offerMode === "subscribe"
              ? "bg-[var(--plum)] text-[var(--cream)] shadow-xs"
              : "text-[var(--plum)]/80 hover:text-[var(--plum)]"
          }`}
        >
          Subscribe &amp; Save
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={offerMode === "one-time"}
          onClick={() => setOfferMode("one-time")}
          className={`flex items-center justify-center rounded-full px-3 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            offerMode === "one-time"
              ? "bg-[var(--plum)] text-[var(--cream)] shadow-xs"
              : "text-[var(--plum)]/80 hover:text-[var(--plum)]"
          }`}
        >
          One Time Purchase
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
              Showerhead + Complete Routine Subscription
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

          {/* Renewal Line (Single Combined Monthly Subscription — no 45/90 toggle) */}
          <p className="mt-2 text-xs sm:text-sm text-[var(--plum)] font-medium leading-snug">
            Then{" "}
            <strong className="font-bold text-[var(--plum)]">
              {renewalTotal} every 30 days
            </strong>{" "}
            <span className="text-[11.5px] font-normal text-[var(--muted)]">
              ({formatMoney(FILTER_SUB_CENTS, currency)} filter +{" "}
              {formatMoney(SHAMPOO_SUB_CENTS, currency)} shampoo +{" "}
              {formatMoney(CLEANSER_SUB_CENTS, currency)} cleanser) · Pause or
              cancel anytime
            </span>
          </p>

          {/* ColdLife-Style 3-Tile Free Gifts Bar */}
          <ColdLifeGiftBar
            mode="subscribe"
            currency={currency}
            onUnlockClick={() => setOfferMode("subscribe")}
          />

          <p className="mt-2.5 text-[11.5px] text-[var(--muted)]">
            Pause, skip, or cancel anytime · Free tracked UK delivery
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
              Filtered showerhead (with 1 installed filter) + 2 extra filters
              &amp; Face &amp; Body Cleanser (390 ml) free. No subscription.
            </p>

            {/* ColdLife-Style 3-Tile Gift Bar (Shampoo shown LOCKED / UNSELECTED) */}
            <ColdLifeGiftBar
              mode="one-time"
              currency={currency}
              onUnlockClick={() => setOfferMode("subscribe")}
            />
          </div>

          {/* ColdLife-Style Switch & Save Upsell Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[rgba(58,31,61,0.25)] bg-white px-4 py-3.5">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[var(--plum)]">
                Unlock Shampoo FREE &amp; save {switchSave} today{" "}
                <span className="ml-1 font-semibold text-[var(--gold)]">
                  {subscribePrice}
                </span>{" "}
                <span className="line-through text-[var(--muted)] font-normal">
                  {oneTimePrice}
                </span>
              </p>
              <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">
                Get 1 extra filter + Shampoo (400 ml) + Body Cleanser (390 ml)
                free, then {renewalTotal} every 30 days.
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
