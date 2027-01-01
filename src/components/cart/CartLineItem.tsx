"use client";

import { singleUnitOnly, resolveWhopPlanIdForLine } from "@/lib/checkout";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Minus, Plus, RefreshCw } from "lucide-react";
import { useState } from "react";
import type { CartLine } from "@/lib/cart";
import { isSubscriptionCartLine } from "@/lib/cart";
import {
  CLEANSER_ONETIME_PLAN_ID,
  CLEANSER_SUBSCRIBE_30_PLAN_ID,
  FILTER_ONETIME_1_PLAN_ID,
  FILTER_SUBSCRIBE_45_PLAN_ID,
  FILTER_SUBSCRIBE_90_PLAN_ID,
  SHAMPOO_ONETIME_PLAN_ID,
  SHAMPOO_SUBSCRIBE_30_PLAN_ID,
  SHOWERHEAD_ONETIME_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
} from "@/lib/checkout";
import { formatMoney } from "@/lib/money";
import { useCart } from "./CartProvider";

const MASK_INCLUDED_ITEMS = [
  {
    name: "Eyes Protection",
    image: "/images/products/buudy-led-mask/buudy-7-colour-led-mask-eyes-protection-uk.webp",
    alt: "Buudy 7 Colour LED Mask Eyes Protection UK",
  },
  {
    name: "USB-cable",
    image: "/images/products/buudy-led-mask/buudy-7-colour-led-mask-usb-cable-uk.webp",
    alt: "Buudy 7 Colour LED Mask USB Cable UK",
  },
];

function IncludedInTheBox({
  items,
}: {
  items: { name: string; image: string; alt: string }[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="cart-line-included">
      <button
        type="button"
        className="cart-line-included__btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>Included in the box</span>
        <ChevronDown
          size={14}
          strokeWidth={2}
          className={`cart-line-included__chevron${isOpen ? " is-open" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="cart-line-included__grid">
          {items.map((includedItem) => (
            <div
              key={includedItem.name}
              className="cart-line-included__card"
            >
              <div
                className="cart-line-included__thumb"
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#ffffff",
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                  padding: 0,
                  overflow: "hidden",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={includedItem.image}
                  alt={includedItem.alt}
                  loading="lazy"
                  width={76}
                  height={76}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    borderRadius: "9px",
                  }}
                />
              </div>
              <span className="cart-line-included__label">
                {includedItem.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function CartLineItem({ line }: { line: CartLine }) {
  const { setQuantity, switchLinePlan } = useCart();

  const isTorch =
    line.title === "Buudy LED Torch" || line.id.includes("buudy-led-torch");
  const isEbook =
    line.id.includes("skincare-ebook") ||
    line.slug === "skincare-ebook" ||
    line.productId === "buudy-skincare-ebook" ||
    line.title.toLowerCase().includes("ebook") ||
    line.title.toLowerCase().includes("e-book");
  const isTravelBox =
    line.id.includes("premium-travel-box") ||
    line.title.toLowerCase().includes("travel");
  const isFilterBonus = line.id.includes("buudy-replacement-filter-bonus");
  const isShampooBonus = line.id.includes("buudy-shampoo-bonus");
  const isCleanserBonus = line.id.includes("buudy-cleanser-bonus");

  const isMask =
    line.type === "product" &&
    !isTorch &&
    !isEbook &&
    !isTravelBox &&
    (line.productId === "buudy-led-mask" ||
      line.id === "buudy-led-mask" ||
      line.slug === "buudy-led-mask" ||
      line.title.toLowerCase().includes("mask"));

  const limitOne = singleUnitOnly(resolveWhopPlanIdForLine(line));
  const isSubscription = line.type === "product" && !line.locked && isSubscriptionCartLine(line);
  const isShowerheadProduct =
    line.type === "product" &&
    (line.productId === "buudy-shower-head" ||
      line.productId === "buudy-filtered-showerhead" ||
      line.slug === "buudy-shower-head");
  const isShampooProduct =
    line.type === "product" &&
    (line.productId === "buudy-sensitive-scalp-shampoo" ||
      line.slug === "buudy-sensitive-scalp-shampoo");
  const isCleanserProduct =
    line.type === "product" &&
    (line.productId === "buudy-sensitive-skin-face-body-cleanser" ||
      line.slug === "buudy-sensitive-skin-face-body-cleanser");
  const isMonthlyBathProduct = isShampooProduct || isCleanserProduct;
  const isFilterProduct =
    line.type === "product" &&
    !isFilterBonus &&
    (line.productId === "buudy-replacement-filter" ||
      line.slug === "buudy-replacement-filter");
  const subDays: "45" | "90" =
    line.planId === SHOWERHEAD_SUBSCRIBE_90_PLAN_ID ||
    line.planId === FILTER_SUBSCRIBE_90_PLAN_ID ||
    (line.subtitle || "").includes("90")
      ? "90"
      : "45";
  const isFilterOneTime1x =
    isFilterProduct && !isSubscription && line.unitPriceCents !== 9900;
  const itemHref = isTorch
    ? "/products/red-light-torch"
    : isEbook
    ? "/products/skincare-ebook"
    : isTravelBox
    ? "/pages/premium-travel-box"
    : isFilterBonus
    ? "/products/buudy-replacement-filter"
    : isShampooBonus
    ? "/products/buudy-sensitive-scalp-shampoo"
    : isCleanserBonus
    ? "/products/buudy-sensitive-skin-face-body-cleanser"
    : line.type === "product" && line.slug
    ? `/products/${line.slug}`
    : line.type === "product" && line.productId
    ? `/products/${line.productId}`
    : undefined;

  return (
    <div className="flex items-start gap-4 border-b border-[var(--border)] py-5">
      {itemHref ? (
        <Link
          aria-label={`View ${line.title}`}
          className="relative h-24 w-20 flex-none overflow-hidden rounded-lg bg-[var(--blush)] transition hover:opacity-90"
          href={itemHref}
        >
          <Image
            alt={line.title}
            className="object-cover"
            fill
            loading="eager"
            sizes="80px"
            src={line.image}
          />
        </Link>
      ) : (
        <div className="relative h-24 w-20 flex-none overflow-hidden rounded-lg bg-[var(--blush)]">
          <Image
            alt={line.title}
            className="object-cover"
            fill
            loading="lazy"
            sizes="80px"
            src={line.image}
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            {itemHref ? (
              <Link
                href={itemHref}
                className="transition hover:text-[var(--gold)]"
              >
                <p className="buudy-display text-lg leading-tight text-[var(--plum)]">
                  {line.title}
                </p>
              </Link>
            ) : (
              <p className="buudy-display text-lg leading-tight text-[var(--plum)]">
                {line.title}
              </p>
            )}
            <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{line.subtitle}</p>
            {isSubscription ? (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(184,149,86,0.5)] bg-[rgba(184,149,86,0.12)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--plum)]">
                  <RefreshCw size={11} strokeWidth={2.2} aria-hidden="true" />
                  {isMonthlyBathProduct ? "30-day subscription" : isShowerheadProduct ? "90-day filter subscription" : `${subDays}-day subscription`}
                </span>
                <span className="text-[11px] font-medium text-[var(--muted)]">
                  Pause or cancel anytime
                </span>
              </div>
            ) : null}
          </div>
          <div className="text-right">
            <p className="buudy-display text-lg text-[var(--plum)]">
              {line.unitPriceCents === 0
                ? "Free"
                : formatMoney(line.unitPriceCents)}
            </p>
            {line.compareAtCents && line.compareAtCents > line.unitPriceCents ? (
              <p className="text-xs text-[var(--muted)] line-through">
                {formatMoney(line.compareAtCents)}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-3">
          {line.locked ? (
            <span className="buudy-mono rounded-full bg-[rgba(184,149,86,.12)] px-3 py-1 text-[var(--gold)]">
              Unlocked x {line.quantity}
            </span>
          ) : (
            <div className="ml-auto inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)]">
              <button
                aria-label="Decrease quantity"
                className="grid h-9 w-9 place-items-center"
                data-testid={`quantity-decrease-${line.productId}`}
                onClick={() => setQuantity(line.productId, line.quantity - 1)}
                type="button"
              >
                <Minus size={14} />
              </button>
              <span className="buudy-mono min-w-8 text-center text-[var(--plum)]">
                {line.quantity}
              </span>
              <button
                aria-label="Increase quantity"
                className="grid h-9 w-9 place-items-center disabled:opacity-35 disabled:cursor-not-allowed"
                data-testid={`quantity-increase-${line.productId}`}
                disabled={limitOne || line.quantity >= 100}
                title={limitOne ? "Limited to one per order" : undefined}
                onClick={() => setQuantity(line.productId, line.quantity + 1)}
                type="button"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
        {isSubscription ? (
          <div className="mt-2.5 rounded-xl border border-[rgba(184,149,86,0.35)] bg-[var(--cream)] px-3 py-2.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] leading-snug text-[var(--plum)]">
              <span>
                {isShowerheadProduct ? (
                  <>
                    Starter bundle <strong>{formatMoney(line.unitPriceCents)}</strong> today, then{" "}
                    <strong>£35 every 90 days</strong> (filter refill only)
                  </>
                ) : isMonthlyBathProduct ? (
                  <>
                    Renews at <strong>{formatMoney(line.unitPriceCents)} every 30 days</strong> (free UK delivery)
                  </>
                ) : (
                  <>
                    Renews at <strong>£35 every {subDays} days</strong> (free UK delivery)
                  </>
                )}
              </span>
              <span className="text-[10.5px] font-medium text-[var(--muted)]">
                1 per order
              </span>
            </div>

            {isShowerheadProduct ? (
              <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() =>
                    switchLinePlan(line.productId, {
                      planId: SHOWERHEAD_ONETIME_PLAN_ID,
                      unitPriceCents: 19900,
                      compareAtCents: 29900,
                      subtitle: "One-Time Bundle · Showerhead + 1 Extra Filter + Shampoo (400 ml) + Face & Body Cleanser (390 ml) FREE",
                      isSubscription: false,
                    })
                  }
                  className="text-[11px] font-semibold text-[var(--muted)] underline decoration-[var(--gold)]/70 underline-offset-2 hover:text-[var(--plum)] cursor-pointer"
                >
                  Switch to one-time (£199)
                </button>
              </div>
            ) : isFilterProduct ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--border)]">
                <div className="inline-flex items-center gap-1" role="group" aria-label="Filter refill frequency">
                  <span className="text-[10.5px] font-medium text-[var(--muted)] mr-1">Refills:</span>
                  {(["45", "90"] as const).map((days) => {
                    const active = subDays === days;
                    return (
                      <button
                        key={days}
                        type="button"
                        onClick={() => {
                          switchLinePlan(line.productId, {
                            planId: days === "45" ? FILTER_SUBSCRIBE_45_PLAN_ID : FILTER_SUBSCRIBE_90_PLAN_ID,
                            unitPriceCents: 3500,
                            compareAtCents: 4500,
                            subtitle: `Filter Subscription · Delivered every ${days} days`,
                            isSubscription: true,
                          });
                        }}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                          active
                            ? "bg-[var(--plum)] text-[var(--cream)]"
                            : "border border-[var(--border)] bg-white text-[var(--plum)] hover:border-[var(--plum)]"
                        }`}
                      >
                        {days}d
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    switchLinePlan(line.productId, {
                      planId: FILTER_ONETIME_1_PLAN_ID,
                      unitPriceCents: 4500,
                      compareAtCents: 4500,
                      subtitle: "1x White 25-Stage Replacement Cartridge (3 Months)",
                      isSubscription: false,
                    });
                  }}
                  className="text-[11px] font-semibold text-[var(--muted)] underline decoration-[var(--gold)]/70 underline-offset-2 hover:text-[var(--plum)] cursor-pointer"
                >
                  Switch to one-time (£45)
                </button>
              </div>
            ) : null}
            {isMonthlyBathProduct ? (
              <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => {
                    switchLinePlan(line.productId, {
                      planId: isShampooProduct ? SHAMPOO_ONETIME_PLAN_ID : CLEANSER_ONETIME_PLAN_ID,
                      unitPriceCents: 9900,
                      compareAtCents: 11900,
                      subtitle: isShampooProduct
                        ? "One-Time Purchase · 400 ml / 13.53 fl oz"
                        : "One-Time Purchase · 390 ml / 13.19 fl oz",
                      isSubscription: false,
                    });
                  }}
                  className="text-[11px] font-semibold text-[var(--muted)] underline decoration-[var(--gold)]/70 underline-offset-2 hover:text-[var(--plum)] cursor-pointer"
                >
                  Switch to one-time (£99)
                </button>
              </div>
            ) : null}
          </div>
        ) : isMonthlyBathProduct ? (
          <button
            type="button"
            onClick={() =>
              switchLinePlan(line.productId, {
                planId: isShampooProduct ? SHAMPOO_SUBSCRIBE_30_PLAN_ID : CLEANSER_SUBSCRIBE_30_PLAN_ID,
                unitPriceCents: 4900,
                compareAtCents: 9900,
                subtitle: isShampooProduct
                  ? "Monthly Refill Subscription · 400 ml / 13.53 fl oz"
                  : "Monthly Refill Subscription · 390 ml / 13.19 fl oz",
                isSubscription: true,
              })
            }
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[rgba(184,149,86,0.6)] bg-[var(--cream)] px-3 py-1 text-[11px] font-bold text-[var(--plum)] transition hover:bg-[var(--plum)] hover:text-[var(--cream)] cursor-pointer"
          >
            <RefreshCw size={11} strokeWidth={2.2} aria-hidden="true" />
            Switch &amp; save £50 — Subscribe (£49/mo)
          </button>
        ) : isShowerheadProduct ? (
          <button
            type="button"
            onClick={() =>
              switchLinePlan(line.productId, {
                planId: SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
                unitPriceCents: 14900,
                compareAtCents: 29900,
                subtitle: "Filter Subscription · Includes 1 Extra Filter + Shampoo (400 ml) FREE (£35 every 90 days after)",
                isSubscription: true,
              })
            }
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[rgba(184,149,86,0.6)] bg-[var(--cream)] px-3 py-1 text-[11px] font-bold text-[var(--plum)] transition hover:bg-[var(--plum)] hover:text-[var(--cream)] cursor-pointer"
          >
            <RefreshCw size={11} strokeWidth={2.2} aria-hidden="true" />
            Switch &amp; save £50 — Subscribe (£149)
          </button>
        ) : isFilterOneTime1x ? (
          <button
            type="button"
            onClick={() =>
              switchLinePlan(line.productId, {
                planId: FILTER_SUBSCRIBE_45_PLAN_ID,
                unitPriceCents: 3500,
                compareAtCents: 4500,
                subtitle: "Filter Subscription · Delivered every 45 days",
                isSubscription: true,
              })
            }
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[rgba(184,149,86,0.6)] bg-[var(--cream)] px-3 py-1 text-[11px] font-bold text-[var(--plum)] transition hover:bg-[var(--plum)] hover:text-[var(--cream)] cursor-pointer"
          >
            <RefreshCw size={11} strokeWidth={2.2} aria-hidden="true" />
            Switch &amp; save £10 — Subscribe (£35/45d)
          </button>
        ) : null}

        {isMask ? <IncludedInTheBox items={MASK_INCLUDED_ITEMS} /> : null}
      </div>
    </div>
  );
}
