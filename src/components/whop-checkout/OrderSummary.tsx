"use client";
import { useEffect, useState } from "react";
import { currencyToggle } from "@/lib/whop-checkout/currency-pick";
import { BundleContents, MASK_BUNDLE_PLAN } from "./BundleContents";
import { MASK_GALLERY_FIRST_IMAGE } from "@/lib/whop-checkout/media";
import {
	promoAwaitingNote,
	taxNote,
	taxRow,
} from "@/lib/whop-checkout/messages";
import {
	amountDue,
	inQuoteCurrency,
	money,
	type Order,
	type PromoAwaiting,
	type Quote,
	quotedLinePrice,
	shownMoney,
	struckPrice,
	struckSavings,
} from "@/lib/whop-checkout/order";

function TagIcon() {
	return (
		<svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
			<path
				d="M1.5 7.2V2.5a1 1 0 0 1 1-1h4.7a1 1 0 0 1 .7.3l6.3 6.3a1 1 0 0 1 0 1.4l-4.7 4.7a1 1 0 0 1-1.4 0L1.8 7.9a1 1 0 0 1-.3-.7Z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.3"
			/>
			<circle cx="4.8" cy="4.8" r="1" fill="currentColor" />
		</svg>
	);
}

function StarMini() {
	return (
		<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M12 2.4l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 16.96l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.4z" />
		</svg>
	);
}

const SHOWERHEAD_ONETIME_PLAN = "plan_woiesAARodl7d";
const SHOWERHEAD_SUB_45_PLAN = "plan_nEUTP2eVP3iWt";
const SHOWERHEAD_SUB_90_PLAN = "plan_0gJHJ80KLWzXL";
const FILTER_1X_PLAN = "plan_yoBHvrPDhtwYe";
const FILTER_3PACK_PLAN = "plan_pZObIwZVGQK4f";
const FILTER_SUB_45_PLAN = "plan_Kn5vGWxL9ErQM";
const FILTER_SUB_90_PLAN = "plan_CPy1iswohfHXl";
const SHAMPOO_ONETIME_PLAN = "plan_U7AXQ9czu3sYB";
const SHAMPOO_SUB_30_PLAN = "plan_3c2T0U86BVNqw";
const CLEANSER_ONETIME_PLAN = "plan_EwLcv6iEqWN0j";
const CLEANSER_SUB_30_PLAN = "plan_InrFKtfUqWFyh";

function summaryLineImage(planId: string | null, title: string, fallback: string): string {
	if (planId === MASK_BUNDLE_PLAN) return MASK_GALLERY_FIRST_IMAGE;
	if (planId === "plan_l0AqhpIR9dKJj") return "/images/products/buudy-ipl/hero.png";
	if (
		planId === SHOWERHEAD_ONETIME_PLAN ||
		planId === SHOWERHEAD_SUB_45_PLAN ||
		planId === SHOWERHEAD_SUB_90_PLAN
	) {
		return "https://www.buudy.co.uk/images/products/buudy-shower-head/01-showerhead-gallery-hero.webp";
	}
	if (planId === FILTER_3PACK_PLAN) {
		return "/images/products/buudy-replacement-filter/05-filter-3pack-bundle.webp";
	}
	if (
		planId === FILTER_1X_PLAN ||
		planId === FILTER_SUB_45_PLAN ||
		planId === FILTER_SUB_90_PLAN
	) {
		return "/images/products/buudy-replacement-filter/04-filter-angle.webp";
	}
	if (planId === SHAMPOO_ONETIME_PLAN || planId === SHAMPOO_SUB_30_PLAN) {
		return "/images/products/buudy-sensitive-scalp-shampoo/buudy-sensitive-scalp-shampoo-plum-hand-hold-alt-uk.webp";
	}
	if (planId === CLEANSER_ONETIME_PLAN || planId === CLEANSER_SUB_30_PLAN) {
		return "/images/products/buudy-sensitive-skin-face-body-cleanser/buudy-sensitive-skin-face-body-cleanser-hero-plum-plinth-uk.webp";
	}
	if (planId === "plan_j074lrPIrDe34") {
		return "https://www.buudy.co.uk/images/products/buudy-serum/buudy-hyaluronic-campaign-pair-4k.webp";
	}
	if (planId === "plan_QnRz8CSLzBOhH") {
		return "https://www.buudy.co.uk/images/products/buudy-red-torch/01-buudy-red-light-therapy-torch-main.webp";
	}
	const lower = title.toLowerCase();
	if (lower.includes("3-pack")) {
		return "/images/products/buudy-replacement-filter/05-filter-3pack-bundle.webp";
	}
	if (lower.includes("replacement filter") || lower.includes("filter subscription")) {
		return "/images/products/buudy-replacement-filter/04-filter-angle.webp";
	}
	if (lower.includes("shower")) {
		return "https://www.buudy.co.uk/images/products/buudy-shower-head/01-showerhead-gallery-hero.webp";
	}
	if (lower.includes("shampoo")) {
		return "/images/products/buudy-sensitive-scalp-shampoo/buudy-sensitive-scalp-shampoo-plum-hand-hold-alt-uk.webp";
	}
	if (lower.includes("face & body") || lower.includes("body cleanser") || lower.includes("sensitive skin")) {
		return "/images/products/buudy-sensitive-skin-face-body-cleanser/buudy-sensitive-skin-face-body-cleanser-hero-plum-plinth-uk.webp";
	}
	if (lower.includes("serum")) {
		return "https://www.buudy.co.uk/images/products/buudy-serum/buudy-hyaluronic-campaign-pair-4k.webp";
	}
	return fallback;
}

export function subscriptionPlanInfo(
	planId: string | null | undefined,
): { days: 30 | 45 | 90; refillGbp: number; isStarterBundle: boolean } | null {
	if (planId === SHOWERHEAD_SUB_45_PLAN) {
		return { days: 45, refillGbp: 35, isStarterBundle: true };
	}
	if (planId === SHOWERHEAD_SUB_90_PLAN) {
		return { days: 90, refillGbp: 35, isStarterBundle: true };
	}
	if (planId === FILTER_SUB_45_PLAN) {
		return { days: 45, refillGbp: 35, isStarterBundle: false };
	}
	if (planId === FILTER_SUB_90_PLAN) {
		return { days: 90, refillGbp: 35, isStarterBundle: false };
	}
	if (planId === SHAMPOO_SUB_30_PLAN || planId === CLEANSER_SUB_30_PLAN) {
		return { days: 30, refillGbp: 49, isStarterBundle: false };
	}
	return null;
}

function summaryLineSubtitle(planId: string | null, fallback: string): string {
	if (planId === MASK_BUNDLE_PLAN) return "Cleopatra Edition · Face & Neck Coverage";
	if (planId === SHOWERHEAD_ONETIME_PLAN) {
		return "25-Stage Filter · +3 Free New Year Gifts (£243 value)";
	}
	if (planId === SHOWERHEAD_SUB_45_PLAN) {
		return "Filter Subscription · +1 Extra Filter & Shampoo FREE";
	}
	if (planId === SHOWERHEAD_SUB_90_PLAN) {
		return "Filter Subscription · +1 Extra Filter & Shampoo FREE";
	}
	if (planId === FILTER_1X_PLAN) {
		return "1x White 25-Stage Replacement Cartridge (3 Months)";
	}
	if (planId === FILTER_3PACK_PLAN) {
		return "3-Pack White Replacement Cartridges (9 Months Supply)";
	}
	if (planId === FILTER_SUB_45_PLAN) {
		return "Auto-delivered Replacement Filter Cartridge";
	}
	if (planId === FILTER_SUB_90_PLAN) {
		return "Auto-delivered Replacement Filter Cartridge";
	}
	if (planId === SHAMPOO_SUB_30_PLAN) {
		return "Monthly Refill Subscription · 400 ml / 13.53 fl oz";
	}
	if (planId === SHAMPOO_ONETIME_PLAN) {
		return "One-Time Purchase · 400 ml / 13.53 fl oz";
	}
	if (planId === CLEANSER_SUB_30_PLAN) {
		return "Monthly Refill Subscription · 390 ml / 13.19 fl oz";
	}
	if (planId === CLEANSER_ONETIME_PLAN) {
		return "One-Time Purchase · 390 ml / 13.19 fl oz";
	}
	return fallback;
}

function Thumb(props: { image: string; title: string; quantity: number }) {
	return (
		<div className="ck-thumb-wrap">
			{props.image ? (
				<img className="ck-thumb" src={props.image} alt={props.title} />
			) : (
				<div className="ck-thumb ck-thumb-empty" aria-hidden="true" />
			)}
			<span className="ck-badge">{props.quantity}</span>
		</div>
	);
}

export type PromoControls = {
	visible: boolean;
	applied: string | null;
	awaiting: PromoAwaiting | null;
	draft: string;
	pending: boolean;
	error: string | null;
	onDraftChange: (value: string) => void;
	onApply: () => void;
	onRemove: () => void;
};

export type CurrencyControls = {
	options: string[];
	pending: boolean;
	error: string | null;
	onPick: (code: string) => void;
};

export function PromoCode(props: { promo: PromoControls }) {
	const { promo } = props;
	const [open, setOpen] = useState(
		() => Boolean(promo.applied || promo.error || promo.draft.trim()),
	);
	if (!promo.visible) return null;

	if (promo.applied) {
		return (
			<div className="ck-promo">
				<div className="ck-promo-applied">
					<span className="ck-promo-chip">
						<TagIcon />
						{promo.applied.toUpperCase() === "BUUDYBF20" ||
						promo.applied.toUpperCase() === "BUUDY10BLACKFRIDAY10" ||
						promo.applied.toUpperCase() === "NEWYEAR20"
      ? "BUUDY10 + NEWYEAR10"
      : promo.applied.toUpperCase() === "HOLIDAY20"
							? "BUUDY10 + CHRISTMAS10"
							: promo.applied}
					</span>
					<button
						className="ck-link-button ck-promo-remove"
						type="button"
						disabled={promo.pending}
						onClick={promo.onRemove}
					>
						Remove
					</button>
				</div>
				{promo.error ? <p className="ck-promo-error">{promo.error}</p> : null}
			</div>
		);
	}

	if (!open && !promo.error && !promo.draft.trim()) {
		return (
			<div className="ck-promo ck-promo-collapsed">
				<button
					type="button"
					className="ck-promo-toggle"
					aria-expanded={false}
					onClick={() => setOpen(true)}
				>
					<span className="ck-promo-toggle-label">
						<TagIcon />
						Have a discount or gift code?
					</span>
					<svg
						className="ck-promo-chevron"
						width="14"
						height="14"
						viewBox="0 0 16 16"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.8"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M4 6l4 4 4-4" />
					</svg>
				</button>
			</div>
		);
	}

	return (
		<div className="ck-promo">
			<button
				type="button"
				className="ck-promo-toggle ck-promo-toggle-open"
				aria-expanded={true}
				onClick={() => setOpen(false)}
			>
				<span className="ck-promo-toggle-label">
					<TagIcon />
					Have a discount or gift code?
				</span>
				<svg
					className="ck-promo-chevron ck-promo-chevron-open"
					width="14"
					height="14"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M4 6l4 4 4-4" />
				</svg>
			</button>
			<form
				className="ck-promo-form"
				onSubmit={(event) => {
					event.preventDefault();
					promo.onApply();
				}}
			>
				<input
					className="ck-input"
					placeholder="Discount or gift code"
					aria-label="Discount or gift code"
					value={promo.draft}
					onChange={(event) => promo.onDraftChange(event.target.value)}
				/>
				<button
					className="ck-promo-apply"
					type="submit"
					disabled={promo.pending || !promo.draft.trim()}
				>
					Apply
				</button>
			</form>
			{promo.error ? <p className="ck-promo-error">{promo.error}</p> : null}
		</div>
	);
}

const BEFORE_AFTER_TESTIMONIALS = [
	{
		image:
			"/imported/85326eec2633-buudy-7-colour-led-mask-before-after-calms-redness-rosacea-uk.webp",
		alt: "Buudy 7 Colour LED Mask before and after results for facial redness",
		badgeAfter: "Week 3",
		concern: "Redness & Sensitivity",
		quote:
			"My before and after shocked me. Facial redness and stubborn breakouts cleared up within 3 weeks!",
		author: "Sarah M.",
	},
	{
		image:
			"/imported/909f2475ee68-buudy-7-colour-led-mask-before-after-anti-ageing-eye-wrinkles-uk.webp",
		alt: "Buudy 7 Colour LED Mask before and after anti-ageing eye-area results",
		badgeAfter: "Week 4",
		concern: "Fine Lines & Eye Area",
		quote:
			"The fine lines around my eyes softened noticeably in a month. Feels firmer and so easy after cleansing.",
		author: "Claire H.",
	},
	{
		image:
			"/imported/b13517906eee-buudy-7-colour-led-mask-before-after-cystic-acne-jawline-uk.webp",
		alt: "Buudy 7 Colour LED Mask before and after jawline breakout results",
		badgeAfter: "Week 3",
		concern: "Jawline Breakouts",
		quote:
			"Struggled with persistent jawline breakouts for years — after 3 weeks my skin finally looks calm and clear.",
		author: "Hannah R.",
	},
	{
		image:
			"/imported/3076ee70af9e-buudy-7-colour-led-mask-before-after-dark-spots-pigmentation-uk.webp",
		alt: "Buudy 7 Colour LED Mask before and after pigmentation results",
		badgeAfter: "Week 4",
		concern: "Dark Spots & Pigmentation",
		quote:
			"Sun spots across my cheeks faded steadily over 4 weeks without harsh creams. My complexion looks so bright.",
		author: "Rachel D.",
	},
	{
		image:
			"/imported/fd0327957174-buudy-7-colour-led-mask-before-after-blemish-clarity-radiance-uk.webp",
		alt: "Buudy 7 Colour LED Mask before and after blemish clarity results",
		badgeAfter: "Week 3",
		concern: "Blemish Marks & Glow",
		quote:
			"Post-blemish marks faded fast and my skin has a healthy morning radiance I never thought I could get at home.",
		author: "Maya K.",
	},
	{
		image:
			"/imported/2ee1484e119c-buudy-7-colour-led-mask-before-after-evens-skin-tone-smoothing-uk.webp",
		alt: "Buudy 7 Colour LED Mask before and after skin tone smoothing results",
		badgeAfter: "Week 4",
		concern: "Tone & Texture Smoothing",
		quote:
			"My uneven skin tone and cheek texture smoothed out within a month of relaxing 10-minute sessions.",
		author: "Louise T.",
	},
];

function BeforeAfterCarousel() {
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(false);

	useEffect(() => {
		if (paused) return;
		const id = window.setInterval(() => {
			setIndex((prev) => (prev + 1) % BEFORE_AFTER_TESTIMONIALS.length);
		}, 4800);
		return () => window.clearInterval(id);
	}, [paused]);

	const active = BEFORE_AFTER_TESTIMONIALS[index];

	return (
		<div
			className="ck-ba-card"
			aria-label="Verified customer transformations"
			aria-live="off"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
			onFocusCapture={() => setPaused(true)}
			onBlurCapture={() => setPaused(false)}
		>
			<h3 className="ck-ba-title">
				<svg
					width="14"
					height="14"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#AD8F50"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
				</svg>
				<span>You&rsquo;re one step away from clear, radiant skin</span>
			</h3>

			<div className="ck-ba-photo-wrap">
				{BEFORE_AFTER_TESTIMONIALS.map((item, i) => (
					<img
						key={item.image}
						className={`ck-ba-photo${i === index ? " ck-ba-photo-active" : ""}`}
						src={item.image}
						alt={item.alt}
						loading="eager"
						decoding={i === 0 ? "sync" : "async"}
					/>
				))}
				<span className="ck-ba-badge ck-ba-badge-day1">Day 1</span>
				<span className="ck-ba-badge ck-ba-badge-week3">
					{active.badgeAfter}
				</span>
			</div>

			<div className="ck-ba-stars-row">
				<div className="ck-ba-stars" aria-hidden="true">
					<StarMini />
					<StarMini />
					<StarMini />
					<StarMini />
					<StarMini />
				</div>
				<span className="ck-ba-concern">{active.concern}</span>
			</div>

			<p className="ck-ba-quote">&ldquo;{active.quote}&rdquo;</p>

			<div className="ck-ba-bottom">
				<div className="ck-ba-author">
					<span>{active.author}</span>
					<span aria-hidden="true">·</span>
					<span className="ck-ba-verified">
						<svg
							width="13"
							height="13"
							viewBox="0 0 20 20"
							fill="#0F6B43"
							aria-hidden="true"
						>
							<path
								fillRule="evenodd"
								d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clipRule="evenodd"
							/>
						</svg>
						Verified UK Buyer
					</span>
				</div>
				<div className="ck-ba-dots" role="tablist" aria-label="Customer results">
					{BEFORE_AFTER_TESTIMONIALS.map((item, i) => (
						<button
							key={item.author}
							type="button"
							role="tab"
							aria-selected={i === index}
							aria-label={`View result from ${item.author}`}
							className={`ck-ba-dot${i === index ? " ck-ba-dot-active" : ""}`}
							onClick={() => setIndex(i)}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

export function OrderSummary(props: {
	order: Order;
	quote: Quote | null;
	promo: PromoControls;
	currencies?: CurrencyControls | null;
}) {
	const { order, quote } = props;
	const shown = shownMoney(order, quote);
	const lines = order.lines.map((line) => {
		const struck = struckPrice(line);
		return {
			...line,
			price: quotedLinePrice(order, quote, line),
			originalPrice:
				struck === undefined
					? undefined
					: (inQuoteCurrency(struck, order, quote) ?? undefined),
		};
	});
	const hasMaskBundle = lines.some((line) => line.planId === MASK_BUNDLE_PLAN);
	const subLines = lines
		.map((line) => ({ line, sub: subscriptionPlanInfo(line.planId) }))
		.filter((entry): entry is { line: (typeof lines)[number]; sub: NonNullable<ReturnType<typeof subscriptionPlanInfo>> } => Boolean(entry.sub));
	const hasSubscription = subLines.length > 0;
	const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
	const subtotal =
		quote?.subtotal ?? lines.reduce((sum, line) => sum + (line.price ?? 0), 0);
	const discount = quote?.discount ?? 0;
	const total = amountDue(order, quote).amount;
	const discountLabel = quote?.promoCode
		? quote.promoCode.toUpperCase() === "BUUDYBF20" ||
			quote.promoCode.toUpperCase() === "BUUDY10BLACKFRIDAY10" ||
			quote.promoCode.toUpperCase() === "NEWYEAR20"
      ? "Discount (BUUDY10 + NEWYEAR10)"
      : quote.promoCode.toUpperCase() === "HOLIDAY20"
			? "Discount (BUUDY10 + CHRISTMAS10)"
			: `Discount (${quote.promoCode})`
		: "Discount";
	const tax = taxRow(quote);
	const note = taxNote(quote);
	const savings = struckSavings(order, quote) - discount;
	const toggle = props.currencies
		? currencyToggle(quote, props.currencies.options, props.currencies)
		: null;
	const switching = props.currencies?.pending ?? false;

	return (
		<div className="ck-summary ck-fade-in">
			<div className="ck-summary-card">
				<div className="ck-summary-head">
					<h2 className="ck-summary-title">Order Summary</h2>
					<span className="ck-summary-count">
						{itemCount} {itemCount === 1 ? "item" : "items"}
						{hasMaskBundle ? " + 3 gifts" : ""}
					</span>
				</div>

				{lines.map((line, index) => (
					<div key={`${line.title}-${index}`}>
						<div className="ck-line">
							<Thumb
								image={summaryLineImage(line.planId, line.title, line.image)}
								title={line.title}
								quantity={line.quantity}
							/>
							<div className="ck-line-body">
								<p className="ck-line-title">{line.title}</p>
								<p className="ck-line-subtitle">
									{summaryLineSubtitle(line.planId, line.subtitle)}
								</p>
								{(() => {
									const sub = subscriptionPlanInfo(line.planId);
									if (!sub) return null;
									return (
										<div className="ck-sub-meta">
											<span className="ck-sub-pill">
												<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
													<path d="M21 12a9 9 0 1 1-2.64-6.36" />
													<path d="M21 3v6h-6" />
												</svg>
												{sub.days}-day subscription
											</span>
											<p className="ck-sub-schedule">
												{sub.isStarterBundle ? (
													<>
														{lines.length === 1 ? `First payment ${money(total, shown)}, then ` : "Filter refills cost "}<strong>£{sub.refillGbp.toFixed(2)}</strong> every {sub.days} days
													</>
												) : (
													<>
														Auto-renews at <strong>£{sub.refillGbp.toFixed(2)}</strong> every {sub.days} days
													</>
												)}
											</p>
											<p className="ck-sub-note">Note: Pause or cancel anytime</p>
										</div>
									);
								})()}
							</div>
							<div className="ck-line-prices">
								{line.originalPrice !== undefined ? (
									<p className="ck-line-original">
										{money(line.originalPrice, shown)}
									</p>
								) : null}
								{line.price === null ? null : (
									<p className="ck-line-price">{money(line.price, shown)}</p>
								)}
							</div>
						</div>
						<BundleContents planId={line.planId} />
					</div>
				))}

				<PromoCode promo={props.promo} />

				<div className="ck-totals">
					<div className="ck-total-row">
						<span>
							Subtotal · {itemCount} item{itemCount === 1 ? "" : "s"}
						</span>
						<span>{money(subtotal, shown)}</span>
					</div>
					{discount < 0 ? (
						<div className="ck-total-row ck-total-discount">
							<span>{discountLabel}</span>
							<span>{money(discount, shown)}</span>
						</div>
					) : null}
					<div className="ck-total-row">
						<span>Fast Free Delivery</span>
						<span className="ck-total-free">FREE</span>
					</div>
					{tax ? (
						<div className="ck-total-row">
							<span>{tax.label}</span>
							<span>{tax.figure}</span>
						</div>
					) : null}
					<div className="ck-grand">
						<span>Total</span>
						<span
							className="ck-grand-amount"
							aria-live="polite"
							aria-busy={switching || undefined}
						>
							{money(total, shown)}
						</span>
					</div>
					{toggle ? (
						<button
							className="ck-currency-toggle"
							type="button"
							disabled={toggle.disabled}
							onClick={toggle.pick}
						>
							{toggle.label}
						</button>
					) : null}
					{props.currencies?.error ? (
						<p className="ck-promo-error">{props.currencies.error}</p>
					) : null}
					{savings > 0 ? (
						<div className="ck-savings">
							<span className="ck-savings-label">
								<TagIcon />
								TOTAL SAVINGS TODAY
							</span>
							<span>{money(savings, shown)}</span>
						</div>
					) : null}
					{hasSubscription ? (
						<div className="ck-payment-summary" aria-label="Recurring payment summary">
							<p className="ck-payment-summary-title">
								Payment Summary <span className="ck-payment-summary-sub">(Subscription Terms)</span>
							</p>
							<p className="ck-payment-summary-row">
								<span>Today&rsquo;s charge</span>
								<strong>{money(total, shown)}</strong>
							</p>
							{subLines.map(({ line, sub }, idx) => (
								<p className="ck-payment-summary-row" key={`${line.planId ?? idx}`}>
									<span>Then every {sub.days} days</span>
									<strong>£{sub.refillGbp.toFixed(2)}</strong>
								</p>
							))}
							<p className="ck-payment-summary-foot">
								First {subLines[0]!.sub.days === 30 ? "refill" : "filter refill"} bills {subLines[0]!.sub.days} days from today · Free tracked delivery · Pause or cancel anytime via support@buudy.co.uk.
							</p>
						</div>
					) : null}
					{note ? <p className="ck-tax">{note}</p> : null}
				</div>
			</div>

			{hasMaskBundle ? <BeforeAfterCarousel /> : null}
		</div>
	);
}
