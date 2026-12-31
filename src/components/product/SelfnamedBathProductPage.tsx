"use client";

import Link from "next/link";
import Image from "next/image";
import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  IconAward,
  IconCheck,
  IconDroplets,
  IconFeather,
  IconLeaf,
  IconRecycle,
  IconCertificate,
  IconShieldCheck,
} from "@tabler/icons-react";
import { FAQSection } from "@/components/product/FAQSection";
import { OmniluxProductGallery } from "@/components/product/OmniluxProductGallery";
import { ProductSignalsRow } from "@/components/product/ProductDetailsAccordion";
import { ProductReviewsSection } from "@/components/product/ProductReviewsSection";
import { ShowerHeadAddToCart } from "@/components/product/ShowerHeadAddToCart";
import { StickyAddToCart } from "@/components/product/StickyAddToCart";
import type { Product } from "@/data/products";
import { formatMoney } from "@/lib/money";

export type BathProductDetailCard = {
  num: string;
  eyebrow: string;
  stat: string;
  title: string;
  copy: string;
  foot: string;
  href?: string;
  tone: "plum" | "cream" | "gold" | "soft";
};

export type BathProductActive = {
  tag: string;
  name: string;
  role: string;
};

export type BathProductRitualStep = {
  step: string;
  title: string;
  copy: string;
};

export type BathProductConfig = {
  product: Product;
  subscriptionPriceCents: number;
  subscriptionPlanId?: string;
  oneTimePlanId?: string;
  eyebrow: string;
  headline: ReactNode;
  subline: string;
  bullets: string[];
  volumeLabel: string;
  reviewSummaryLabel: string;
  formulaEyebrow: string;
  formulaTitle: ReactNode;
  formulaCopy: string;
  formulaImage: string;
  formulaImageAlt: string;
  keyActives: BathProductActive[];
  supportingIngredients: string[];
  texturePercent: number;
  textureLabel: string;
  finishPercent: number;
  finishLabel: string;
  finishEndLabel: string;
  aromaLabel: string;
  detailCards: BathProductDetailCard[];
  ritualSteps: BathProductRitualStep[];
  formulaStandards: string[];
  partnerBadges: string[];
  pairNote: {
    eyebrow: string;
    title: string;
    copy: string;
    href: string;
    ctaLabel: string;
    image: string;
    imageAlt: string;
  };
};

type OfferMode = "subscribe" | "one-time";

const BathOfferContext = createContext<{
  offerMode: OfferMode;
  setOfferMode: (m: OfferMode) => void;
  selectedProduct: Product;
  config: BathProductConfig;
} | null>(null);

function useBathOffer() {
  const ctx = useContext(BathOfferContext);
  if (!ctx) throw new Error("useBathOffer must be used within SelfnamedBathProductPage");
  return ctx;
}

function BathBuyBox() {
  const { offerMode, setOfferMode, selectedProduct, config } = useBathOffer();
  const { product, subscriptionPriceCents } = config;
  const currency = product.currency;
  const oneTimePrice = formatMoney(product.priceCents, currency);
  const subPrice = formatMoney(subscriptionPriceCents, currency);
  const saveAmount = formatMoney(Math.max(0, product.priceCents - subscriptionPriceCents), currency);
  const activePrice = offerMode === "subscribe" ? subPrice : oneTimePrice;

  return (
    <div className="mt-5 w-full">
      <p className="font-playfair text-base sm:text-lg font-bold text-[var(--plum)]">
        Choose Your Option
      </p>

      <div className="mt-2.5 grid gap-2.5" role="radiogroup" aria-label="Purchase option">
        {/* Subscribe & Save (£49/mo) */}
        <button
          type="button"
          role="radio"
          aria-checked={offerMode === "subscribe"}
          onClick={() => setOfferMode("subscribe")}
          className={`w-full cursor-pointer rounded-2xl border-2 p-4 text-left transition-all ${
            offerMode === "subscribe"
              ? "border-[var(--plum)] bg-[var(--card)]"
              : "border-[var(--border)] bg-white/75 hover:border-[var(--plum)]/40"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
                aria-hidden="true"
              >
                {offerMode === "subscribe" && (
                  <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
                )}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
                    Subscribe &amp; Save
                  </span>
                  <span className="rounded-full bg-[var(--plum)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f3dca8]">
                    SAVE {saveAmount}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Delivered monthly · Pause, skip, or cancel anytime
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="buudy-display text-2xl leading-none text-[var(--plum)]">
                {subPrice}
              </p>
              <p className="mt-0.5 text-xs line-through text-[var(--muted)]">
                {oneTimePrice}
              </p>
            </div>
          </div>
          <p className="mt-2.5 border-t border-dashed border-[var(--border)] pt-2 text-[11.5px] font-medium text-[var(--plum)]">
            <span className="text-[var(--gold)]">●</span> Free tracked UK delivery on every refill · {config.volumeLabel}
          </p>
        </button>

        {/* One-Time Purchase (£99) */}
        <button
          type="button"
          role="radio"
          aria-checked={offerMode === "one-time"}
          onClick={() => setOfferMode("one-time")}
          className={`w-full cursor-pointer rounded-2xl border-2 p-4 text-left transition-all ${
            offerMode === "one-time"
              ? "border-[var(--plum)] bg-[var(--card)]"
              : "border-[var(--border)] bg-white/75 hover:border-[var(--plum)]/40"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--plum)]"
                aria-hidden="true"
              >
                {offerMode === "one-time" && (
                  <span className="h-2 w-2 rounded-full bg-[var(--plum)]" />
                )}
              </span>
              <div>
                <span className="font-sans text-sm sm:text-base font-bold text-[var(--plum)]">
                  One-Time Purchase
                </span>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Single {config.volumeLabel} bottle · No subscription
                </p>
              </div>
            </div>
            <p className="buudy-display text-2xl leading-none text-[var(--plum)] shrink-0">
              {oneTimePrice}
            </p>
          </div>
        </button>
      </div>

      <div className="mt-3">
        <ShowerHeadAddToCart product={selectedProduct} ctaPriceLabel={activePrice} />
      </div>
    </div>
  );
}

function BathDetailsAccordion({ config }: { config: BathProductConfig }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { product, formulaStandards, partnerBadges } = config;

  const sections = [
    {
      eyebrow: "Specifications",
      title: "The details & certifications",
      body: (
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {product.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-[var(--border)] bg-white/80 p-3.5"
            >
              <dt className="buudy-mono text-[10px] tracking-[0.16em] text-[var(--gold)]">
                {spec.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--plum)] leading-snug">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      eyebrow: "Full Ingredients",
      title: "Complete INCI list",
      body: (
        <div>
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
            {product.highlights.join(", ")}.
          </p>
          <p className="mt-3 text-[11.5px] italic text-[var(--muted)]">
            *Ingredients from organic farming. Formulated in Latvia under ISO 22716:2007 GMP standards.
          </p>
        </div>
      ),
    },
    {
      eyebrow: "Standards & Delivery",
      title: "Quality, packaging & UK shipping",
      body: (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[...formulaStandards, ...partnerBadges].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--plum)]"
              >
                <IconCheck size={13} stroke={2} className="text-[var(--gold)]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
            Free tracked UK delivery. Dispatched in recyclable HDPE #2 pump bottles with PP #5 pumps.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] divide-y divide-[var(--border)]">
      {sections.map((section, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={section.title}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/40"
            >
              <div>
                <p className="buudy-mono text-[10px] font-bold tracking-[0.18em] text-[var(--gold)]">
                  {section.eyebrow}
                </p>
                <p className="buudy-display mt-0.5 text-lg text-[var(--plum)]">
                  {section.title}
                </p>
              </div>
              <ChevronDown
                size={18}
                className={`shrink-0 text-[var(--plum)] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && <div className="px-5 pb-5 pt-1">{section.body}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function SelfnamedBathProductPage({ config }: { config: BathProductConfig }) {
  const [offerMode, setOfferMode] = useState<OfferMode>("subscribe");
  const carouselRef = useRef<HTMLDivElement>(null);
  const { product, subscriptionPriceCents } = config;

  const selectedProduct = useMemo<Product>(() => {
    const isSub = offerMode === "subscribe";
    return {
      ...product,
      planId: isSub ? config.subscriptionPlanId : config.oneTimePlanId,
      isSubscription: isSub,
      priceCents: isSub ? subscriptionPriceCents : product.priceCents,
      compareAtCents: product.priceCents,
      shortDescription: isSub
        ? `Monthly Refill Subscription · ${config.volumeLabel}`
        : `One-Time Purchase · ${config.volumeLabel}`,
    };
  }, [offerMode, product, config.subscriptionPlanId, config.oneTimePlanId, config.volumeLabel, subscriptionPriceCents]);

  const contextValue = useMemo(
    () => ({ offerMode, setOfferMode, selectedProduct, config }),
    [offerMode, selectedProduct, config],
  );

  const scrollCarousel = (dir: "left" | "right") => {
    carouselRef.current?.scrollBy({ left: dir === "left" ? -340 : 340, behavior: "smooth" });
  };

  return (
    <BathOfferContext.Provider value={contextValue}>
      <article className="bg-[var(--cream)] text-[var(--plum)]">
        {/* SECTION 1: HERO (Sticky gallery + Buudy editorial buy box) */}
        <section
          id="product-hero"
          className="buudy-section bg-[var(--cream)] [overflow-anchor:none] pt-3 pb-8 sm:pt-6 sm:pb-12"
          style={{ overflowX: "clip", overflowY: "visible" }}
          aria-labelledby="bath-product-title"
        >
          <div className="buudy-glow -left-20 -top-24 h-[500px] w-[500px] bg-[#f4a17b] pointer-events-none" />
          <div className="buudy-glow -right-24 top-52 h-[560px] w-[560px] bg-[#a05080] pointer-events-none" />

          <div className="buudy-wrap relative z-10 grid gap-8 [overflow-anchor:none] lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[1.02fr_1fr] xl:gap-12">
            <div className="w-full lg:sticky lg:top-6 lg:self-start">
              <OmniluxProductGallery
                images={product.gallery}
                hasGifts={false}
                isMask={false}
                preloadGallery
              />
            </div>

            <div className="w-full pb-2 lg:pt-1">
              <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                {config.eyebrow}
              </p>

              <h1
                id="bath-product-title"
                className="buudy-heading mt-2 !text-[clamp(1.75rem,2.85vw,2.6rem)] leading-[1.12]"
              >
                {config.headline}
              </h1>

              <a
                href="#reviews"
                className="mt-3 inline-flex flex-wrap items-center gap-3 no-underline hover:no-underline"
              >
                <span className="text-xl leading-none text-[var(--gold)]" aria-hidden="true">
                  ★★★★★
                </span>
                <span className="rounded-md bg-[rgba(184,149,86,.18)] px-2.5 py-1 font-sans text-xs font-semibold tracking-wide text-[var(--plum)]">
                  {config.reviewSummaryLabel}
                </span>
              </a>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {config.subline}
              </p>

              <ul className="mt-4 flex flex-col gap-2 pl-0.5">
                {config.bullets.map((text, idx) => {
                  const Icon = idx === 0 ? IconDroplets : idx === 1 ? IconFeather : IconShieldCheck;
                  return (
                    <li
                      key={text}
                      className="buudy-display flex items-center gap-2.5 text-sm sm:text-base leading-snug text-[var(--plum)]"
                    >
                      <Icon size={17} stroke={1.7} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
                      <span>{text}</span>
                    </li>
                  );
                })}
              </ul>

              <BathBuyBox />
              <BathDetailsAccordion config={config} />
            </div>
          </div>
        </section>

        {/* SECTION 2: Signals Row */}
        {product.productSignals && product.productSignals.length > 0 && (
          <ProductSignalsRow signals={product.productSignals} />
        )}

        {/* SECTION 3: Product in Details (Selfnamed-style Card Carousel in Buudy Theme) */}
        <section className="buudy-section bg-white py-12 md:py-20">
          <div className="buudy-wrap">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="buudy-mono text-[var(--gold)]">Formula Breakdown &amp; Key Attributes</p>
                <h2 className="buudy-display mt-2 text-3xl text-[var(--plum)] sm:text-4xl lg:text-[2.6rem]">
                  Product in <em className="buudy-italic">details</em>.
                </h2>
              </div>
              <div className="flex items-center gap-2 self-end md:self-auto">
                <button
                  type="button"
                  aria-label="Previous detail card"
                  onClick={() => scrollCarousel("left")}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--cream)] text-[var(--plum)] transition hover:bg-[var(--plum)] hover:text-[var(--cream)]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next detail card"
                  onClick={() => scrollCarousel("right")}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--cream)] text-[var(--plum)] transition hover:bg-[var(--plum)] hover:text-[var(--cream)]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 scrollbar-none md:mx-0 md:gap-5 md:px-0"
            >
              {config.detailCards.map((card) => {
                const surface =
                  card.tone === "plum"
                    ? "border-[var(--plum)] bg-[var(--plum)] text-[var(--cream)]"
                    : card.tone === "gold"
                      ? "border-[var(--gold)]/60 bg-[#f6ede2] text-[var(--plum)]"
                      : card.tone === "soft"
                        ? "border-[var(--border)] bg-[var(--card)] text-[var(--plum)]"
                        : "border-[var(--border)] bg-[var(--cream)] text-[var(--plum)]";
                const muted =
                  card.tone === "plum" ? "text-[rgba(247,241,232,0.8)]" : "text-[var(--muted)]";
                const eyebrowColor =
                  card.tone === "plum" ? "text-[#f3dca8]" : "text-[var(--gold)]";

                return (
                  <article
                    key={card.num}
                    className={`flex w-[265px] shrink-0 snap-start flex-col justify-between rounded-[22px] border p-6 sm:w-[295px] ${surface}`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em]">
                        <span className={eyebrowColor}>{card.eyebrow}</span>
                        <span className={muted}>{card.num}</span>
                      </div>
                      <p className="buudy-display mt-7 text-4xl sm:text-5xl font-semibold leading-none">
                        {card.stat}
                      </p>
                      <h3 className="buudy-display mt-4 text-xl leading-snug">{card.title}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{card.copy}</p>
                    </div>
                    <div className="mt-6 border-t border-current/15 pt-3 text-[11px] font-semibold">
                      {card.href ? (
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-1.5 underline underline-offset-4"
                        >
                          {card.foot}
                          <ArrowRight size={13} />
                        </Link>
                      ) : (
                        <span className={muted}>{card.foot}</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: Inside the Formula & Sensory Profile */}
        <section className="buudy-section bg-[var(--cream)] py-12 md:py-20">
          <div className="buudy-wrap grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-square w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-white">
              <Image
                src={config.formulaImage}
                alt={config.formulaImageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <p className="buudy-mono text-[var(--gold)]">{config.formulaEyebrow}</p>
              <h2 className="buudy-display mt-2 text-3xl text-[var(--plum)] sm:text-4xl">
                {config.formulaTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {config.formulaCopy}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {config.keyActives.map((act) => (
                  <div
                    key={act.name}
                    className="rounded-2xl border border-[var(--border)] bg-white p-4"
                  >
                    <p className="buudy-display text-2xl font-semibold text-[var(--plum)]">
                      {act.tag}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[var(--plum)]">{act.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                      {act.role}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 rounded-2xl border border-[var(--border)] bg-white p-5">
                <div>
                  <div className="flex justify-between text-xs font-bold text-[var(--plum)]">
                    <span>Texture</span>
                    <span className="text-[var(--gold)]">{config.textureLabel}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-[var(--cream)]">
                    <div
                      className="h-2 rounded-full bg-[var(--plum)]"
                      style={{ width: `${config.texturePercent}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    <span>Light</span>
                    <span>Rich</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-[var(--plum)]">
                    <span>Finish</span>
                    <span className="text-[var(--gold)]">{config.finishLabel}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-[var(--cream)]">
                    <div
                      className="h-2 rounded-full bg-[var(--gold)]"
                      style={{ width: `${config.finishPercent}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    <span>Weightless</span>
                    <span>{config.finishEndLabel}</span>
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                  <strong className="text-[var(--plum)]">Aroma Profile:</strong> {config.aromaLabel}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {config.supportingIngredients.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--plum)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: 3-Step Shower Ritual + Showerhead Pairing */}
        <section className="buudy-section bg-white py-12 md:py-20">
          <div className="buudy-wrap">
            <div className="mx-auto max-w-2xl text-center">
              <p className="buudy-mono text-[var(--gold)]">Daily Shower Ritual</p>
              <h2 className="buudy-display mt-2 text-3xl text-[var(--plum)] sm:text-4xl md:text-5xl">
                Three simple steps to <em className="buudy-italic">calmer skin &amp; scalp</em>.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {config.ritualSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
                >
                  <span className="buudy-mono text-xs font-bold text-[var(--gold)]">
                    STEP {s.step}
                  </span>
                  <h3 className="buudy-display mt-2 text-2xl text-[var(--plum)]">{s.title}</h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                    {s.copy}
                  </p>
                </div>
              ))}
            </div>

            {/* Pair Together Strip (Buudy Filtered Showerhead) */}
            <div className="mt-10 grid items-center gap-6 rounded-3xl border border-[var(--border)] bg-[var(--cream)] p-6 md:grid-cols-[200px_1fr_auto] md:p-8">
              <div className="relative mx-auto aspect-square w-full max-w-[180px] overflow-hidden rounded-2xl bg-white">
                <Image
                  src={config.pairNote.image}
                  alt={config.pairNote.imageAlt}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <p className="buudy-mono text-[var(--gold)]">{config.pairNote.eyebrow}</p>
                <h3 className="buudy-display mt-1 text-2xl text-[var(--plum)] md:text-3xl">
                  {config.pairNote.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                  {config.pairNote.copy}
                </p>
              </div>
              <div className="text-center md:text-right">
                <Link
                  href={config.pairNote.href}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--plum)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--cream)] transition hover:bg-[var(--plum-soft)]"
                >
                  {config.pairNote.ctaLabel}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Standards Row */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: IconLeaf, title: "98% Natural Origin", desc: "Clean plant-derived cleansing base" },
                { icon: IconAward, title: "ECOCERT COSMOS Natural", desc: "Independently certified formula" },
                { icon: IconCertificate, title: "Made in Latvia, EU", desc: "ISO 22716:2007 GMP facility" },
                { icon: IconRecycle, title: "Recyclable Packaging", desc: "HDPE #2 bottle & PP #5 pump" },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--cream)]/60 p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--gold)] border border-[var(--border)]">
                    <Icon size={18} stroke={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[var(--plum)]">{title}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: STRICTLY TEXT-ONLY REVIEWS */}
        <ProductReviewsSection productHandle={product.slug} className="py-12 md:py-16" />

        {/* SECTION 7: FAQ */}
        <FAQSection faqs={product.faqs} className="py-12 md:py-16" />

        {/* Sticky Floating Add to Cart */}
        <StickyAddToCart product={selectedProduct} />
      </article>
    </BathOfferContext.Provider>
  );
}
