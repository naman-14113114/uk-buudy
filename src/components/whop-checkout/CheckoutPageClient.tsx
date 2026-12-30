"use client";
import { useRouter } from "next/navigation";
import { preloadHints, type WhopConstructor } from "@whop/elements";
import {
	type Appearance,
	BrandingElement,
	EmailElement,
	PaymentElement,
	Payments,
	type PaymentsHandle,
	WhopElements,
} from "@whop/elements-react";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
	type CurrencyControls,
	OrderSummary,
	subscriptionPlanInfo,
	type PromoControls,
} from "./OrderSummary";
import { AttemptNote } from "./AttemptNote";
import { ReloadButton } from "./ReloadButton";
import { LoadingHelp } from "./LoadingHelp";
import { hostedFallbackUrl } from "@/lib/whop-checkout/hosted-fallback";
import { BusyRegion } from "./BusyRegion";
import { OrderMarkNote } from "./OrderMarkNote";
import { BillingAddress } from "./BillingAddress";
import { SeededAddress } from "./SeededAddress";
import { checkoutStyles } from "./styles";
import { TermsAgreement } from "./TermsAgreement";
import {
	WalletButtons,
	WalletSaveConsent,
} from "./WalletButtons";
import {
	ENVIRONMENT,
	loadElements,
	returnUrl,
} from "@/lib/whop-checkout/environment";
import {
	besideTaxRow,
	BILLING_ADDRESS_NEEDED,
	DELIVERY_ADDRESS_NEEDED,
	type PageError,
	pageError,
	buyerMessage,
	CHECKOUT_FAILED,
	ITEM_UNAVAILABLE,
	CONTINUE_TO_BANK,
	addressTooLongMessage,
	goneLinesButton,
	goneLinesMessage,
	storeUpdated,
	PAYMENTS_UNAVAILABLE,
	buyerCanceled,
	tokenUnlessCanceled,
} from "@/lib/whop-checkout/messages";
import {
	type AddressValue,
	addressName,
	addressOf,
	addressTooLong,
	billingPayload,
	billingPhone,
	billingReady,
	afterGoneLines,
	checkoutLink,
	type EmailValue,
	type GoneLine,
	goneTitles,
	linkInputsOf,
	linkQuantity,
	amountDue,
	money,
	type Order,
	promoShown,
	orderTagOf,
	paymentSetupKey,
	shownMoney,
	struckSavings,
	taxFailed,
	withCartImages,
} from "@/lib/whop-checkout/order";
import { loadOrder } from "@/lib/whop-checkout/order.functions";
import {
	CHECKOUT_SETTINGS,
	settingsFingerprint,
	shipCountries,
} from "@/lib/whop-checkout/settings";
import type { ChargeControls } from "@/lib/whop-checkout/use-charge-attempt";
import { useCartStore } from "@/lib/whop-checkout/cart-bridge";
import { useChargeControls } from "@/lib/whop-checkout/use-charge-controls";
import { useCheckoutFlow } from "@/lib/whop-checkout/use-checkout-flow";
import { useSheetRequests } from "@/lib/whop-checkout/use-wallet-sheet";
import { EmailMarketingConsent } from "./EmailMarketingConsent";

// Fill in per store. Everything else in this file is the standard design. The
// shipping countries, terms checkbox and local currency are set in
// src/lib/checkout/settings.ts, never here: the server and product pages read
// them there too.
const STORE = {
	brandColor: "#2E102F",
	pageBackground: "#FAF7F2",
	wordmark: {
		src: "/images/buudy-logo-preview.png",
		alt: "Buudy.",
	},
	// A code a link carries still shows the box when this is false.
	promoCodeEntry: true,
	policyLinks: [
		{ label: "Terms of service", href: "/policies/terms-of-service", inTerms: true },
		{ label: "Refund policy", href: "/policies/refund-policy", inTerms: true },
		{
			label: "Privacy policy",
			href: "/policies/privacy-policy",
			inTerms: true,
		},
		{
			label: "Return policy",
			href: "/policies/return-policy",
			inTerms: true,
		},
		{
			label: "Shipping policy",
			href: "/policies/shipping-policy",
			inTerms: false,
		},
		{
			label: "Cookies policy",
			href: "/policies/cookies-policy",
			inTerms: false,
		},
		{
			label: "Contact us",
			href: "/pages/contact-us",
			inTerms: false,
		},
	],
};

const STYLES = checkoutStyles(STORE);
const SHIP_COUNTRIES = shipCountries();


// The page is light, so the branding wordmark and every other element must
// render dark-on-light too: left unset, it can default to dark mode and paint
// text too light to see.
const FIELD = {
	height: "50px",
	border: "1px solid #DFD4C0",
	borderRadius: "10px",
	color: "#2E102F",
	background: "#FFFFFF",
	fontSize: "14px",
	boxShadow: "none",
};
const FIELD_FOCUS = {
	borderColor: "#8A6427",
	boxShadow: "0 0 0 3px rgba(173, 143, 80, 0.16)",
	outline: `2px solid ${STORE.brandColor}`,
	outlineOffset: "-1px",
};
const MUTED = { color: "#6E5670" };

const ELEMENTS_APPEARANCE: Appearance = {
	theme: { appearance: "light", accentColor: "plum" },
	classes: {
		"whop-Payment": { fontSize: "14px", color: "#2E102F" },
		"whop-EmailInput": FIELD,
		"whop-EmailInput:focus": FIELD_FOCUS,
		"whop-EmailInput::placeholder": MUTED,
		"whop-EmailLabel": MUTED,
		"whop-AddressFieldInput": FIELD,
		"whop-AddressFieldInput:focus": FIELD_FOCUS,
		"whop-AddressFieldInput::placeholder": MUTED,
		"whop-AddressFieldSelect": FIELD,
		"whop-AddressFieldSelect:focus": FIELD_FOCUS,
		"whop-AddressFieldSelect[data-empty]": MUTED,
		"whop-AddressFieldLabel": MUTED,
		"whop-PaymentMethodsSeparated": { gap: "12px" },
		"whop-PaymentMethodSeparated": {
			border: "none",
			borderRadius: "8px",
			background: "transparent",
			boxShadow: "none",
		},
		"whop-PaymentMethodSelected": {
			borderColor: "transparent",
			background: "transparent",
			boxShadow: "none",
		},
		"whop-PaymentMethodLabel": {
			fontSize: "14px",
			fontWeight: "600",
			color: "#2E102F",
		},
		"whop-PaymentMethodRadio": { borderColor: "#DFD4C0" },
		"whop-PaymentMethodRadioSelected": {
			border: `6px solid ${STORE.brandColor}`,
			background: "#FFFFFF",
		},
		"whop-CardFieldGroup": { boxShadow: "none" },
		"whop-CardFieldInput": {
			borderColor: "#DFD4C0",
			borderRadius: "10px",
			background: "#FFFFFF",
			color: "#2E102F",
		},
		"whop-CardFieldInputFocused": FIELD_FOCUS,
		"whop-CardLabel": MUTED,
	},
};

// The page already collects the billing address, so the payment element
// doesn't ask for it a second time. That hides the element's phone input too,
// so the page asks for the phone itself when the selected method needs one
// (`requiresBillingPhone`) and passes it to the token.
const PAYMENT_FIELDS = { billingDetails: "never" } as const;

// The page draws Apple Pay, Google Pay and PayPal itself (`useWalletSheet`), so
// the payment element leaves them out of its list.
const OWN_WALLET_BUTTONS = {
	applePay: "never",
	googlePay: "never",
	payPal: "never",
} as const;

// Kept by the page rather than one cart's checkout, so a change of cart seeds
// the next checkout's fields instead of a blank email and address.
type BuyerEntry = {
	email: EmailValue;
	setEmail: (value: EmailValue) => void;
	shipping: AddressValue | null;
	setShipping: (value: AddressValue) => void;
	billing: AddressValue | null;
	setBilling: (value: AddressValue) => void;
	billingSameAsShipping: boolean;
	setBillingSameAsShipping: (value: boolean) => void;
};

function CheckoutSkeleton() {
	return (
		<div
			className="ck-skel-form"
			aria-busy="true"
			aria-label="Loading checkout"
		>
			<span className="ck-skel ck-skel-field" />
			<span className="ck-skel ck-skel-field ck-skel-gap" />
			<span className="ck-skel ck-skel-field" />
			<span className="ck-skel ck-skel-field" />
			<span className="ck-skel ck-skel-panel ck-skel-gap" />
			<span className="ck-skel ck-skel-button" />
		</div>
	);
}

function getUKEndOfDayTimeLeft() {
	const now = new Date();
	const ukNowStr = now.toLocaleString("en-GB", {
		timeZone: "Europe/London",
		hour12: false,
	});
	const timePart = ukNowStr.split(", ")[1] ?? "00:00:00";
	const [h = 0, m = 0, s = 0] = timePart.split(":").map(Number);
	const secsLeft = Math.max(0, 86400 - (h * 3600 + m * 60 + s));
	return {
		h: String(Math.floor(secsLeft / 3600)).padStart(2, "0"),
		m: String(Math.floor((secsLeft % 3600) / 60)).padStart(2, "0"),
		s: String(secsLeft % 60).padStart(2, "0"),
	};
}

function useUKMidnightCountdown() {
	const [time, setTime] = useState({ h: "--", m: "--", s: "--" });
	useEffect(() => {
		setTime(getUKEndOfDayTimeLeft());
		const id = window.setInterval(() => {
			setTime(getUKEndOfDayTimeLeft());
		}, 1000);
		return () => window.clearInterval(id);
	}, []);
	return time;
}

function ReservationBanner(props: { isMaskBundle: boolean }) {
	const time = useUKMidnightCountdown();
	return (
		<div className="ck-urgency" role="status" aria-live="off">
			<div className="ck-urgency-copy">
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="10" />
					<polyline points="12 6 12 12 16 14" />
				</svg>
				<span>
					{props.isMaskBundle ? (
						<>
							<strong>Free LED Torch + Travel Case + E-Book</strong> reserved
							for your session
						</>
					) : (
						<>
							<strong>Order &amp; promotional savings</strong> reserved for your
							session
						</>
					)}
				</span>
			</div>
			<span className="ck-timer-pill" aria-label="Offer countdown">
				{time.h}h : {time.m}m : {time.s}s
			</span>
		</div>
	);
}

function CheckoutHeader({ backHref = "/" }: { backHref?: string }) {
	return (
		<header className="ck-header">
			<div className="ck-header-accent" aria-hidden="true" />
			<div className="ck-header-inner">
				<a href={backHref} aria-label="Back to store">
					<img
						className="ck-wordmark"
						src={STORE.wordmark.src}
						alt={STORE.wordmark.alt}
					/>
				</a>
				<div className="ck-social-pill">
					<span className="ck-avatars" aria-hidden="true">
						<img
							src="/customer-avatar-1.webp"
							alt=""
							width={24}
							height={24}
							loading="eager"
						/>
						<img
							src="/customer-avatar-2.webp"
							alt=""
							width={24}
							height={24}
							loading="eager"
						/>
						<img
							src="/customer-avatar-3.webp"
							alt=""
							width={24}
							height={24}
							loading="eager"
						/>
						<img
							src="/customer-avatar-4.webp"
							alt=""
							width={24}
							height={24}
							loading="eager"
						/>
					</span>
					<span>16,000+ Happy Customers</span>
				</div>
				<div
					className="ck-trust-strip"
					role="list"
					aria-label="Checkout trust highlights"
				>
					<span className="ck-trust-item" role="listitem">
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<rect x="1" y="3" width="15" height="13" rx="2" />
							<path d="M16 8h4l3 3v5h-7V8z" />
							<circle cx="5.5" cy="18.5" r="2.5" />
							<circle cx="18.5" cy="18.5" r="2.5" />
						</svg>
						Fast Free Delivery
					</span>
					<span className="ck-trust-sep" aria-hidden="true">
						·
					</span>
					<span className="ck-trust-item" role="listitem">
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
							<path d="M7 11V7a5 5 0 0 1 10 0v4" />
						</svg>
						Secure 256-Bit Checkout
					</span>
				</div>
			</div>
		</header>
	);
}

function CheckoutNotice(props: { title: string; children: ReactNode }) {
	return (
		<div className="ck">
			<style>{STYLES}</style>
			<CheckoutHeader />
			<div className="ck-bands">
				<div className="ck-band-left">
					<div className="ck-column">
						<h1 className="ck-heading">{props.title}</h1>
						<p className="ck-secure">{props.children}</p>
					</div>
				</div>
				<div className="ck-band-right" />
			</div>
		</div>
	);
}

function CheckoutLoadFailed() {
	const router = useRouter();
	return (
		<CheckoutNotice title="We couldn't load this checkout">
			Check your connection, then{" "}
			<button
				className="ck-link-button"
				type="button"
				onClick={() => router.refresh()}
			>
				try again
			</button>
			.
		</CheckoutNotice>
	);
}

// A line Whop no longer sells here is named, and the buyer goes on with the
// rest of the order once it is taken out; one the store has fewer of is named
// with how many are left, and goes on holding no more than those
// (`afterGoneLines` says whose lines change: the cart's, or only the link's).
function CartLinesGone(props: {
	gone: GoneLine[];
	planId: string;
	search: Record<string, unknown>;
}) {
	const router = useRouter();
	const cart = useCartStore((state) => state.lines);
	const removeLine = useCartStore((state) => state.removeLine);
	const setQuantity = useCartStore((state) => state.setQuantity);
	const link = checkoutLink(props.planId, props.search) ?? {
		planId: props.planId,
		quantity: 1,
		items: [],
	};
	const shown = afterGoneLines(link, cart, props.gone);
	const lowered = props.gone.filter((line) => line.left !== undefined);
	const removeGone = () => {
		const after = afterGoneLines(
			link,
			useCartStore.getState().lines,
			props.gone,
		);
		if (after.cart) {
			for (const line of props.gone) {
				const kept = after.cart.find((entry) => entry.planId === line.planId);
				if (kept) setQuantity(line.planId, kept.quantity);
				else removeLine(line.planId);
			}
		}
		if (!after.next) {
			router.push("/");
			return;
		}
		const nextParams = new URLSearchParams();
		for (const [k, v] of Object.entries({
				...props.search,
				quantity: after.next.quantity,
				items: after.next.items,
			})) {
			if (v !== undefined && v !== null && String(v) !== "") nextParams.set(k, String(v));
		}
		router.push(`/checkout/${encodeURIComponent(after.next.planId)}?${nextParams.toString()}`);
	};
	return (
		<CheckoutNotice
			title={
				lowered.length === props.gone.length
					? "Some items are running low"
					: "Some items are no longer available"
			}
		>
			{goneLinesMessage(goneTitles(props.gone, cart))}{" "}
			<button className="ck-link-button" type="button" onClick={removeGone}>
				{goneLinesButton(props.gone, shown)}
			</button>
		</CheckoutNotice>
	);
}

export function CheckoutPageClient({
	planId,
	search,
	loaded,
}: {
	planId: string;
	search: Record<string, unknown>;
	loaded: Order | { refused: string; gone?: GoneLine[]; updated?: boolean } | null;
}) {
	const quantity = linkQuantity(search.quantity);
	const items = typeof search.items === "string" ? search.items : "";
	const linkCode = linkInputsOf(search).promoCode ?? "";
	const order = loaded && !("refused" in loaded) ? loaded : null;

	const [elements, setElements] = useState<Promise<WhopConstructor> | null>(
		() => (typeof window !== "undefined" && order ? loadElements() : null),
	);
	const [email, setEmail] = useState<EmailValue>({
		email: "",
		complete: false,
	});
	const [shipping, setShipping] = useState<AddressValue | null>(null);
	const [billing, setBilling] = useState<AddressValue | null>(null);
	const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
	const charge = useChargeControls();
	// A load the browser blocked or lost (an ad blocker, a strict CSP, a bad
	// connection). The provider would otherwise throw it to the router's error
	// boundary and take the order summary down with the payment panel.
	const [elementsFailure, setElementsFailure] = useState<{
		retry: () => void;
	} | null>(null);

	useEffect(() => {
		if (!order || elements) return;
		setElements(loadElements());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [Boolean(order), Boolean(elements)]);

	if (loaded && "refused" in loaded && loaded.gone) {
		return <CartLinesGone gone={loaded.gone} planId={planId} search={search} />;
	}

	if (loaded && "refused" in loaded && loaded.updated) {
		return (
			<CheckoutNotice title="This store was just updated">
				{loaded.refused} <ReloadButton />
			</CheckoutNotice>
		);
	}

	if (loaded && "refused" in loaded) {
		return (
			<CheckoutNotice title="This order can't be checked out">
				{loaded.refused}{" "}
				<a href="/" style={{ color: "var(--brand)" }}>
					Go back to the store
				</a>
				.
			</CheckoutNotice>
		);
	}

	if (!order) {
		return (
			<CheckoutNotice title="We can't find this checkout">
				This product is no longer available.{" "}
				<a href="/" style={{ color: "var(--brand)" }}>
					Go back to the store
				</a>{" "}
				and try again.
			</CheckoutNotice>
		);
	}

	return (
		<WhopElements
			elements={elements}
			environment={ENVIRONMENT}
			onLoadError={(_failure, retry) => setElementsFailure({ retry })}
		>
			<Checkout
				// Keyed on what is being bought, the link's code and how it is paid,
				// not on the `order` object: the loader hands back a new object every
				// time it runs, and a remount wipes the payment details. The payment
				// element can't change its payment setup once created.
				key={`${planId}|${quantity}|${items}|${linkCode}|${paymentSetupKey(order)}`}
				order={order}
				search={search}
				charge={charge}
				elementsFailed={elementsFailure !== null}
				onRetryElements={() => {
					const failure = elementsFailure;
					setElementsFailure(null);
					failure?.retry();
				}}
				buyer={{
					email,
					setEmail,
					shipping,
					setShipping,
					billing,
					setBilling,
					billingSameAsShipping,
					setBillingSameAsShipping,
				}}
			/>
		</WhopElements>
	);
}

function Checkout(props: {
	order: Order;
	search: Record<string, unknown>;
	charge: ChargeControls;
	elementsFailed: boolean;
	onRetryElements: () => void;
	buyer: BuyerEntry;
}) {
	const { order, buyer } = props;
	const paymentsRef = useRef<{ handle: PaymentsHandle | null }>(null);

	const [ready, setReady] = useState(false);
	const [revealed, setRevealed] = useState(false);
	const [panelError, setPanelError] = useState<string | null>(null);
	// Closing a wallet sheet inside the payment element isn't an error.
	const showPanelError = (failure: { code?: string; message: string }) => {
		if (buyerCanceled(failure)) return;
		setPanelError(buyerMessage(failure.message, CHECKOUT_FAILED));
	};
	const [error, setError] = useState<PageError | null>(null);
	const [paymentComplete, setPaymentComplete] = useState(false);
	const [phoneRequired, setPhoneRequired] = useState(false);
	const [phoneDraft, setPhoneDraft] = useState("");
	const phone = billingPhone(phoneDraft);
	const [summaryOpen, setSummaryOpen] = useState(false);
	const [termsAccepted, setTermsAccepted] = useState(false);
	const [paymentChoice, setPaymentChoice] = useState<
		"card" | "apple_pay" | "google_pay"
	>("card");

	// The elements read their seed once, at creation; a change of payment setup
	// remounts the checkout (its key).
	const [emailSeed] = useState(() => buyer.email.email || undefined);
	const [methodConfiguration] = useState(
		() => order.paymentMethodConfiguration,
	);

	const emailValue = buyer.email;
	const shippingValue = buyer.shipping;
	const billingValue = buyer.billing;
	const billingSameAsShipping = buyer.billingSameAsShipping;

	const delivery = shippingValue?.complete
		? addressOf(shippingValue.address)
		: null;
	// A field over Whop's limit leaves no address to price, so the form says
	// which to shorten.
	const deliveryTooLong = shippingValue?.complete
		? addressTooLong(shippingValue.address)
		: null;
	const billingTooLong =
		!billingSameAsShipping && billingValue?.complete
			? addressTooLong(billingValue.address)
			: null;
	const requests = useSheetRequests();
	const router = useRouter();
	const {
		quote,
		quoteError,
		opening,
		deliveryQuoted,
		quoteStalled,
		promoAsked,
		effectiveLinkInputs,
		promoAwaiting,
		promoDraft,
		setPromoDraft,
		promoPending,
		promoError,
		setPromoError,
		refreshQuoteKeepingOrder,
		applyPromo,
		currencyOptions,
		currencyPending,
		currencyError,
		pickCurrency,
		retryQuote,
		quoteToPay,
		submitting,
		runCharge,
		payQuote,
		resendStored,
		elsewhere,
		canStartOver,
		startOver,
		marked,
		buyAgain,
		walletShown,
		payPalButton,
		walletPrimed,
		onWalletPay,
	} = useCheckoutFlow({
		order,
		charge: props.charge,
		search: props.search,
		delivery,
		adaptivePricing: CHECKOUT_SETTINGS.adaptivePricing,
		takesHandedQuote: true,
		setError,
		payerEmail: emailValue.complete ? emailValue.email.trim() : undefined,
		termsAccepted: () =>
			CHECKOUT_SETTINGS.requireTermsAgreement && termsAccepted,
		requests,
		// A line sold out or ran short since the order loaded: loading it
		// again names the line, with its Remove or Update.
		onItemsRefused: () => router.refresh(),
	});

	const termsRequired = CHECKOUT_SETTINGS.requireTermsAgreement;
	// Placeholder policies stand in only for a seller who published none: a
	// read that failed holds the terms box, and payment, until it loads, and one
	// Whop refused holds them for good.
	const termsUnmet =
		termsRequired &&
		(!termsAccepted ||
			Boolean(order.policiesUnread) ||
			Boolean(order.policiesRefused));
	const emailComplete = emailValue.complete;
	const billingComplete = billingSameAsShipping || billingReady(billingValue);
	const shownFormat = shownMoney(order, quote);
	const taxUnavailable = taxFailed(quote);
	const cartLines = useCartStore((state) => state.lines);
	const summaryOrder = useMemo(
		() => withCartImages(order, cartLines),
		[order, cartLines],
	);
	const errorShown = besideTaxRow(error, taxUnavailable);
	// The payment element hides methods whose limits the amount falls outside, so
	// it follows the quote.
	const due = amountDue(order, quote);
	// The order-complete page's address for the confirmation token, as Whop
	// refuses a token whose URL is neither HTTPS nor a loopback host, which the
	// page's own address may not be. Whop sends the buyer back to the charge's
	// own return URL, which carries the attempt's return token too
	// (charge-flow.ts `payQuote`): a charge's URL takes the place of its
	// token's.
	const returnTo = returnUrl(orderTagOf(order));

	function scrollToSection(id: string) {
		if (typeof document === "undefined") return;
		document
			.getElementById(id)
			?.scrollIntoView({ behavior: "smooth", block: "center" });
	}

	function onCompletePurchase() {
		const stored = props.charge.current();
		if (stored) {
			resendStored(stored);
			return;
		}
		const payments = paymentsRef.current?.handle;
		if (!payments) return;
		if (!emailComplete) {
			setError(pageError("Please enter a valid email address."));
			scrollToSection("ck-contact");
			return;
		}
		if (!delivery) {
			setError(pageError(DELIVERY_ADDRESS_NEEDED));
			scrollToSection("ck-delivery");
			return;
		}
		const addressValue = billingSameAsShipping ? shippingValue : billingValue;
		const billingAddress = addressValue
			? billingPayload(addressValue)
			: undefined;
		if (!billingComplete || !addressValue || !billingAddress) {
			setError(
				pageError(
					billingTooLong
						? addressTooLongMessage(billingTooLong)
						: BILLING_ADDRESS_NEEDED,
				),
			);
			scrollToSection(billingSameAsShipping ? "ck-delivery" : "ck-payment");
			return;
		}
		if (!paymentComplete) {
			setError(pageError("Please complete your payment details above."));
			scrollToSection("ck-payment");
			return;
		}
		if (phoneRequired && !phone) {
			setError(
				pageError("Please enter your phone number for this payment method."),
			);
			scrollToSection("ck-payment");
			return;
		}
		if (termsUnmet) {
			setError(pageError("Please agree to the store policies before paying."));
			scrollToSection("ck-payment");
			return;
		}
		// The price is settled before a token is made, so a moved total never
		// spends one. Nothing here needs the click's activation: the element lists
		// no wallets (`OWN_WALLET_BUTTONS`), and the page's own run from their
		// buttons. A long step inside the token (a bank's sign-in) can outlast the
		// quote, so it is checked again after; a quote still good is used as is.
		void runCharge(async (run) => {
			await quoteToPay(delivery);
			const token = await tokenUnlessCanceled(
				payments.createConfirmationToken({
					billingDetails: {
						email: emailValue.email.trim(),
						name: addressName(addressValue.address),
						address: billingAddress,
						...(phoneRequired && phone ? { phone } : {}),
					},
				}),
			);
			if (!token) return;
			const priced = await quoteToPay(delivery);
			await payQuote(
				priced,
				token.confirmationToken,
				delivery,
				() => refreshQuoteKeepingOrder(delivery),
				run,
			);
		});
	}

	const expressVisible =
		!marked &&
		(walletShown.applePay || walletShown.googlePay || walletShown.payPal);
	// The sheet can't tick the store's terms box. The wallets pay through their
	// own payment request, not the payment element, so one that errors or is
	// still loading holds only the card path.
	const walletDisabled =
		!props.charge.stored &&
		(!walletPrimed || promoPending || currencyPending || termsUnmet);
	const leftoverAttempt = props.charge.stored && !submitting;

	useEffect(() => {
		if (paymentChoice === "apple_pay" && !walletShown.applePay) {
			setPaymentChoice("card");
		} else if (paymentChoice === "google_pay" && !walletShown.googlePay) {
			setPaymentChoice("card");
		}
	}, [paymentChoice, walletShown.applePay, walletShown.googlePay]);

	const promoBox = promoShown({
		asked: promoAsked,
		quote,
		entry: STORE.promoCodeEntry,
		error: promoError,
		awaiting: promoAwaiting,
	});
	const appliedPromo = promoBox.applied;
	const promo: PromoControls = {
		...promoBox,
		draft: promoDraft,
		pending: promoPending,
		error: promoError,
		onDraftChange: (value) => {
			setPromoDraft(value);
			setPromoError(null);
		},
		onApply: () => void applyPromo(promoDraft.replace(/\s+/g, "").toUpperCase()),
		onRemove: () => void applyPromo(null),
	};

	const currencies: CurrencyControls | null = CHECKOUT_SETTINGS.adaptivePricing
		? {
				options: currencyOptions,
				pending: currencyPending,
				error: currencyError,
				onPick: (code) => void pickCurrency(code),
			}
		: null;

	const struck = struckSavings(order, quote);

	const totalShown = opening !== null;
	const hasMaskBundle = order.lines.some(
		(line) => line.planId === "plan_IY6bXASo3Gh15",
	);
	const storeBackHref = "/";

	return (
		<div className={`ck${summaryOpen ? " ck-open" : ""}`}>
			<style>{STYLES}</style>
			<CheckoutHeader backHref={storeBackHref} />

			<button
				className="ck-bar"
				type="button"
				onClick={() => setSummaryOpen(!summaryOpen)}
			>
				<span className="ck-bar-label">
					{summaryOpen
						? "Hide order summary"
						: hasMaskBundle
							? "Order summary & free gifts"
							: "Order summary"}
					<svg
						className="ck-bar-chevron"
						aria-hidden="true"
						viewBox="0 0 12 12"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M3 4.5 6 7.5 9 4.5" />
					</svg>
				</span>
				{totalShown ? (
					<span className="ck-bar-totals ck-fade-in">
						{struck > 0 ? (
							<p className="ck-bar-original">
								{money(due.amount + Math.abs(quote?.discount ?? 0) + struck, shownFormat)}
							</p>
						) : null}
						<p className="ck-bar-total">{money(due.amount, shownFormat)}</p>
					</span>
				) : (
					<span className="ck-skel ck-skel-line ck-skel-bar" />
				)}
			</button>

			<BusyRegion busy={submitting} className="ck-bands">
				<div className="ck-band-left">
					<div className="ck-column">
						<ReservationBanner
							isMaskBundle={order.lines.some(
								(line) => line.planId === "plan_IY6bXASo3Gh15",
							)}
						/>
						<LoadingHelp
							waiting={!revealed && !submitting && !props.charge.stored && !marked}
							href={hostedFallbackUrl(order.lines, effectiveLinkInputs)}
						/>
						<Payments
							ref={paymentsRef}
							accountId={order.seller.accountId}
							currency={due.currency}
							amount={due.amount}
							paymentMethodConfiguration={methodConfiguration}
							setupFutureUsage={order.setupFutureUsage}
							returnUrl={returnTo}
							appearance={ELEMENTS_APPEARANCE}
							onLoadingChange={(loading) => setRevealed(!loading)}
							fallback={
								props.elementsFailed ? (
									<p className="ck-panel-error">
										Payment details couldn't load. Check your connection, then{" "}
										<button
											className="ck-link-button"
											type="button"
											onClick={props.onRetryElements}
										>
											try again
										</button>
										.
									</p>
								) : (
									<CheckoutSkeleton />
								)
							}
						>
							<div className={`ck-reveal${revealed ? " ck-revealed" : ""}`}>
								<div
									className={`ck-section ck-express${
										expressVisible ? " ck-express-on" : ""
									}`}
								>
									<div className="ck-checkout-wallets">
										<WalletButtons
											applePay={walletShown.applePay && !marked}
											googlePay={walletShown.googlePay && !marked}
											payPal={walletShown.payPal && !marked}
											payPalButton={payPalButton}
											disabled={walletDisabled}
											onPay={onWalletPay}
										/>
									</div>
									<WalletSaveConsent
										setupFutureUsage={order.setupFutureUsage}
										applePay={walletShown.applePay && !marked}
										googlePay={walletShown.googlePay && !marked}
										payPal={walletShown.payPal && !marked}
									/>
									<p className="ck-or">or pay another way</p>
								</div>

								<div id="ck-contact" className="ck-section">
									<h2 className="ck-heading">Contact</h2>
									<EmailElement
										className="ck-email-slot"
										labelMode="floating"
										defaultValue={emailSeed}
										onChange={buyer.setEmail}
										onError={showPanelError}
									/>
									<EmailMarketingConsent email={emailValue.email} complete={emailValue.complete} items={order.lines.map(({ planId, quantity }) => ({ planId, quantity }))} promoCode={quote?.promoCode ?? null} />
								</div>

								<div id="ck-delivery" className="ck-section">
									<h2 className="ck-heading">Delivery</h2>
									<SeededAddress
										mode="shipping"
										seed={shippingValue}
										allowedCountries={SHIP_COUNTRIES}
										onChange={buyer.setShipping}
										onError={(message) => showPanelError({ message })}
									/>
									{deliveryTooLong ? (
										<p className="ck-error" role="alert">
											{addressTooLongMessage(deliveryTooLong)}
										</p>
									) : null}
								</div>

								<div id="ck-payment" className="ck-section">
									<h2 className="ck-heading">Payment</h2>
									<p className="ck-secure">
										All transactions are secure and encrypted.
									</p>
								</div>

								<div className="ck-section">
									<div className="ck-panel">
										{panelError ? (
											<p className="ck-panel-error">{panelError}</p>
										) : null}
										<div hidden={Boolean(panelError)}>
											<div
												className="ck-pm-box"
												role="radiogroup"
												aria-label="Payment method"
											>
												<div className="ck-pm-item">
													<button
														type="button"
														role="radio"
														aria-checked={paymentChoice === "card"}
														className={`ck-pm-row${paymentChoice === "card" ? " ck-pm-row-active" : ""}`}
														onClick={() => setPaymentChoice("card")}
													>
														<span className="ck-pm-left">
															<span
																className={`ck-pm-radio${paymentChoice === "card" ? " ck-pm-radio-active" : ""}`}
																aria-hidden="true"
															>
																{paymentChoice === "card" ? (
																	<span className="ck-pm-radio-dot" />
																) : null}
															</span>
															<span>Credit card</span>
														</span>
														<span className="ck-pm-badges" aria-hidden="true">
															<svg width="34" height="22" viewBox="0 0 38 24">
																<rect width="38" height="24" rx="4" fill="#1434CB" />
																<text x="19" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="system-ui, sans-serif">VISA</text>
															</svg>
															<svg width="34" height="22" viewBox="0 0 38 24">
																<rect width="38" height="24" rx="4" fill="#1A1F36" />
																<circle cx="15" cy="12" r="6" fill="#EB001B" />
																<circle cx="23" cy="12" r="6" fill="#F79E1B" fillOpacity="0.9" />
															</svg>
															<svg width="34" height="22" viewBox="0 0 38 24">
																<rect width="38" height="24" rx="4" fill="#016FD0" />
																<text x="19" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="system-ui, sans-serif">AMEX</text>
															</svg>
															<span className="ck-pm-more">+5</span>
														</span>
													</button>
													<div className="ck-pm-body" hidden={paymentChoice !== "card"}>
														{/* Card element kept mounted so switching back preserves card inputs;
														wallets stay outside OWN_WALLET_BUTTONS so Safari Apple Pay keeps user gesture. */}
														<PaymentElement
															className="ck-payment-slot"
															fields={PAYMENT_FIELDS}
															wallets={OWN_WALLET_BUTTONS}
															onReady={() => setReady(true)}
															onChange={(payload) => {
																setPaymentComplete(payload.complete);
																setPhoneRequired(
																	Boolean(payload.requiresBillingPhone),
																);
															}}
															onError={showPanelError}
														/>
														<div hidden={!ready}>
															{phoneRequired ? (
																<label className="ck-phone">
																	Phone number
																	<input
																		className="ck-input"
																		type="tel"
																		inputMode="tel"
																		autoComplete="tel"
																		placeholder="+1 415 555 2671"
																		value={phoneDraft}
																		onChange={(event) =>
																			setPhoneDraft(event.target.value)
																		}
																	/>
																	<span className="ck-phone-hint">
																		This payment method needs your phone number,
																		country code first.
																	</span>
																</label>
															) : null}
															<label className="ck-billing-toggle">
																<input
																	type="checkbox"
																	checked={billingSameAsShipping}
																	onChange={(event) =>
																		buyer.setBillingSameAsShipping(
																			event.target.checked,
																		)
																	}
																/>
																Use shipping address as billing address
															</label>
															{billingSameAsShipping ? null : (
																// Under the same <Payments> as everything else, so it
																// shares the branding requirement and the
																// confirmation flow.
																<BillingAddress
																	seed={billingValue}
																	onChange={buyer.setBilling}
																	onError={(message) => showPanelError({ message })}
																/>
															)}
															{billingTooLong ? (
																<p className="ck-error" role="alert">
																	{addressTooLongMessage(billingTooLong)}
																</p>
															) : null}
														</div>
													</div>
												</div>

												{[
													{
														id: "apple_pay" as const,
														label: "Apple Pay",
														enabled: walletShown.applePay,
														badge: (
															<svg width="46" height="24" viewBox="0 0 46 24">
																<rect x="0.5" y="0.5" width="45" height="23" rx="4.5" fill="#FFFFFF" stroke="#CFC1AA" />
																<g transform="translate(8, 5.5) scale(0.5)">
																	<path d="M15.07 12.63c-.03-2.66 2.17-3.94 2.27-4.01-1.24-1.81-3.17-2.06-3.85-2.09-1.62-.17-3.19.97-4.02.97-.83 0-2.1-.95-3.46-.92-1.76.03-3.41 1.05-4.32 2.64-1.86 3.23-.47 8 1.32 10.61.89 1.28 1.93 2.71 3.3 2.66 1.34-.05 1.85-.86 3.46-.86 1.61 0 2.08.86 3.48.83 1.43-.02 2.33-1.29 3.2-2.58 1.03-1.49 1.44-2.94 1.46-3.02-.03-.02-2.8-1.07-2.83-4.22zM12.43 4.86c.73-.89 1.22-2.12 1.09-3.36-1.05.04-2.34.7-3.09 1.58-.67.77-1.26 2.03-1.1 3.23 1.18.09 2.38-.59 3.1-1.45z" fill="#111111" />
																</g>
																<text x="30.5" y="15.5" textAnchor="middle" fill="#111111" fontSize="10" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, system-ui, sans-serif">Pay</text>
															</svg>
														),
													},
													{
														id: "google_pay" as const,
														label: "Google Pay",
														enabled: walletShown.googlePay,
														badge: (
															<svg width="46" height="24" viewBox="0 0 46 24">
																<rect x="0.5" y="0.5" width="45" height="23" rx="4.5" fill="#FFFFFF" stroke="#CFC1AA" />
																<text x="11.5" y="15.5" textAnchor="middle" fill="#4285F4" fontSize="10.5" fontWeight="800" fontFamily="system-ui, sans-serif">G</text>
																<text x="27.5" y="15.5" textAnchor="middle" fill="#3C4043" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">Pay</text>
															</svg>
														),
													},
												]
													.filter((option) => option.enabled && !marked)
													.map((option) => {
														const selected = paymentChoice === option.id;
														return (
															<div key={option.id} className="ck-pm-item">
																<button
																	type="button"
																	role="radio"
																	aria-checked={selected}
																	className={`ck-pm-row${selected ? " ck-pm-row-active" : ""}`}
																	onClick={() => setPaymentChoice(option.id)}
																>
																	<span className="ck-pm-left">
																		<span
																			className={`ck-pm-radio${selected ? " ck-pm-radio-active" : ""}`}
																			aria-hidden="true"
																		>
																			{selected ? (
																				<span className="ck-pm-radio-dot" />
																			) : null}
																		</span>
																		<span>{option.label}</span>
																	</span>
																	<span className="ck-pm-badges" aria-hidden="true">
																		{option.badge}
																	</span>
																</button>
																{selected ? (
																	<div className="ck-pm-wallet-body">
																		<p className="ck-pm-wallet-title">
																			Express {option.label} Checkout
																		</p>
																		<p className="ck-pm-wallet-desc">
																			After clicking "Pay with {option.label}", {option.label} will open to complete your purchase securely.
																		</p>
																	</div>
																) : null}
															</div>
														);
													})}
											</div>
										</div>
									</div>
									{termsRequired && order.policiesRefused ? (
										<p className="ck-error" role="alert">
											{PAYMENTS_UNAVAILABLE}
										</p>
									) : termsRequired && order.policiesUnread ? (
										<p className="ck-error" role="alert">
											We couldn't load the store's policies.{" "}
											<button
												className="ck-link-button"
												type="button"
												onClick={() => router.refresh()}
											>
												Try again
											</button>
										</p>
									) : termsRequired ? (
										<TermsAgreement
											seller={order.seller.name || "the seller"}
											documents={
												order.sellerDocuments?.length
													? order.sellerDocuments
													: STORE.policyLinks.filter((link) => link.inTerms)
											}
											checked={termsAccepted}
											onChange={setTermsAccepted}
										/>
									) : null}
									{taxUnavailable ? (
										<p className="ck-error">
											We couldn't calculate tax for your order.
											<button
												className="ck-link-button"
												type="button"
												onClick={retryQuote}
											>
												Try again
											</button>
										</p>
									) : null}
									{quoteError ? (
										<p className="ck-error">
											{quoteError}
											{storeUpdated(quoteError) ? (
												<>
													{" "}
													<ReloadButton />
												</>
											) : null}
											{quoteStalled ? (
												<>
													{" "}
													<button
														className="ck-link-button"
														type="button"
														onClick={retryQuote}
													>
														Try again
													</button>
												</>
											) : null}
											{appliedPromo ? (
												<>
													{" "}
													<button
														className="ck-link-button"
														type="button"
														disabled={promoPending}
														onClick={() => void applyPromo(null)}
													>
														Remove the code {appliedPromo}
													</button>
												</>
											) : null}
										</p>
									) : null}
									{errorShown ? (
										<p className="ck-error" role="alert">
											{errorShown}
											{storeUpdated(errorShown) ? (
												<>
													{" "}
													<ReloadButton />
												</>
											) : null}
											{error?.continueTo ? (
												<>
													{" "}
													<a href={error.continueTo}>{CONTINUE_TO_BANK}</a>
												</>
											) : null}
										</p>
									) : null}
									{leftoverAttempt && !marked ? (
										<AttemptNote
											elsewhere={elsewhere}
											pending={!error}
											canStartOver={canStartOver}
											onStartOver={startOver}
										/>
									) : null}
									{marked ? (
										<OrderMarkNote mark={marked} onBuyAgain={buyAgain} />
									) : null}
									{(() => {
										const subEntries = order.lines
											.map((line) => ({ line, sub: subscriptionPlanInfo(line.planId) }))
											.filter((e): e is { line: (typeof order.lines)[number]; sub: NonNullable<ReturnType<typeof subscriptionPlanInfo>> } => Boolean(e.sub));
										if (!subEntries.length || marked) return null;
										const scheduleText = subEntries
											.map(({ sub }) => `£${sub.refillGbp.toFixed(2)} every ${sub.days} days`)
											.join(" + ");
										return (
											<p className="ck-sub-disclosure">
												Your order includes an <strong>automatically renewing filter subscription</strong>. By completing your purchase, you agree to be charged{" "}
												<strong>{scheduleText}</strong> after your initial {subEntries[0]!.sub.days}-day period until you pause or cancel. Cancel anytime by emailing{" "}
												<a href="mailto:support@buudy.co.uk">support@buudy.co.uk</a>.
											</p>
										);
									})()}
									<button
										hidden={Boolean(marked)}
										className="ck-submit"
										type="button"
										disabled={
											paymentChoice === "card"
												? submitting ||
													props.elementsFailed ||
													Boolean(panelError) ||
													promoPending ||
													currencyPending ||
													(!props.charge.stored && (!ready || taxUnavailable))
												: walletDisabled
										}
										onClick={() => {
											if (paymentChoice === "apple_pay") {
												onWalletPay("apple_pay");
											} else if (paymentChoice === "google_pay") {
												onWalletPay("google_pay");
											} else {
												onCompletePurchase();
											}
										}}
									>
										{submitting
											? "Processing payment…"
											: props.charge.stored
												? "Confirm my payment"
												: paymentChoice === "apple_pay"
													? totalShown
														? `Pay with Apple Pay · ${money(due.amount, shownFormat)}`
														: "Pay with Apple Pay"
													: paymentChoice === "google_pay"
														? totalShown
															? `Pay with Google Pay · ${money(due.amount, shownFormat)}`
															: "Pay with Google Pay"
														: totalShown
															? `Pay now · ${money(due.amount, shownFormat)}`
															: "Pay now"}
									</button>
									<p className="ck-pay-reassure" hidden={Boolean(marked)}>
										<svg
											width="13"
											height="13"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-hidden="true"
										>
											<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
											<path d="M7 11V7a5 5 0 0 1 10 0v4" />
										</svg>
										<span>
											256-Bit SSL Encrypted · Fast Free Delivery
										</span>
									</p>
									{/* The branding notice is REQUIRED: every other payments
								element holds its reveal until it is mounted, and
								confirmation refuses without it on the page. */}
									<div data-busy-exempt>
										<BrandingElement className="ck-branding" />
									</div>
								</div>
							</div>
						</Payments>

						<div className="ck-policies">
							{STORE.policyLinks.map((link) => (
								<a key={link.href} href={link.href}>
									{link.label}
								</a>
							))}
						</div>
					</div>
				</div>

				<div className="ck-band-right">
					<OrderSummary
						order={summaryOrder}
						quote={quote}
						promo={promo}
						currencies={currencies}
					/>
				</div>
			</BusyRegion>
		</div>
	);
}
