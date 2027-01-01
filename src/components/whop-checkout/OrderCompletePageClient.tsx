"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { onCartUnreadable, useCartStore } from "@/lib/whop-checkout/cart-bridge";
import {
	attemptPageFor,
	cartOrder,
	settleOrderPage,
	visibleFor,
} from "@/lib/whop-checkout/charge-attempt";
import {
	checkOrderAgain,
	isPaymentCheck,
	isPaymentMissing,
	landPaymentCheck,
	orderInView,
	type PaymentCheck,
	type PaymentChecked,
	type PaymentMissing,
} from "@/lib/whop-checkout/order-complete-checks";
import {
	type PaymentOutcome,
	type PaymentState,
	paymentOutcome,
	stillDeciding,
} from "@/lib/whop-checkout/payment-state";
import {
	storeLocks,
	storeStorage,
	tabStorage,
} from "@/lib/whop-checkout/environment";
import { documentVisibility } from "@/lib/whop-checkout/use-page-visibility";
import { declinedNote } from "@/lib/whop-checkout/messages";
import {
	type Amount,
	money,
	type OrderItem,
} from "@/lib/whop-checkout/order";
import { readPaymentState } from "@/lib/whop-checkout/order.functions";
import {
	ORDER_PARAM,
	RETURN_TOKEN_PARAM,
} from "@/lib/whop-checkout/shared";
import { MASK_GALLERY_FIRST_IMAGE } from "@/lib/whop-checkout/media";

const MASK_BUNDLE_PLAN = "plan_IY6bXASo3Gh15";
const TORCH_PLAN = "plan_QnRz8CSLzBOhH";
const SHOWERHEAD_PLANS = new Set([
	"plan_woiesAARodl7d",
	"plan_nEUTP2eVP3iWt",
	"plan_0gJHJ80KLWzXL",
]);
const FILTER_1X_PLAN = "plan_yoBHvrPDhtwYe";
const FILTER_3PACK_PLAN = "plan_pZObIwZVGQK4f";
const FILTER_SUB_45_PLAN = "plan_Kn5vGWxL9ErQM";
const FILTER_SUB_90_PLAN = "plan_CPy1iswohfHXl";
const SHAMPOO_ONETIME_PLAN = "plan_U7AXQ9czu3sYB";
const SHAMPOO_SUB_30_PLAN = "plan_3c2T0U86BVNqw";
const CLEANSER_ONETIME_PLAN = "plan_EwLcv6iEqWN0j";
const CLEANSER_SUB_30_PLAN = "plan_InrFKtfUqWFyh";
const SERUM_PLAN = "plan_j074lrPIrDe34";

const WHOP_SUPPORT_URL = "https://whop.com/joined/buudy-526b/support/";
const EBOOK_COVER_URL =
	"https://www.buudy.co.uk/media/products/buudy-led-mask/images/free_guide-v2.webp";
const APP_PROMO_URL =
	"https://www.buudy.co.uk/media/products/buudy-led-mask/images/ChatGPT%20Image%20May%2031%2C%202026%2C%2011_35_03%20PM%20(2).png";

const BUNDLE_GIFTS = [
	{
		name: "Buudy LED Red Light Torch",
		subtitle: "Near-infrared targeted booster",
		value: "£70.00",
		image:
			"https://www.buudy.co.uk/images/products/buudy-red-torch/01-buudy-red-light-therapy-torch-main.webp",
	},
	{
		name: "Premium Hard-Shell Travel Case",
		subtitle: "Protective velvet-lined storage case",
		value: "£39.00",
		image:
			"https://www.buudy.co.uk/media/products/buudy-led-mask/images/ChatGPT%20Image%20May%2031%2C%202026%2C%2011_53_13%20PM.png",
	},
	{
		name: "Skincare Masterclass E-Book",
		subtitle: "Guided 12-week light therapy protocol",
		value: "£19.00",
		image: EBOOK_COVER_URL,
	},
] as const;

const STORE = {
	brandColor: "#2E102F",
	goldColor: "#AD8F50",
	goldLight: "#E5BF81",
	pageBackground: "#FAF7F2",
	surfaceCream: "#FAF5EE",
	wordmark: {
		src: "/images/buudy-logo-preview.png",
		alt: "Buudy.",
	},
	support: { label: "Priority Support", href: WHOP_SUPPORT_URL },
	contactPage: { label: "Contact Us", href: "/pages/contact-us" },
	continueShopping: { label: "Continue shopping", href: "/" },
};

export type OrderLine = {
	planId: string;
	label: string;
	subtitle: string;
	quantity: number;
	subtotal: Amount | null;
};

export type Order = {
	paymentId: string;
	state: PaymentState;
	lines: OrderLine[];
	items: OrderItem[];
	total: Amount | null;
	maskedEmail: string | null;
	shipping: { name: string | null; place: string | null } | null;
	paidWith: string | null;
	paidAt: string | null;
	discount: Amount | null;
	tax: Amount | null;
};

function productThumbnailFor(planId: string, label: string): string {
	if (planId === MASK_BUNDLE_PLAN) return MASK_GALLERY_FIRST_IMAGE;
	if (planId === TORCH_PLAN) {
		return "https://www.buudy.co.uk/images/products/buudy-red-torch/01-buudy-red-light-therapy-torch-main.webp";
	}
	if (SHOWERHEAD_PLANS.has(planId)) {
		return "https://www.buudy.co.uk/images/products/buudy-shower-head/01-showerhead-gallery-hero.webp";
	}
	if (planId === FILTER_3PACK_PLAN) {
		return "/images/products/buudy-replacement-filter/05-filter-3pack-bundle.webp";
	}
	if (planId === FILTER_1X_PLAN || planId === FILTER_SUB_45_PLAN || planId === FILTER_SUB_90_PLAN) {
		return "/images/products/buudy-replacement-filter/04-filter-angle.webp";
	}
	if (planId === SHAMPOO_ONETIME_PLAN || planId === SHAMPOO_SUB_30_PLAN) {
		return "/images/products/buudy-sensitive-scalp-shampoo/buudy-sensitive-scalp-shampoo-plum-hand-hold-alt-uk.webp";
	}
	if (planId === CLEANSER_ONETIME_PLAN || planId === CLEANSER_SUB_30_PLAN) {
		return "/images/products/buudy-sensitive-skin-face-body-cleanser/buudy-sensitive-skin-face-body-cleanser-hero-plum-plinth-uk.webp";
	}
	if (planId === SERUM_PLAN) {
		return "https://www.buudy.co.uk/images/products/buudy-serum/buudy-hyaluronic-campaign-pair-4k.webp";
	}
	const lower = label.toLowerCase();
	if (planId === "plan_l0AqhpIR9dKJj") return "/images/products/buudy-ipl/hero.png";
	if (lower.includes("3-pack")) {
		return "/images/products/buudy-replacement-filter/05-filter-3pack-bundle.webp";
	}
	if (lower.includes("replacement filter") || lower.includes("filter")) {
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
	if (lower.includes("serum") || lower.includes("hyaluronic")) {
		return "https://www.buudy.co.uk/images/products/buudy-serum/buudy-hyaluronic-campaign-pair-4k.webp";
	}
	if (lower.includes("torch")) {
		return "https://www.buudy.co.uk/images/products/buudy-red-torch/01-buudy-red-light-therapy-torch-main.webp";
	}
	if (lower.includes("gift")) {
		return "https://www.buudy.co.uk/images/products/buudy-gift-card/buudy-gift-card-with-gold-ribbon.webp";
	}
	if (lower.includes("protection")) {
		return "https://www.buudy.co.uk/images/products/buudy-package-protection/buudy-package-protection.webp";
	}
	if (lower.includes("ebook") || lower.includes("e-book") || lower.includes("guide")) {
		return "https://www.buudy.co.uk/images/products/skincare-ebook/skincare-ebook.png";
	}
	return MASK_GALLERY_FIRST_IMAGE;
}

async function loadOrder({ data }: { data: { paymentId: string; seen?: string } }): Promise<Order | PaymentMissing | PaymentCheck | null> {
	const res = await fetch("/api/whop-checkout/order-complete", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
		cache: "no-store",
	});
	if (!res.ok) return null;
	return (await res.json()) as Order | PaymentMissing | PaymentCheck | null;
}

export const ORDER_COMPLETE_STYLES = `
.oc {
	--brand: ${STORE.brandColor};
	--gold: ${STORE.goldColor};
	--gold-text: #8A6427;
	--gold-light: ${STORE.goldLight};
	--page-bg: ${STORE.pageBackground};
	--cream: ${STORE.surfaceCream};
	--border: #E8DEC8;
	--ink: #2E102F;
	--muted: #5C435E;
	min-height: 100vh;
	overflow-x: clip;
	background: radial-gradient(circle at 12% 0%, #FDFBF7 0%, var(--page-bg) 52%, #F3EBE0 100%);
	color: var(--ink);
	font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
	-webkit-font-smoothing: antialiased;
}
.oc, .oc *, .oc *::before, .oc *::after {
	box-sizing: border-box;
}
.oc-header {
	background: var(--cream);
	border-bottom: 1px solid var(--border);
	position: relative;
}
.oc-header-accent {
	height: 3px;
	background: linear-gradient(90deg, var(--brand) 0%, var(--gold) 50%, var(--brand) 100%);
}
.oc-header-inner {
	max-width: 1120px;
	margin: 0 auto;
	height: 78px;
	padding: 0 24px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
}
.oc-brand-link {
	display: inline-flex;
	align-items: center;
	text-decoration: none;
}
.oc-wordmark {
	display: block;
	width: auto;
	height: 44px;
	object-fit: contain;
}
.oc-wordmark-text {
	font-family: "Playfair Display", Georgia, serif;
	font-size: 24px;
	font-weight: 700;
	color: var(--ink);
}
.oc-header-pill {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 7px 14px;
	border-radius: 999px;
	background: #FFFFFF;
	border: 1px solid var(--border);
	font-size: 12px;
	font-weight: 600;
	color: var(--ink);
	letter-spacing: 0.01em;
}
.oc-header-pill svg {
	color: var(--gold-text);
	flex-shrink: 0;
}
.oc-shell {
	max-width: 1120px;
	margin: 0 auto;
	padding: 40px 24px 88px;
	display: grid;
	grid-template-columns: minmax(0, 1fr) 400px;
	gap: 36px;
	align-items: start;
}
.oc-shell > .oc-main:only-child {
	grid-column: 1 / -1;
	width: 100%;
	max-width: 680px;
	justify-self: center;
}
.oc-main {
	min-width: 0;
	display: flex;
	flex-direction: column;
	gap: 24px;
}
.oc-hero-card {
	background: #FFFFFF;
	border: 1px solid var(--border);
	border-radius: 22px;
	padding: 32px;
	box-shadow: 0 14px 36px rgba(46, 16, 47, 0.06);
	position: relative;
	overflow: hidden;
}
.oc-hero-card::before {
	content: "";
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 4px;
	background: linear-gradient(90deg, var(--brand) 0%, var(--gold-light) 55%, var(--brand) 100%);
}
.oc-hero-top {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	flex-wrap: wrap;
}
.oc-mark {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 56px;
	height: 56px;
	border-radius: 50%;
	background: linear-gradient(135deg, #2E102F 0%, #4A1B4C 100%);
	color: var(--gold-light);
	border: 2.5px solid var(--gold-light);
	box-shadow: 0 8px 20px rgba(46, 16, 47, 0.16);
}
.oc-mark-soft {
	background: var(--cream);
	color: var(--ink);
	border-color: var(--border);
	box-shadow: none;
}
.oc-mark-bad {
	background: #FDF0EE;
	color: #B3261E;
	border-color: #F3C4BF;
	box-shadow: none;
}
.oc-ref-pill {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	max-width: 100%;
	padding: 6px 12px;
	border-radius: 999px;
	background: var(--cream);
	border: 1px solid var(--border);
	font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
	font-size: 11.5px;
	color: var(--ink);
}
.oc-ref-text {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	min-width: 0;
}
.oc-copy-btn {
	border: 0;
	background: var(--ink);
	color: var(--gold-light);
	font-family: "Inter", sans-serif;
	font-size: 11px;
	font-weight: 600;
	padding: 3px 9px;
	border-radius: 999px;
	cursor: pointer;
	transition: opacity 0.18s ease;
}
.oc-copy-btn:hover { opacity: 0.9; }
.oc-eyebrow {
	margin: 20px 0 6px;
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11px;
	font-weight: 600;
	letter-spacing: 0.14em;
	text-transform: uppercase;
	color: var(--gold-text);
}
.oc-title {
	margin: 0;
	font-family: "Playfair Display", Georgia, serif;
	font-size: clamp(1.75rem, 3vw, 2.35rem);
	font-weight: 600;
	line-height: 1.18;
	color: var(--ink);
}
.oc-lede {
	margin: 14px 0 0;
	font-size: 15.5px;
	line-height: 1.65;
	color: var(--muted);
}
.oc-lede strong { color: var(--ink); font-weight: 600; }
.oc-trust-row {
	margin-top: 22px;
	padding-top: 20px;
	border-top: 1px solid var(--border);
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 14px;
	flex-wrap: wrap;
}
.oc-social-pill {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	padding: 6px 14px 6px 8px;
	border-radius: 999px;
	background: #F1EAF8;
	border: 1px solid #DFD2EE;
	font-size: 13px;
	font-weight: 600;
	color: var(--ink);
}
.oc-avatars {
	display: flex;
	align-items: center;
}
.oc-avatars img {
	width: 26px;
	height: 26px;
	border-radius: 50%;
	object-fit: cover;
	border: 2px solid #FFFFFF;
	margin-left: -7px;
	background: var(--cream);
}
.oc-avatars img:first-child { margin-left: 0; }
.oc-rating-chip {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: 13px;
	font-weight: 600;
	color: var(--ink);
}
.oc-stars { display: inline-flex; gap: 2px; color: #C59234; }
.oc-card {
	background: #FFFFFF;
	border: 1px solid var(--border);
	border-radius: 20px;
	padding: 26px 28px;
	box-shadow: 0 8px 24px rgba(46, 16, 47, 0.04);
}
.oc-card-head {
	display: flex;
	align-items: baseline;
	justify-content: space-between;
	gap: 12px;
	margin-bottom: 18px;
	flex-wrap: wrap;
}
.oc-heading {
	margin: 0;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 20px;
	font-weight: 600;
	color: var(--ink);
}
.oc-subtag {
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11px;
	font-weight: 600;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: var(--gold-text);
}
.oc-timeline {
	display: grid;
	gap: 14px;
}
.oc-step {
	display: grid;
	grid-template-columns: 34px minmax(0, 1fr);
	gap: 14px;
	align-items: start;
	padding: 14px 16px;
	border-radius: 14px;
	background: var(--cream);
	border: 1px solid var(--border);
}
.oc-step > div { min-width: 0; }
.oc-step-done {
	background: linear-gradient(135deg, #2E102F 0%, #3E1840 100%);
	border-color: var(--gold);
	color: #FAF5EE;
}
.oc-step-num {
	width: 34px;
	height: 34px;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 14px;
	font-weight: 700;
	background: #FFFFFF;
	color: var(--ink);
	border: 1px solid var(--border);
}
.oc-step-done .oc-step-num {
	background: var(--gold-light);
	color: var(--ink);
	border-color: var(--gold-light);
}
.oc-step-title {
	margin: 0;
	font-size: 14.5px;
	font-weight: 700;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	flex-wrap: wrap;
}
.oc-step-time {
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11px;
	font-weight: 600;
	color: var(--gold-text);
	text-transform: uppercase;
}
.oc-step-done .oc-step-time { color: var(--gold-light); }
.oc-step-copy {
	margin: 4px 0 0;
	font-size: 13.5px;
	line-height: 1.55;
	color: var(--muted);
}
.oc-step-done .oc-step-copy { color: #EADFD0; }
.oc-perks-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 16px;
}
.oc-perk {
	min-width: 0;
	display: flex;
	flex-direction: column;
	background: var(--cream);
	border: 1px solid var(--border);
	border-radius: 16px;
	overflow: hidden;
	transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.oc-perk:hover {
	transform: translateY(-2px);
	box-shadow: 0 10px 24px rgba(46, 16, 47, 0.08);
}
.oc-perk-media {
	position: relative;
	aspect-ratio: 16 / 10;
	background: #EFE7DA;
	overflow: hidden;
}
.oc-perk-media img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}
.oc-perk-badge {
	display: inline-flex;
	align-self: flex-start;
	margin-bottom: 8px;
	padding: 3px 9px;
	border-radius: 999px;
	background: #EFE6D5;
	border: 1px solid var(--border);
	color: var(--ink);
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 10px;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
}
.oc-perk-body {
	padding: 16px;
	display: flex;
	flex-direction: column;
	flex: 1;
}
.oc-perk-title {
	margin: 0;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 17px;
	font-weight: 600;
	color: var(--ink);
}
.oc-perk-copy {
	margin: 6px 0 14px;
	font-size: 13.5px;
	line-height: 1.55;
	color: var(--muted);
	flex: 1;
}
.oc-perk-actions {
	display: flex;
	gap: 8px;
	flex-wrap: wrap;
}
.oc-btn-sm {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 6px;
	height: 38px;
	padding: 0 14px;
	border-radius: 999px;
	background: var(--ink);
	color: var(--gold-light);
	font-size: 13px;
	font-weight: 600;
	text-decoration: none;
	cursor: pointer;
	border: 1px solid var(--ink);
	transition: opacity 0.18s ease;
}
.oc-btn-sm:hover { opacity: 0.9; }
.oc-btn-sm-outline {
	background: #FFFFFF;
	color: var(--ink);
	border-color: var(--border);
}
.oc-detail {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 12px;
}
.oc-detail-cell {
	padding: 12px 14px;
	border-radius: 12px;
	background: var(--cream);
	border: 1px solid var(--border);
}
.oc-detail-label {
	margin: 0 0 3px;
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 10.5px;
	font-weight: 600;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: var(--gold-text);
}
.oc-detail-value {
	margin: 0;
	font-size: 13.5px;
	font-weight: 600;
	color: var(--ink);
	overflow-wrap: anywhere;
}
.oc-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}
.oc-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	height: 46px;
	padding: 0 22px;
	border: 1px solid var(--ink);
	border-radius: 999px;
	background: var(--ink);
	color: var(--gold-light);
	font-size: 14px;
	font-weight: 600;
	text-decoration: none;
	cursor: pointer;
	transition: transform 0.15s ease, opacity 0.18s ease;
}
.oc-button:hover { opacity: 0.93; transform: translateY(-1px); }
.oc-button-ghost {
	background: #FFFFFF;
	color: var(--ink);
	border-color: var(--border);
}
.oc-summary {
	position: sticky;
	top: 24px;
	padding: 24px;
	background: #FAF8F5;
	border: 1px solid var(--border);
	border-radius: 22px;
	box-shadow: 0 12px 30px rgba(46, 16, 47, 0.05);
}
.oc-summary-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-bottom: 14px;
	margin-bottom: 18px;
	border-bottom: 1px solid var(--border);
}
.oc-summary-title {
	margin: 0;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 18px;
	font-weight: 600;
	color: var(--ink);
}
.oc-summary-count {
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11px;
	font-weight: 600;
	color: var(--gold-text);
	background: #FFFFFF;
	border: 1px solid var(--border);
	padding: 4px 10px;
	border-radius: 999px;
}
.oc-line {
	display: flex;
	align-items: flex-start;
	gap: 12px;
}
.oc-line + .oc-line { margin-top: 16px; }
.oc-thumb-wrap {
	position: relative;
	flex: 0 0 auto;
}
.oc-thumb {
	display: block;
	width: 60px;
	height: 60px;
	object-fit: cover;
	border-radius: 14px;
	border: 1px solid var(--border);
	background: #FFFFFF;
}
.oc-qty {
	position: absolute;
	top: -7px;
	right: -7px;
	display: flex;
	align-items: center;
	justify-content: center;
	min-width: 22px;
	height: 22px;
	padding: 0 6px;
	border-radius: 999px;
	background: var(--ink);
	color: var(--gold-light);
	border: 2px solid #FAF8F5;
	font-size: 11px;
	font-weight: 700;
}
.oc-line-body { flex: 1; min-width: 0; }
.oc-line-title {
	margin: 0;
	font-size: 14px;
	font-weight: 600;
	color: var(--ink);
}
.oc-line-subtitle {
	margin: 2px 0 0;
	font-size: 12px;
	color: var(--muted);
}
.oc-line-price {
	margin: 0;
	font-size: 14px;
	font-weight: 600;
	color: var(--ink);
	white-space: nowrap;
}
.oc-gifts {
	margin-top: 18px;
	padding-top: 16px;
	border-top: 1px dashed var(--border);
}
.oc-gifts-label {
	margin: 0 0 10px;
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 10.5px;
	font-weight: 700;
	letter-spacing: 0.1em;
	text-transform: uppercase;
	color: #0F6B43;
}
.oc-gift-row {
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 8px 10px;
	border-radius: 12px;
	background: #FFFFFF;
	border: 1px solid var(--border);
}
.oc-gift-row + .oc-gift-row { margin-top: 8px; }
.oc-gift-img {
	width: 38px;
	height: 38px;
	border-radius: 8px;
	object-fit: cover;
	background: var(--cream);
	flex-shrink: 0;
}
.oc-gift-info { flex: 1; min-width: 0; }
.oc-gift-name {
	margin: 0;
	font-size: 12.5px;
	font-weight: 600;
	color: var(--ink);
}
.oc-gift-sub {
	margin: 1px 0 0;
	font-size: 11px;
	color: var(--muted);
}
.oc-gift-price {
	text-align: right;
	flex-shrink: 0;
}
.oc-gift-struck {
	display: block;
	font-size: 11px;
	color: #8C7A8E;
	text-decoration: line-through;
}
.oc-gift-free {
	display: inline-block;
	margin-top: 1px;
	padding: 1px 7px;
	border-radius: 999px;
	background: #E6F7EC;
	color: #0F6B43;
	font-size: 10.5px;
	font-weight: 700;
}
.oc-totals {
	margin-top: 18px;
	padding-top: 14px;
	border-top: 1px solid var(--border);
}
.oc-adjust {
	display: flex;
	justify-content: space-between;
	font-size: 13.5px;
	color: var(--muted);
}
.oc-adjust + .oc-adjust { margin-top: 8px; }
.oc-free-tag {
	color: #0F6B43;
	font-weight: 600;
}
.oc-total {
	display: flex;
	justify-content: space-between;
	align-items: baseline;
	margin-top: 14px;
	padding-top: 14px;
	border-top: 1px solid var(--border);
	font-family: "Playfair Display", Georgia, serif;
	font-size: 20px;
	font-weight: 700;
	color: var(--ink);
}
.oc-currency {
	margin-right: 6px;
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11px;
	font-weight: 600;
	color: var(--muted);
}
.oc-tax {
	margin: 8px 0 0;
	font-size: 12px;
	color: var(--muted);
}
.oc-guarantee {
	margin-top: 16px;
	padding: 12px 14px;
	border-radius: 12px;
	background: #FFFFFF;
	border: 1px solid var(--border);
	display: flex;
	align-items: flex-start;
	gap: 10px;
	font-size: 12.5px;
	line-height: 1.5;
	color: var(--muted);
}
.oc-guarantee svg {
	color: var(--gold-text);
	flex-shrink: 0;
	margin-top: 2px;
}
.oc-guarantee strong { color: var(--ink); }
.oc-help-banner {
	background: linear-gradient(135deg, #2E102F 0%, #441946 100%);
	color: #FAF5EE;
	border-radius: 20px;
	padding: 24px 28px;
	border: 1px solid var(--gold);
}
.oc-help-banner h2 {
	margin: 0;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 20px;
	font-weight: 600;
	color: #FFFFFF;
}
.oc-help-banner p {
	margin: 8px 0 18px;
	font-size: 14px;
	line-height: 1.6;
	color: #EFE5D8;
}
.oc-help-banner .oc-button {
	background: var(--gold-light);
	color: var(--ink);
	border-color: var(--gold-light);
}
.oc-help-banner .oc-button-ghost {
	background: rgba(255, 255, 255, 0.1);
	color: #FAF5EE;
	border-color: rgba(229, 191, 129, 0.45);
}
@media (max-width: 920px) {
	.oc-shell {
		grid-template-columns: minmax(0, 1fr);
		gap: 24px;
		padding: 20px 14px 56px;
	}
	.oc-summary { position: static; width: 100%; }
	.oc-header-inner { height: 68px; padding: 0 14px; }
	.oc-header-pill { display: none; }
}
@media (max-width: 600px) {
	.oc-hero-card, .oc-card, .oc-help-banner, .oc-summary { padding: 20px 16px; border-radius: 18px; }
	.oc-perks-grid { grid-template-columns: minmax(0, 1fr); }
	.oc-detail { grid-template-columns: minmax(0, 1fr); }
	.oc-actions .oc-button { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
	.oc-perk, .oc-button { transition: none; }
	.oc-perk:hover, .oc-button:hover { transform: none; }
}
`;

function CheckIcon() {
	return (
		<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
			<path
				d="M5 12.5l4.2 4.2L19 7"
				fill="none"
				stroke="currentColor"
				strokeWidth="2.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function ShieldIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
			<path
				d="M12 2.5l7 3v6c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10v-6l7-3Z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.9"
				strokeLinejoin="round"
			/>
			<path
				d="M9.2 12.2l1.9 1.9 3.8-4"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.9"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function StarIcon() {
	return (
		<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M12 2.4l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 16.96l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.4z" />
		</svg>
	);
}

function ClockIcon() {
	return (
		<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
			<circle
				cx="12"
				cy="12"
				r="8.5"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
			/>
			<path
				d="M12 7.5V12l3 2"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</svg>
	);
}

function CrossIcon() {
	return (
		<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
			<path
				d="M7 7l10 10M17 7L7 17"
				fill="none"
				stroke="currentColor"
				strokeWidth="2.4"
				strokeLinecap="round"
			/>
		</svg>
	);
}

function CopyReferencePill({ paymentId }: { paymentId: string }) {
	const [copied, setCopied] = useState(false);

	function handleCopy() {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			void navigator.clipboard.writeText(paymentId).then(() => {
				setCopied(true);
				setTimeout(() => setCopied(false), 2200);
			});
		}
	}

	return (
		<div className="oc-ref-pill">
			<span className="oc-ref-text">Ref: {paymentId}</span>
			<button
				type="button"
				className="oc-copy-btn"
				onClick={handleCopy}
				aria-label="Copy order reference"
			>
				{copied ? "Copied" : "Copy"}
			</button>
		</div>
	);
}

export function OrderSummary({ order }: { order: Order }) {
	const hasMaskBundle = order.lines.some((line) => line.planId === MASK_BUNDLE_PLAN);
	const itemCount = order.lines.reduce((sum, l) => sum + l.quantity, 0);

	return (
		<aside className="oc-summary" aria-label="Order summary">
			<div className="oc-summary-head">
				<h2 className="oc-summary-title">Your Order</h2>
				<span className="oc-summary-count">
					{itemCount} {itemCount === 1 ? "item" : "items"}
					{hasMaskBundle ? " + 3 gifts" : ""}
				</span>
			</div>

			{order.lines.map((line, index) => (
				<div className="oc-line" key={`${line.label}-${index}`}>
					<div className="oc-thumb-wrap">
						<img
							className="oc-thumb"
							src={productThumbnailFor(line.planId, line.label)}
							alt={line.label}
						/>
						<span className="oc-qty">{line.quantity}</span>
					</div>
					<div className="oc-line-body">
						<p className="oc-line-title">{line.label}</p>
						{line.subtitle ? (
							<p className="oc-line-subtitle">{line.subtitle}</p>
						) : null}
					</div>
					{line.subtotal !== null ? (
						<p className="oc-line-price">
							{money(line.subtotal.units, line.subtotal.money)}
						</p>
					) : null}
				</div>
			))}

			{hasMaskBundle ? (
				<div className="oc-gifts">
					<p className="oc-gifts-label">Complimentary VIP Gifts Included (£128 Value)</p>
					{BUNDLE_GIFTS.map((gift) => (
						<div className="oc-gift-row" key={gift.name}>
							<img className="oc-gift-img" src={gift.image} alt={gift.name} />
							<div className="oc-gift-info">
								<p className="oc-gift-name">{gift.name}</p>
								<p className="oc-gift-sub">{gift.subtitle}</p>
							</div>
							<div className="oc-gift-price">
								<span className="oc-gift-struck">{gift.value}</span>
								<span className="oc-gift-free">FREE</span>
							</div>
						</div>
					))}
				</div>
			) : null}

			<div className="oc-totals">
				{order.discount ? (
					<div className="oc-adjust">
						<span>Discount applied</span>
						<span className="oc-free-tag">
							{money(-order.discount.units, order.discount.money)}
						</span>
					</div>
				) : null}
				<div className="oc-adjust">
					<span>Tracked delivery</span>
					<span className="oc-free-tag">Included (Free)</span>
				</div>
				{order.tax ? (
					<div className="oc-adjust">
						<span>Tax</span>
						<span>{money(order.tax.units, order.tax.money)}</span>
					</div>
				) : null}
				{order.total !== null ? (
					<div className="oc-total">
						<span>{order.state.status === "succeeded" ? "Total paid" : "Order total"}</span>
						<span>
							<span className="oc-currency">
								{order.total.money.currency.toUpperCase()}
							</span>
							{money(order.total.units, order.total.money)}
						</span>
					</div>
				) : null}
				{order.tax ? null : (
					<p className="oc-tax">Includes applicable taxes.</p>
				)}
			</div>

			<div className="oc-guarantee">
				<ShieldIcon />
				<span>
					<strong>Satisfaction Guarantee:</strong> Protected ordering, insured tracked
					shipping, and direct 1-to-1 support from Buudy UK Care.
				</span>
			</div>
		</aside>
	);
}

function Details({ order }: { order: Order }) {
	const paidOn = order.paidAt && order.state.status === "succeeded"
		? new Date(order.paidAt).toLocaleDateString("en-GB", {
			year: "numeric", month: "long", day: "numeric", timeZone: "Europe/London",
		}) : null;
	const rows: Array<{ label: string; value: string }> = [
		{ label: "Order reference", value: order.paymentId },
	];
	if (order.maskedEmail) {
		rows.push({ label: "Order email", value: order.maskedEmail });
	}
	if (order.shipping?.name || order.shipping?.place) {
		rows.push({
			label: "Delivering to",
			value: [order.shipping.name, order.shipping.place]
				.filter((part) => Boolean(part))
				.join(" · "),
		});
	}
	if (order.paidWith) rows.push({ label: "Payment method", value: order.paidWith });
	if (paidOn) rows.push({ label: "Confirmed on", value: paidOn });
	return (
		<section className="oc-card" aria-label="Order details">
			<div className="oc-card-head">
				<h2 className="oc-heading">Order details</h2>
				<span className="oc-subtag">{order.state.status === "succeeded" ? "Payment received" : "Payment pending"}</span>
			</div>
			<div className="oc-detail">
				{rows.map((row) => (
					<div className="oc-detail-cell" key={row.label}>
						<p className="oc-detail-label">{row.label}</p>
						<p className="oc-detail-value">{row.value}</p>
					</div>
				))}
			</div>
		</section>
	);
}

function textParam(value: unknown): string | null {
	return typeof value === "string" && value ? value : null;
}


const FACES: Record<
	| "confirmed"
	| "confirming"
	| "processing"
	| "awaiting"
	| "unverified"
	| "unconfirmed",
	{
		soft: boolean;
		eyebrow: string;
		title: string;
		lede: string;
		nextSteps: boolean;
		back: boolean;
	}
> = {
	confirmed: {
		soft: false,
		eyebrow: "Order Confirmed",
		title: "your order is confirmed.",
		lede: "We’ve received your payment.",
		nextSteps: true,
		back: false,
	},
	confirming: {
		soft: true,
		eyebrow: "Confirming Payment",
		title: "Confirming your payment now",
		lede: "This takes just a moment. Please keep this tab open and it will refresh automatically.",
		nextSteps: false,
		back: false,
	},
	processing: {
		soft: true,
		eyebrow: "Payment Clearing",
		title: "Thanks — your payment is clearing",
		lede: "Your payment is still pending. Please wait for your receipt before trying again.",
		nextSteps: false,
		back: false,
	},
	awaiting: {
		soft: true,
		eyebrow: "Awaiting Payment",
		title: "Complete payment to confirm your order",
		lede: "Follow the payment instructions shown by your provider. Your order confirms automatically once received.",
		nextSteps: false,
		back: true,
	},
	unverified: {
		soft: true,
		eyebrow: "Bank Verification Needed",
		title: "One quick bank check remaining",
		lede: "Your bank requested verification that hasn't finished yet. Return to checkout and choose Confirm my payment.",
		nextSteps: false,
		back: true,
	},
	unconfirmed: {
		soft: true,
		eyebrow: "Payment Pending Confirmation",
		title: "We couldn't verify this payment yet",
		lede: "If your bank declined it, return to checkout to try another method. If funds went through, your confirmation email is on its way.",
		nextSteps: false,
		back: true,
	},
};

export function OrderCompleteView({
	order,
	state,
	checking,
	missing,
	confirming,
	attemptPage,
}: {
	order: Order | null;
	state: PaymentOutcome;
	checking: boolean;
	missing: boolean;
	confirming: boolean;
	attemptPage: string | null;
}) {
	const [wordmarkFailed, setWordmarkFailed] = useState(false);
	const wordmarkRef = useRef<HTMLImageElement>(null);
	useEffect(() => {
		const img = wordmarkRef.current;
		if (img?.complete && img.naturalWidth === 0) setWordmarkFailed(true);
	}, []);

	const header = (
		<header className="oc-header">
			<div className="oc-header-accent" />
			<div className="oc-header-inner">
				<Link prefetch={false} className="oc-brand-link" href="/" aria-label="Buudy Home">
					{wordmarkFailed || !STORE.wordmark.src ? (
						<span className="oc-wordmark-text">{STORE.wordmark.alt}</span>
					) : (
						<img
							ref={wordmarkRef}
							className="oc-wordmark"
							src={STORE.wordmark.src}
							alt={STORE.wordmark.alt}
							onError={() => setWordmarkFailed(true)}
						/>
					)}
				</Link>
				<span className="oc-header-pill">
					<ShieldIcon />
					Insured Tracked Dispatch · Dedicated UK Care
				</span>
			</div>
		</header>
	);

	const supportLinks = (
		<>
			<a className="oc-button oc-button-ghost" href="/order-tracking">
				Track Order
			</a>
			<a
				className="oc-button oc-button-ghost"
				href={STORE.support.href}
				target="_blank"
				rel="noopener noreferrer"
			>
				{STORE.support.label}
			</a>
		</>
	);

	if (checking) {
		return (
			<div className="oc">
				<style>{ORDER_COMPLETE_STYLES}</style>
				{header}
				<main className="oc-shell">
					<div className="oc-main">
						<section className="oc-hero-card">
							<div className="oc-mark oc-mark-soft">
								<ClockIcon />
							</div>
							<p className="oc-eyebrow">Checking Payment</p>
							<h1 className="oc-title">We&apos;re confirming your payment</h1>
							<p className="oc-lede">
								This usually takes a couple of seconds. Keep this page open and it
								will update automatically.
							</p>
						</section>
					</div>
				</main>
			</div>
		);
	}

	if (missing) {
		return (
			<div className="oc">
				<style>{ORDER_COMPLETE_STYLES}</style>
				{header}
				<main className="oc-shell">
					<div className="oc-main">
						<section className="oc-hero-card">
							<div className="oc-mark oc-mark-soft">
								<ClockIcon />
							</div>
							<p className="oc-eyebrow">Order Reference Not Found</p>
							<h1 className="oc-title">We couldn&apos;t locate this order link</h1>
							<p className="oc-lede">
								This link doesn&apos;t match a completed order on this storefront. If
								you already paid, your receipt in your inbox has your reference, or our
								care team can pull it up immediately.
							</p>
							<div className="oc-trust-row">
								<div className="oc-actions">
									<Link prefetch={false} className="oc-button" href={STORE.continueShopping.href}>
										{STORE.continueShopping.label}
									</Link>
									{supportLinks}
								</div>
							</div>
						</section>
					</div>
				</main>
			</div>
		);
	}

	if (state === "failed") {
		return (
			<div className="oc">
				<style>{ORDER_COMPLETE_STYLES}</style>
				{header}
				<main className="oc-shell">
					<div className="oc-main">
						<section className="oc-hero-card">
							<div className="oc-mark oc-mark-bad">
								<CrossIcon />
							</div>
							<p className="oc-eyebrow">Payment Not Completed</p>
							<h1 className="oc-title">Your order didn&apos;t go through</h1>
							<p className="oc-lede">
								{declinedNote(
									order?.state.lastPaymentError?.message,
									cartOrder(null, order?.items ?? []),
								)}
							</p>
							<div className="oc-trust-row">
								<div className="oc-actions">
									<Link prefetch={false} className="oc-button" href={STORE.continueShopping.href}>
										Back to Store
									</Link>
									{supportLinks}
								</div>
							</div>
						</section>
					</div>
					{order && order.lines.length > 0 ? <OrderSummary order={order} /> : null}
				</main>
			</div>
		);
	}

	// Hosted Whop returns can arrive without a store-issued receipt cookie.
	// Acknowledge the visit without confirming a payment or exposing order data.
	if (state === "unknown" || !order) {
		return (
			<div className="oc">
				<style>{ORDER_COMPLETE_STYLES}</style>
				{header}
				<main className="oc-shell">
					<div className="oc-main">
						<section className="oc-hero-card">
							<div className="oc-mark oc-mark-soft">
								<ClockIcon />
							</div>
							<p className="oc-eyebrow">Order status</p>
							<h1 className="oc-title">Thank you for choosing Buudy</h1>
							<p className="oc-lede">
								Check your email for a receipt from Whop to confirm your payment.
								If it hasn&apos;t arrived, check your spam folder or contact support
								before trying to pay again.
							</p>
							<div className="oc-trust-row">
								<div className="oc-actions">
									<a className="oc-button" href="/order-tracking">
										Track Your Order
									</a>
									<a
										className="oc-button oc-button-ghost"
										href={STORE.support.href}
										target="_blank"
										rel="noopener noreferrer"
									>
										{STORE.support.label}
									</a>
									<Link prefetch={false}
										className="oc-button oc-button-ghost"
										href={STORE.continueShopping.href}
									>
										{STORE.continueShopping.label}
									</Link>
								</div>
							</div>
						</section>
					</div>
				</main>
			</div>
		);
	}

	const face = FACES[confirming ? "confirming" : state];
	const firstName = order.shipping?.name;
	const heroTitle =
		!confirming && state === "confirmed"
			? firstName
				? `Thank you, ${firstName} — ${face.title}`
				: `Thank you — ${face.title}`
			: face.title;

	const backToCheckout = attemptPage ? (
		<a className="oc-button" href={attemptPage}>
			Back to checkout
		</a>
	) : null;

	const timelineSteps = [
		{
			title: "Order Confirmed & Reserved",
			time: "Completed",
			copy: "Keep your order reference for tracking and support. Check your inbox and spam folder for your receipt.",
			done: true,
		},
		{
			title: "Multi-Point Quality Check & Priority Packing",
			time: "24 – 48 Hours",
			copy: "Your order is inspected, protective-packed, and queued with priority dispatch.",
			done: false,
		},
		{
			title: "Tracked Courier Dispatch",
			time: "Email Alert",
			copy: "Your live Royal Mail / courier tracking link is sent straight to your email the moment your parcel scans into transit.",
			done: false,
		},
		{
			title: "Delivery & VIP Support Guarantee",
			time: "Peace of Mind",
			copy: "Your parcel arrives safely at your door backed by our Satisfaction Guarantee and responsive UK support.",
			done: false,
		},
	];

	return (
		<div className="oc">
			<style>{ORDER_COMPLETE_STYLES}</style>
			{header}
			<main className="oc-shell">
				<div className="oc-main">
					<section className="oc-hero-card">
						<div className="oc-hero-top">
							<div className={`oc-mark${face.soft ? " oc-mark-soft" : ""}`}>
								{face.soft ? <ClockIcon /> : <CheckIcon />}
							</div>
							<CopyReferencePill paymentId={order.paymentId} />
						</div>

						<p className="oc-eyebrow">{face.eyebrow}</p>
						<h1 className="oc-title">{heroTitle}</h1>
						<p className="oc-lede">
							{face.lede}{" "}
							{order.maskedEmail && !confirming && state === "confirmed" ? (
								<>
									Your order email is <strong>{order.maskedEmail}</strong>.
								</>
							) : null}
						</p>

						<div className="oc-trust-row">
							<div className="oc-social-pill">
								<div className="oc-avatars" aria-hidden="true">
									<img src="/customer-avatar-1.webp" alt="" />
									<img src="/customer-avatar-2.webp" alt="" />
									<img src="/customer-avatar-3.webp" alt="" />
									<img src="/customer-avatar-4.webp" alt="" />
								</div>
								<span>16,000+ Happy Customers</span>
							</div>
							<div className="oc-rating-chip">
								<span className="oc-stars" aria-hidden="true">
									<StarIcon />
									<StarIcon />
									<StarIcon />
									<StarIcon />
									<StarIcon />
								</span>
								<span>4.9 / 5 Rated</span>
							</div>
						</div>
					</section>

					{state === "confirmed" ? (
						<section className="oc-card" aria-label="Complimentary digital extras">
							<div className="oc-card-head">
								<h2 className="oc-heading">Included Digital Extras — Unlocked Now</h2>
								<span className="oc-subtag">Instant Access</span>
							</div>
							<div className="oc-perks-grid">
								<article className="oc-perk">
									<div className="oc-perk-media">
										<img
											src={EBOOK_COVER_URL}
											alt="Buudy Clinical Skincare Masterclass E-Book"
										/>
									</div>
									<div className="oc-perk-body">
										<span className="oc-perk-badge">Free · £19 Value</span>
										<h3 className="oc-perk-title">
											Skincare Masterclass E-Book
										</h3>
										<p className="oc-perk-copy">
											Start reading our 12-week glow protocol and LED + skincare
											pairing tips while your parcel is on its way.
										</p>
										<div className="oc-perk-actions">
											<a className="oc-btn-sm" href="/ebook">
												Read Online →
											</a>
											<a
												className="oc-btn-sm oc-btn-sm-outline"
												href="/Buudy-Clinical-Skincare-Masterclass-Guide.pdf"
												download
											>
												Download PDF
											</a>
										</div>
									</div>
								</article>

								<article className="oc-perk">
									<div className="oc-perk-media">
										<img src={APP_PROMO_URL} alt="Buudy AI Glow Coach App" />
									</div>
									<div className="oc-perk-body">
										<span className="oc-perk-badge">Complimentary App</span>
										<h3 className="oc-perk-title">Buudy AI Companion App</h3>
										<p className="oc-perk-copy">
											Plan your personalised LED skin goals, session timers, and
											weekly glow tracker on any device.
										</p>
										<div className="oc-perk-actions">
											<a
												className="oc-btn-sm"
												href="https://app.buudy.com/"
												target="_blank"
												rel="noopener noreferrer"
											>
												Open Buudy App →
											</a>
										</div>
									</div>
								</article>
							</div>
						</section>
					) : null}

					{face.nextSteps ? (
						<section className="oc-card" aria-label="What happens next">
							<div className="oc-card-head">
								<h2 className="oc-heading">What Happens Next</h2>
								<span className="oc-subtag">Your Parcel Journey</span>
							</div>
							<div className="oc-timeline">
								{timelineSteps.map((step, idx) => (
									<div
										className={`oc-step${step.done ? " oc-step-done" : ""}`}
										key={step.title}
									>
										<div className="oc-step-num">{idx + 1}</div>
										<div>
											<p className="oc-step-title">
												<span>{step.title}</span>
												<span className="oc-step-time">{step.time}</span>
											</p>
											<p className="oc-step-copy">{step.copy}</p>
										</div>
									</div>
								))}
							</div>
						</section>
					) : null}

					<Details order={order} />

					<section className="oc-help-banner" aria-label="Customer support and tracking">
						<h2>Need help with your order?</h2>
						<p>
							Contact our UK support team with your order reference <strong>{order.paymentId}</strong>.
						</p>
						<div className="oc-actions">
							{face.back ? backToCheckout : null}
							<a className="oc-button" href="/order-tracking">
								Track Order Live →
							</a>
							<a
								className="oc-button oc-button-ghost"
								href={STORE.support.href}
								target="_blank"
								rel="noopener noreferrer"
							>
								Priority Chat Support
							</a>
							<a
								className="oc-button oc-button-ghost"
								href={`mailto:support@buudy.co.uk?subject=${encodeURIComponent(`Order Support (${order.paymentId})`)}`}
							>
								Email support@buudy.co.uk
							</a>
							<Link prefetch={false}
								className="oc-button oc-button-ghost"
								href={STORE.continueShopping.href}
							>
								{STORE.continueShopping.label}
							</Link>
						</div>
					</section>
				</div>

				<OrderSummary order={order} />
			</main>
		</div>
	);
}

export function OrderCompletePageClient({
	loaded,
	search,
}: {
	loaded: Order | PaymentMissing | PaymentCheck | null;
	search: Record<string, unknown>;
}) {
	const [checked, setChecked] = useState<PaymentChecked<
		Order | PaymentMissing
	> | null>(null);
	const checkingId = isPaymentCheck(loaded)
		? loaded.checking
		: loaded && !isPaymentMissing(loaded) && stillDeciding(loaded.state)
			? loaded.paymentId
			: null;
	useEffect(() => {
		if (!checkingId || !loaded || isPaymentMissing(loaded)) return;
		let live = true;
		const page = documentVisibility();
		void checkOrderAgain(
			loaded,
			{
				order: (seen) =>
					loadOrder({
						data: { paymentId: checkingId, ...(seen ? { seen } : {}) },
					}),
				state: () => readPaymentState({ data: { paymentId: checkingId } }),
			},
			(ms) => visibleFor(ms, page, () => live),
			() => live,
		).then((found) => {
			if (live) {
				setChecked((kept) => landPaymentCheck(kept, checkingId, found));
			}
		});
		return () => {
			live = false;
		};
	}, [checkingId]);
	const { order: found, checking } = orderInView(loaded, checked);
	const missing = isPaymentMissing(found);
	const order = missing ? null : found;
	const confirming =
		order !== null &&
		stillDeciding(order.state) &&
		checked?.paymentId !== order.paymentId;
	const placed = textParam(search[ORDER_PARAM]);
	const returnToken = textParam(search[RETURN_TOKEN_PARAM]);
	const state: PaymentOutcome = order
		? paymentOutcome({ ...order.state, claimed: textParam(search.status) })
		: "unknown";

	const paymentId = order?.paymentId;
	const paymentState = order?.state;
	const items = order?.items;
	const [attemptPage, setAttemptPage] = useState<string | null>(null);
	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			const page = paymentId ? attemptPageFor(paymentId, tabStorage) : null;
			setAttemptPage(page?.startsWith("/checkout/") ? page : null);
		});
		return () => cancelAnimationFrame(frame);
	}, [paymentId]);
	useEffect(() => {
		if (!paymentId || !paymentState || !items) return;
		return settleOrderPage({
			paymentId,
			state: paymentState,
			lines: items,
			order: placed,
			returnToken,
			storage: tabStorage,
			markStorage: storeStorage,
			locks: storeLocks(),
			cart: {
				hasHydrated: () => useCartStore.persist.hasHydrated(),
				onFinishHydration: (run) => useCartStore.persist.onFinishHydration(run),
				onHydrationFailed: onCartUnreadable,
				lines: () => useCartStore.getState().lines,
				clear: () => useCartStore.getState().clear(),
			},
		});
	}, [paymentId, paymentState, items, placed, returnToken]);

	// Conversion tracking for Microsoft Ads UET, Google Analytics 4, and Google Ads
	useEffect(() => {
		if (!order || state !== "confirmed" || !order.total) return;
		const trackKey = `buudy_order_tracked_${order.paymentId}`;
		if (typeof window === "undefined") return;
		try {
			if (
				window.sessionStorage.getItem(trackKey) ||
				window.localStorage.getItem(trackKey)
			) {
				return;
			}
		} catch {
			// continue if storage restricted
		}

		const revenue = order.total
			? Number((order.total.units / 10 ** order.total.money.decimals).toFixed(2))
			: 0;
		const currency = (order.total?.money?.currency || "GBP").toUpperCase();
		const txId = order.paymentId;

		try {
			const w = window as unknown as {
				bingPrimaryUetq?: unknown[];
				uetq?: unknown[];
			};
			// Primary Bing Ads UET tag 211072489 (queue: bingPrimaryUetq in uk-buudy)
			w.bingPrimaryUetq = w.bingPrimaryUetq || [];
			w.bingPrimaryUetq.push("event", "purchase", {
				revenue_value: revenue,
				currency,
				transaction_id: txId,
			});
			w.bingPrimaryUetq.push("event", "UK - Purchase", {
				event_category: "ecommerce",
				event_action: "purchase",
				event_label: order.lines.map((line) => line.label).join(", "),
				event_value: revenue,
				revenue_value: revenue,
				currency,
				transaction_id: txId,
			});

			// Microsoft Shopping UET tag 355060364 (queue: uetq in uk-buudy SSR <head>)
			w.uetq = w.uetq || [];
			w.uetq.push("event", "purchase", {
				revenue_value: revenue,
				currency,
				transaction_id: txId,
			});
			w.uetq.push("event", "UK - Purchase", {
				event_category: "ecommerce",
				event_action: "purchase",
				event_label: order.lines.map((line) => line.label).join(", "),
				event_value: revenue,
				revenue_value: revenue,
				currency,
				transaction_id: txId,
			});
		} catch (e) {
			console.error("UET tracking error:", e);
		}

		try {
			const w = window as unknown as {
				gtag?: (...args: unknown[]) => void;
				dataLayer?: unknown[];
			};
			if (typeof w.gtag !== "function") {
				w.dataLayer = w.dataLayer || [];
				w.gtag = function gtag(...args: unknown[]) {
					w.dataLayer?.push(args);
				};
			}
			w.gtag("event", "purchase", {
				transaction_id: txId,
				value: revenue,
				currency,
				items: order.lines.map((l, idx) => ({
					item_id: order.items[idx]?.planId || l.label,
					item_name: l.label,
					quantity: l.quantity,
					price: l.subtotal
						? l.subtotal.units / 10 ** l.subtotal.money.decimals / Math.max(1, l.quantity)
						: undefined,
				})),
			});
			w.gtag("event", "conversion", {
				send_to: "AW-11011334237/dj0TCImTwMEdEN3AzoIp",
				value: revenue,
				currency,
				transaction_id: txId,
			});
		} catch (e) {
			console.error("GA4/Google Ads tracking error:", e);
		}

		try {
			window.sessionStorage.setItem(trackKey, "true");
			window.localStorage.setItem(trackKey, "true");
		} catch {
			// ignore storage errors
		}
	}, [order, state]);

	return (
		<OrderCompleteView
			order={order}
			state={state}
			checking={checking}
			missing={missing}
			confirming={confirming}
			attemptPage={attemptPage}
		/>
	);
}
