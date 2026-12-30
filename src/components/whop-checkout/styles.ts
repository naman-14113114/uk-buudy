export const WALLET_BUTTON_STYLES = `
.ck-wallet-consent { margin: 8px 0 0; font-size: 12px; line-height: 1.45; color: #5C435E; }
.ck-apple-pay { display: block; width: 100%; height: 48px; padding: 0; border: 0; border-radius: 10px; cursor: pointer; appearance: none; background-color: #000000; background-image: url("https://content.whop.com/payment_methods/apple-pay/submit_buttons/light.svg"); background-repeat: no-repeat; background-position: center; background-size: auto 100%; }
@supports (-webkit-appearance: -apple-pay-button) { .ck-apple-pay { background: none; -webkit-appearance: -apple-pay-button; -apple-pay-button-type: plain; -apple-pay-button-style: black; } }
.ck-apple-pay:disabled { opacity: 0.45; cursor: not-allowed; }
.ck-google-pay { display: block; width: 100%; height: 48px; margin-top: 10px; padding: 0; border: 0; border-radius: 10px; cursor: pointer; appearance: none; background-color: #000000; background-image: url("https://content.whop.com/payment_methods/google-pay/submit_buttons/light.svg"); background-repeat: no-repeat; background-position: center; background-size: auto 100%; }
.ck-google-pay:disabled { opacity: 0.45; cursor: not-allowed; }
.ck-paypal { display: block; width: 100%; height: 48px; margin-top: 10px; padding: 0; border: 0; border-radius: 10px; cursor: pointer; appearance: none; background-color: #ffc439; background-repeat: no-repeat; background-position: center; background-size: auto 100%; color: #111111; font-family: inherit; font-size: 16px; font-weight: 600; }
.ck-paypal:disabled { opacity: 0.45; cursor: not-allowed; }
`;

export const BUSY_STYLES = `
.ck-busy > * { transition: opacity 0.2s ease; }
.ck-busy[aria-busy="true"] > * { opacity: 0.6; }
@media (prefers-reduced-motion: reduce) { .ck-busy > * { transition: none; } }
`;

export function checkoutStyles(store: {
	brandColor: string;
	pageBackground: string;
}): string {
	return `
.ck {
	--brand: ${store.brandColor};
	--gold: #AD8F50;
	--gold-text: #8A6427;
	--gold-light: #E5BF81;
	--page-bg: ${store.pageBackground};
	--summary-bg: #FAF8F5;
	--cream: #FAF5EE;
	--border: #E8DEC8;
	--ink: #2E102F;
	--muted: #5C435E;
	color: var(--ink);
	font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
	-webkit-font-smoothing: antialiased;
}
.ck, .ck *, .ck *::before, .ck *::after { box-sizing: border-box; }
.ck-header {
	background: var(--cream);
	border-bottom: 1px solid var(--border);
}
.ck-header-accent {
	height: 3px;
	background: linear-gradient(90deg, var(--brand) 0%, var(--gold) 50%, var(--brand) 100%);
}
.ck-header-inner {
	max-width: 1040px;
	margin: 0 auto;
	padding: 16px 20px 14px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
	text-align: center;
}
.ck-wordmark {
	display: block;
	width: auto;
	height: 42px;
	object-fit: contain;
}
.ck-social-pill {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	padding: 5px 14px 5px 7px;
	border-radius: 999px;
	background: #EFE8F8;
	border: 1px solid #DDD1EE;
	font-size: 12.5px;
	font-weight: 600;
	color: var(--ink);
}
.ck-avatars { display: flex; align-items: center; }
.ck-avatars img {
	width: 24px;
	height: 24px;
	border-radius: 50%;
	object-fit: cover;
	border: 2px solid #FFFFFF;
	margin-left: -6px;
	background: #FFFFFF;
}
.ck-avatars img:first-child { margin-left: 0; }
.ck-trust-strip {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 14px;
	font-size: 12px;
	font-weight: 500;
	color: var(--muted);
}
.ck-trust-item {
	display: inline-flex;
	align-items: center;
	gap: 5px;
}
.ck-trust-item svg { color: var(--gold-text); flex-shrink: 0; }
.ck-trust-sep { color: #D4C5AC; }
.ck-bands {
	display: flex;
	min-height: calc(100vh - 130px);
	background: linear-gradient(to right, var(--page-bg) 0 53.5%, var(--summary-bg) 53.5% 100%);
}
.ck-band-left {
	display: flex;
	justify-content: flex-end;
	width: 53.5%;
	padding: 32px 40px 80px 20px;
}
.ck-band-right {
	width: 46.5%;
	padding: 32px 20px 80px 40px;
	border-left: 1px solid var(--border);
}
.ck-column { width: 100%; max-width: 500px; }
.ck-summary { position: sticky; top: 28px; width: 100%; max-width: 416px; display: flex; flex-direction: column; gap: 16px; }
.ck-urgency {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	padding: 12px 15px;
	margin-bottom: 24px;
	border-radius: 14px;
	background: var(--cream);
	border: 1px solid var(--border);
}
.ck-urgency-copy {
	display: flex;
	align-items: center;
	gap: 9px;
	font-size: 13px;
	line-height: 1.4;
	color: var(--ink);
}
.ck-urgency-copy svg { color: var(--gold-text); flex-shrink: 0; }
.ck-urgency-copy strong { font-weight: 700; }
.ck-timer-pill {
	flex-shrink: 0;
	padding: 5px 10px;
	border-radius: 8px;
	background: #251429;
	color: var(--gold-light);
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11.5px;
	font-weight: 700;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
}
.ck-section { margin-bottom: 26px; }
.ck-heading {
	margin: 0 0 12px;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 20px;
	font-weight: 600;
	color: var(--ink);
}
.ck-express { display: none; }
.ck-express-on { display: block; margin-bottom: 22px; }
.ck-checkout-wallets { display: flex; gap: 10px; }
.ck-checkout-wallets > button { flex: 1 1 0; min-width: 0; margin-top: 0; }
@media (max-width: 480px) {
	.ck-checkout-wallets { flex-direction: column; }
	.ck-checkout-wallets > button { flex: none; }
}
${WALLET_BUTTON_STYLES}
.ck-or {
	display: flex;
	align-items: center;
	gap: 12px;
	margin: 14px 0 0;
	font-size: 12.5px;
	color: var(--muted);
}
.ck-or::before, .ck-or::after { content: ""; flex: 1; height: 1px; background: var(--border); }
.ck-email-slot { min-height: 49px; }
.ck-email-slot, .ck-address-slot, .ck-payment-slot { margin-left: -4px; margin-right: -4px; }
.ck-address-slot { min-height: 60px; }
.ck-secure { margin: 0; font-size: 13.5px; color: var(--muted); }
.ck-section:has(> .ck-secure) { margin-bottom: 14px; }
.ck-section:has(> .ck-secure) .ck-heading { margin-bottom: 4px; }
.ck-panel { padding: 0; }
.ck-skel { display: block; background: #EFE8DC; border-radius: 10px; animation: ck-skel-pulse 1.4s ease-in-out infinite; }
.ck-skel-form { display: flex; flex-direction: column; gap: 12px; }
.ck-skel-field { height: 50px; }
.ck-skel-gap { margin-top: 24px; }
.ck-skel-panel { height: 196px; border-radius: 12px; }
.ck-skel-button { height: 52px; border-radius: 14px; }
.ck-reveal { opacity: 0; transform: translateY(4px); transition: opacity 220ms ease-out, transform 220ms ease-out; }
.ck-revealed { opacity: 1; transform: none; }
.ck-skel-item { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
.ck-skel-thumb { width: 64px; height: 64px; flex: none; border-radius: 14px; }
.ck-skel-line { height: 14px; width: 60%; }
.ck-skel-total { margin-top: 20px; width: 100%; }
.ck-skel-bar { width: 64px; }
.ck-fade-in { animation: ck-fade-in 220ms ease-out both; }
@keyframes ck-fade-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ck-skel-pulse { 50% { opacity: 0.55; } }
@media (prefers-reduced-motion: reduce) { .ck-skel { animation: none; } .ck-billing-reveal { transition: none; } .ck-reveal { transform: none; transition: none; } .ck-fade-in { animation: none; } }
.ck-panel-error { margin: 0; font-size: 14px; color: #b3261e; }
.ck-payment-slot { min-height: 120px; }
.ck-pm-box {
	border: 1px solid #DFD4C0;
	border-radius: 12px;
	background: #FFFFFF;
	overflow: hidden;
}
.ck-pm-item + .ck-pm-item { border-top: 1px solid #E8DFCE; }
.ck-pm-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	width: 100%;
	padding: 14px 16px;
	border: 0;
	background: #FFFFFF;
	font-family: inherit;
	font-size: 14.5px;
	font-weight: 600;
	color: var(--ink);
	text-align: left;
	cursor: pointer;
	transition: background-color 0.15s ease;
}
.ck-pm-row:hover { background: #FDFBF7; }
.ck-pm-row-active {
	background: #FBF6EE;
}
.ck-pm-left { display: flex; align-items: center; gap: 11px; min-width: 0; }
.ck-pm-radio {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 18px;
	height: 18px;
	border-radius: 999px;
	border: 1.5px solid #C8B9A0;
	background: #FFFFFF;
	flex-shrink: 0;
}
.ck-pm-radio-active { border-color: var(--brand); background: var(--brand); }
.ck-pm-radio-dot {
	width: 6px;
	height: 6px;
	border-radius: 999px;
	background: #FFFFFF;
}
.ck-pm-badges { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; }
.ck-pm-more {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	height: 22px;
	padding: 0 6px;
	border: 1px solid #DFD4C0;
	border-radius: 4px;
	background: #FAF7F2;
	font-size: 11px;
	font-weight: 700;
	color: var(--muted);
}
.ck-pm-body {
	padding: 14px 16px 16px;
	background: #FAF7F2;
	border-top: 1px solid #E8DFCE;
}
.ck-pm-wallet-body {
	display: flex;
	flex-direction: column;
	gap: 6px;
	padding: 14px 16px;
	background: #FAF7F2;
	border-top: 1px solid #E8DFCE;
	font-size: 13px;
	line-height: 1.45;
	color: var(--muted);
}
.ck-pm-wallet-title { margin: 0; font-weight: 600; color: var(--ink); font-size: 13.5px; }
.ck-pm-wallet-desc { margin: 0; }
.ck-billing-toggle { display: flex; align-items: center; gap: 8px; margin-top: 14px; font-size: 14px; color: var(--ink); cursor: pointer; }
.ck-billing-toggle input { flex: 0 0 auto; margin: 0; }
.ck-billing-fields { padding-top: 14px; }
.ck-phone { display: grid; gap: 6px; margin-top: 14px; font-size: 14px; font-weight: 500; color: var(--ink); }
.ck-phone-hint { font-size: 12px; font-weight: 400; color: var(--muted); }
.ck-billing-reveal { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 120ms ease-out, opacity 100ms ease-out 20ms; }
.ck-billing-reveal > .ck-billing-fields { min-height: 0; overflow: hidden; }
.ck-billing-reveal:not(.is-loading) { grid-template-rows: 1fr; opacity: 1; }
.ck-billing-reveal.is-open > .ck-billing-fields { overflow: visible; }
.ck-input {
	display: block;
	width: 100%;
	height: 48px;
	padding: 0 13px;
	border: 1px solid #DFD4C0;
	border-radius: 10px;
	background: #FFFFFF;
	font-family: inherit;
	font-size: 14px;
	color: var(--ink);
}
.ck-input:focus { outline: 2px solid var(--brand); outline-offset: -1px; }
.ck-terms { display: flex; align-items: flex-start; gap: 8px; margin-top: 14px; font-size: 13.5px; color: var(--ink); }
.ck-terms input { flex: 0 0 auto; margin: 1px 0 0; }
.ck-billing-toggle input, .ck-terms input {
	width: 20px;
	height: 20px;
	border: 1px solid #CFC1AA;
	border-radius: 6px;
	background: #FFFFFF center / 14px 14px no-repeat;
	appearance: none;
	-webkit-appearance: none;
	cursor: pointer;
}
.ck-billing-toggle input:checked, .ck-terms input:checked {
	border-color: var(--brand);
	background-color: var(--brand);
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%23ffffff' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.5 6.2 5 8.5 9.5 3.5'/%3E%3C/svg%3E");
}
.ck-billing-toggle input:focus-visible, .ck-terms input:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
.ck-terms a { color: var(--brand); text-decoration: underline; }
.ck-link-button { margin-top: 10px; padding: 0; border: 0; background: none; font-family: inherit; font-size: 13.5px; color: var(--brand); text-decoration: underline; cursor: pointer; }
.ck-link-button:disabled { opacity: 0.5; cursor: not-allowed; }
.ck-charged { margin: 10px 0 0; font-size: 12px; color: var(--muted); }
.ck-error {
	margin: 14px 0 0;
	padding: 10px 13px;
	border-radius: 10px;
	background: #FDF0EE;
	border: 1px solid #F3C4BF;
	font-size: 13.5px;
	font-weight: 500;
	color: #B3261E;
}
.ck-error .ck-link-button { margin: 0 0 0 4px; color: #B3261E; }
.ck-submit {
	width: 100%;
	height: 54px;
	margin-top: 24px;
	border: 1px solid var(--gold);
	border-radius: 14px;
	background: linear-gradient(135deg, #2E102F 0%, #441946 100%);
	color: var(--gold-light);
	font-family: inherit;
	font-size: 16px;
	font-weight: 700;
	letter-spacing: 0.01em;
	cursor: pointer;
	box-shadow: 0 10px 24px rgba(46, 16, 47, 0.18);
	transition: transform 0.15s ease, opacity 0.18s ease;
}
.ck-submit:hover:not(:disabled) { transform: translateY(-1px); opacity: 0.96; }
.ck-submit:disabled { opacity: 0.65; cursor: not-allowed; box-shadow: none; }
.ck-pay-reassure {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	margin-top: 11px;
	font-size: 12px;
	font-weight: 500;
	color: var(--muted);
}
.ck-pay-reassure svg { color: var(--gold-text); flex-shrink: 0; }
/* REQUIRED by Whop Elements SDK ([BRANDING_HIDDEN] / elementFromPoint guard):
   Always keep .ck-branding visible, unclipped, full opacity, min-height >= 20px, and unoccluded. */
.ck-branding {
	margin-top: 12px;
	min-height: 24px;
	opacity: 1;
	visibility: visible;
	position: relative;
}
.ck-policies {
	display: flex;
	flex-wrap: wrap;
	gap: 14px 18px;
	margin-top: 32px;
	padding-top: 20px;
	border-top: 1px solid var(--border);
}
.ck-policies a { font-size: 12.5px; color: var(--muted); text-decoration: underline; }
.ck-summary-card {
	background: #FFFFFF;
	border: 1px solid var(--border);
	border-radius: 18px;
	padding: 20px;
	box-shadow: 0 10px 26px rgba(46, 16, 47, 0.04);
}
.ck-summary-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-bottom: 14px;
	margin-bottom: 16px;
	border-bottom: 1px solid var(--border);
}
.ck-summary-title {
	margin: 0;
	font-family: "Playfair Display", Georgia, serif;
	font-size: 18px;
	font-weight: 600;
	color: var(--ink);
}
.ck-summary-count {
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 11px;
	font-weight: 600;
	color: var(--gold-text);
	background: var(--cream);
	border: 1px solid var(--border);
	padding: 3px 9px;
	border-radius: 999px;
}
.ck-line { display: flex; align-items: flex-start; gap: 12px; }
.ck-line + .ck-line { margin-top: 16px; }
.ck-thumb-wrap { position: relative; flex: 0 0 auto; }
.ck-thumb {
	display: block;
	width: 62px;
	height: 62px;
	object-fit: cover;
	border: 1px solid var(--border);
	border-radius: 14px;
	background: var(--cream);
}
.ck-thumb-empty { background: #EFE8DC; }
.ck-badge {
	position: absolute;
	top: -6px;
	right: -6px;
	display: flex;
	align-items: center;
	justify-content: center;
	min-width: 20px;
	height: 20px;
	padding: 0 5px;
	border-radius: 999px;
	background: var(--brand);
	color: var(--gold-light);
	border: 2px solid #FFFFFF;
	font-size: 11px;
	font-weight: 700;
}
.ck-line-body { flex: 1; min-width: 0; }
.ck-line-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--ink); }
.ck-line-subtitle { margin: 2px 0 0; font-size: 12px; color: var(--muted); }
.ck-line-prices { text-align: right; flex-shrink: 0; }
.ck-line-original { margin: 0; font-size: 12px; color: #8C7A8E; text-decoration: line-through; }
.ck-line-price { margin: 0; font-size: 14.5px; font-weight: 700; color: var(--ink); }
.ck-gifts {
	margin-top: 14px;
	padding-top: 12px;
	border-top: 1px dashed var(--border);
	display: grid;
	gap: 8px;
}
.ck-gifts-heading {
	margin: 0;
	font-family: "JetBrains Mono", ui-monospace, monospace;
	font-size: 10px;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: #0F6B43;
}
.ck-gift-card {
	display: flex;
	align-items: center;
	gap: 9px;
	padding: 7px 9px;
	border-radius: 10px;
	background: var(--cream);
	border: 1px solid var(--border);
}
.ck-gift-thumb {
	width: 34px;
	height: 34px;
	border-radius: 7px;
	object-fit: cover;
	flex-shrink: 0;
	background: #FFFFFF;
}
.ck-gift-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.ck-gift-name { font-size: 12px; font-weight: 600; color: var(--ink); line-height: 1.25; }
.ck-gift-sub { font-size: 10.5px; color: var(--muted); margin-top: 1px; }
.ck-gift-right { text-align: right; flex-shrink: 0; }
.ck-gift-struck { display: block; font-size: 10.5px; color: #8C7A8E; text-decoration: line-through; }
.ck-gift-free {
	display: inline-block;
	padding: 1px 6px;
	border-radius: 999px;
	background: #E6F7EC;
	color: #0F6B43;
	font-size: 10px;
	font-weight: 700;
	letter-spacing: 0.03em;
}
.ck-promo {
	margin-top: 18px;
	padding: 12px;
	border-radius: 12px;
	background: #FFFAF5;
	border: 1.5px dashed #D6A87C;
}
.ck-promo-collapsed {
	padding: 0;
	border-style: solid;
	border-width: 1px;
	border-color: var(--border);
	background: #FFFFFF;
}
.ck-promo-toggle {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	width: 100%;
	padding: 11px 13px;
	border: 0;
	background: none;
	font-family: inherit;
	font-size: 13px;
	font-weight: 600;
	color: var(--ink);
	cursor: pointer;
	text-align: left;
}
.ck-promo-toggle:hover { color: var(--gold-text); }
.ck-promo-toggle-open { padding: 0 0 10px; }
.ck-promo-toggle-label { display: inline-flex; align-items: center; gap: 7px; }
.ck-promo-toggle-label svg { color: var(--gold-text); flex-shrink: 0; }
.ck-promo-chevron { color: var(--muted); transition: transform 150ms ease-out; flex-shrink: 0; }
.ck-promo-chevron-open { transform: rotate(180deg); }
.ck-promo-form { display: flex; gap: 8px; }
.ck-promo-form .ck-input { height: 42px; font-size: 13.5px; }
.ck-promo-apply {
	flex: 0 0 auto;
	height: 42px;
	padding: 0 15px;
	border: 0;
	border-radius: 9px;
	background: var(--brand);
	color: var(--gold-light);
	font-family: inherit;
	font-size: 13px;
	font-weight: 600;
	cursor: pointer;
}
.ck-promo-apply:disabled { opacity: 0.45; cursor: not-allowed; }
.ck-promo-applied { display: flex; align-items: center; justify-content: space-between; font-size: 13.5px; }
.ck-promo-chip {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 4px 10px;
	border-radius: 8px;
	background: #FFFFFF;
	border: 1px solid var(--border);
	color: var(--ink);
	font-weight: 700;
	font-size: 12.5px;
}
.ck-promo-chip svg { color: var(--gold-text); }
.ck-promo-applied .ck-link-button { margin-top: 0; color: #B3261E; font-size: 12.5px; }
.ck-promo-error { margin: 8px 0 0; font-size: 12.5px; color: #B3261E; }
.ck-promo-note { margin: 0; font-size: 13px; color: var(--ink); }
.ck-totals {
	margin-top: 18px;
	padding-top: 14px;
	border-top: 1px solid var(--border);
}
.ck-total-row { display: flex; justify-content: space-between; font-size: 13.5px; color: var(--muted); }
.ck-total-row + .ck-total-row { margin-top: 8px; }
.ck-total-discount, .ck-total-free { color: #0F6B43; font-weight: 700; }
.ck-grand {
	display: flex;
	justify-content: space-between;
	align-items: baseline;
	margin-top: 14px;
	padding-top: 14px;
	border-top: 1px solid var(--border);
	font-family: "Playfair Display", Georgia, serif;
	font-size: 19px;
	font-weight: 700;
	color: var(--ink);
}
.ck-grand-amount { transition: color 0.2s; }
.ck-grand-amount[aria-busy] { color: var(--muted); }
.ck-currency-toggle {
	display: block;
	margin: 8px 0 0 auto;
	padding: 0;
	border: 0;
	background: none;
	font-family: inherit;
	font-size: 12px;
	color: var(--muted);
	text-align: right;
	text-decoration: underline;
	cursor: pointer;
}
.ck-currency-toggle:hover { color: var(--ink); }
.ck-currency-toggle:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
.ck-currency-toggle:disabled { opacity: 0.5; cursor: not-allowed; }
.ck-savings {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-top: 12px;
	padding: 9px 12px;
	border-radius: 10px;
	background: var(--cream);
	border: 1px solid var(--border);
	font-size: 12.5px;
	font-weight: 700;
	color: var(--ink);
}
.ck-savings-label { display: flex; align-items: center; gap: 6px; color: var(--gold-text); }
.ck-tax { margin: 10px 0 0; font-size: 11.5px; color: var(--muted); }
.ck-sub-meta { margin-top: 6px; display: flex; flex-direction: column; gap: 3px; }
.ck-sub-pill {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	width: fit-content;
	padding: 2px 8px;
	border-radius: 999px;
	border: 1px solid rgba(184, 149, 86, 0.55);
	background: #FBF6EE;
	color: var(--ink);
	font-size: 10.5px;
	font-weight: 700;
	letter-spacing: 0.03em;
	text-transform: uppercase;
}
.ck-sub-schedule { margin: 0; font-size: 11.5px; color: var(--ink); line-height: 1.4; }
.ck-sub-note { margin: 0; font-size: 11px; color: var(--muted); line-height: 1.35; }
.ck-payment-summary {
	margin-top: 12px;
	padding: 11px 12px;
	border-radius: 10px;
	border: 1px solid rgba(184, 149, 86, 0.45);
	background: #FBF6EE;
	font-size: 12px;
	color: var(--ink);
}
.ck-payment-summary-title { margin: 0 0 6px; font-weight: 700; font-size: 12px; color: var(--ink); }
.ck-payment-summary-sub { font-weight: 500; color: var(--muted); }
.ck-payment-summary-row {
	margin: 3px 0 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	font-size: 12px;
	color: var(--ink);
}
.ck-payment-summary-foot { margin: 6px 0 0; font-size: 10.5px; line-height: 1.4; color: var(--muted); }
.ck-sub-disclosure {
	margin: 0 0 12px;
	padding: 10px 12px;
	border-radius: 10px;
	border: 1px solid rgba(184, 149, 86, 0.4);
	background: #FBF6EE;
	font-size: 11.5px;
	line-height: 1.45;
	color: var(--muted);
}
.ck-sub-disclosure strong { color: var(--ink); }
.ck-sub-disclosure a { color: var(--ink); text-decoration: underline; }
.ck-ba-card {
	background: #FFFFFF;
	border: 1px solid var(--border);
	border-radius: 18px;
	padding: 16px;
	box-shadow: 0 10px 26px rgba(46, 16, 47, 0.04);
}
.ck-ba-title {
	display: flex;
	align-items: center;
	gap: 7px;
	margin: 0 0 12px;
	font-size: 13.5px;
	font-weight: 700;
	color: var(--ink);
	line-height: 1.35;
}
.ck-ba-title svg { flex-shrink: 0; }
.ck-ba-photo-wrap {
	position: relative;
	width: 100%;
	aspect-ratio: 1 / 1;
	border-radius: 10px;
	overflow: hidden;
	background: var(--page-bg);
	margin-bottom: 12px;
	border: 1px solid var(--border);
}
.ck-ba-photo {
	position: absolute;
	inset: 0;
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
	opacity: 0;
	transition: opacity 0.45s ease;
}
.ck-ba-photo-active { opacity: 1; z-index: 1; }
@media (prefers-reduced-motion: reduce) { .ck-ba-photo { transition: none; } }
.ck-ba-badge {
	position: absolute;
	bottom: 10px;
	padding: 3px 10px;
	border-radius: 5px;
	font-size: 10.5px;
	font-weight: 700;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	z-index: 2;
}
.ck-ba-badge-day1 {
	left: 10px;
	background: rgba(17, 24, 39, 0.8);
	color: #FFFFFF;
	border: 1px solid rgba(255, 255, 255, 0.25);
}
.ck-ba-badge-week3 {
	right: 10px;
	background: rgba(46, 16, 47, 0.92);
	color: #FFFFFF;
	border: 1px solid var(--gold);
}
.ck-ba-stars-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 7px; }
.ck-ba-stars { display: flex; align-items: center; gap: 3px; color: #C59234; }
.ck-ba-concern { font-size: 11px; font-weight: 600; color: var(--gold-text); }
.ck-ba-quote { margin: 0 0 10px; min-height: 57px; font-size: 12.5px; line-height: 1.5; color: var(--ink); font-style: italic; }
.ck-ba-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ck-ba-author { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--muted); }
.ck-ba-verified { display: inline-flex; align-items: center; gap: 4px; color: #0F6B43; font-weight: 600; font-size: 11.5px; }
.ck-ba-dots { display: flex; align-items: center; gap: 5px; }
.ck-ba-dot {
	width: 6px;
	height: 6px;
	padding: 0;
	border: 0;
	border-radius: 999px;
	background: #D8CBB4;
	cursor: pointer;
	transition: width 0.2s ease, background-color 0.2s ease;
}
.ck-ba-dot-active { width: 16px; background: var(--brand); }
.ck-bar { display: none; }
@media (max-width: 900px) {
	.ck-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		min-height: 62px;
		padding: 10px 16px;
		background: var(--summary-bg);
		border: 0;
		border-bottom: 1px solid var(--border);
		font-family: inherit;
		cursor: pointer;
	}
	.ck-bar-label { display: flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: var(--ink); }
	.ck-bar-chevron { width: 13px; height: 13px; color: var(--brand); transition: transform 150ms ease-out; }
	.ck-open .ck-bar-chevron { transform: rotate(180deg); }
	.ck-bar-totals { text-align: right; }
	.ck-bar-original { margin: 0; font-size: 11.5px; color: #8C7A8E; text-decoration: line-through; }
	.ck-bar-total { margin: 0; font-size: 15px; font-weight: 700; color: var(--ink); }
	.ck-bands { display: flex; flex-direction: column; min-height: 0; background: var(--page-bg); }
	.ck-band-left { display: block; width: 100%; padding: 20px 16px 48px; }
	.ck-band-right { display: none; width: 100%; padding: 18px 16px 24px; background: var(--summary-bg); border-left: 0; border-bottom: 1px solid var(--border); order: -1; }
	.ck-open .ck-band-right { display: block; }
	.ck-column, .ck-summary { position: static; width: 100%; max-width: none; }
	.ck-urgency { flex-direction: column; align-items: flex-start; gap: 8px; }
}
`;
}
