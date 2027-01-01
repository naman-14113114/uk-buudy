import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { OrderSummary } from "../src/components/whop-checkout/OrderSummary";
import { OrderCompletePageClient } from "../src/components/whop-checkout/OrderCompletePageClient";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { POST as prepare } from "../src/app/api/checkout/prepare/route";
import { checkoutPost, hasAccess } from "../src/lib/whop-checkout/access.server";
import { buildProductCartLines, calculateCartTotals, canCombinePromos, normalizeCartLines } from "../src/lib/cart";
import { getProductById } from "../src/data/products";
import { paymentOutcome, learnedState } from "../src/lib/whop-checkout/payment-state";
import { chargeFor, createReturnRefusals, refusalOf, quoteItems, stateOfStatus } from "../src/lib/whop-checkout/order.handlers";
import { completionUrl } from "../src/lib/whop-checkout/charge-attempt";

const origin = "https://www.buudy.co.uk";
const post = (path: string, body: unknown, cookie = "") => new NextRequest(origin + path, {
  headers: { origin, cookie, "content-type": "application/json" },
  method: "POST", body: JSON.stringify(body),
});
test("cart and stored serum prices agree with £49 per bottle", () => {
  for (const quantity of [1, 3, 6]) {
    const lines = buildProductCartLines(getProductById("buudy-light-activating-hyaluronic-serum")!, quantity);
    assert.equal(calculateCartTotals(lines).totalCents, 4900 * quantity);
    const old = lines.map(line => ({ ...line, unitPriceCents: 9900 }));
    assert.equal(calculateCartTotals(normalizeCartLines(old)).totalCents, 4900 * quantity);
  }
});
test("only Whop-supported combinations reduce the displayed cart total", () => {
  const lines = buildProductCartLines(getProductById("buudy-led-mask")!, 1);
  assert.equal(calculateCartTotals(lines, ["BUUDY10","HOLIDAY10"]).promoDiscountCents,2000);
  assert.equal(canCombinePromos(["BUUDY10","CHRISTMAS10"]),true);
  assert.equal(canCombinePromos(["SHOWER40","GIFT30"]),false);
  assert.equal(calculateCartTotals(lines, ["VIP50"]).promoDiscountCents,0);
});
test("legacy and regular prepare stay on UK checkout", async () => {
  for (const body of [{quantity:2}, {cart:{lines:[{productId:"buudy-led-mask",quantity:2}]}}]) {
    const res = await prepare(post("/api/checkout/prepare", body));
    assert.equal(res.status, 200);
    const url = new URL((await res.json()).checkoutUrl);
    assert.equal(url.origin, origin);
    assert.equal(url.searchParams.get("items"), "plan_IY6bXASo3Gh15:2");
  }
  assert.equal((await prepare(post("/api/checkout/prepare",{cart:{lines:[{productId:"unavailable",quantity:1}]}}))).status,400);
});
test("pending, incomplete and failed payments never count as purchases", () => {
  for (const status of ["requires_capture","processing","requires_action","canceled","confirming","requires_confirmation","unknown"]) {
    const state = {status,lastPaymentError:null,claimed:"succeeded"};
    assert.notEqual(paymentOutcome(state),"confirmed");
    assert.notEqual(learnedState(state),"paid");
  }
  assert.equal(paymentOutcome({status:"succeeded",lastPaymentError:null}),"confirmed");
  assert.equal(stateOfStatus({status:"succeeded",account:{id:"biz_other"},last_payment_error:null,next_action:null,processing_details:null},"biz_test"),null);
});
test("plan, quantity and account checks run before pricing", () => {
  for (const [planId,quantity] of [["plan_unavailable",1],["plan_IY6bXASo3Gh15",101],["plan_nEUTP2eVP3iWt",2]]) {
    assert.ok("refusal" in quoteItems({items:[{planId,quantity}]}));
  }
});
test("synthetic quote, charge, retry, receipt and browser ownership", async () => {
  const previous = process.env.BUUDY_RECEIPT_SECRET;
  process.env.BUUDY_RECEIPT_SECRET = randomUUID();
  try {
    const issued = await checkoutPost(post("/quote", {}), async () => ({quote:{id:"pq_Example"}}), r => r.quote.id);
    const cookie = issued.headers.get("set-cookie")!;
    assert.match(cookie,/HttpOnly/i);
    assert.match(cookie,/SameSite=lax/i);
    const quoteCookie = cookie.split(";")[0];
    const key = randomUUID();
    const inputs = {accountId:"biz_example",quoteId:"pq_Example",confirmationToken:"ctok_Example",marketingConsent:true,
      shippingAddress:{country:"GB"},returnUrl:origin+"/order-complete?order=cart-test"};
    const sent: string[] = [];
    const charge = (data: unknown) => chargeFor(() => ({
      store:"biz_example",origins:[origin],returnRefusals:createReturnRefusals(),
      api:{
        payments:{create: async (body, options) => {
          assert.equal(body.return_url,inputs.returnUrl);
          assert.equal(body.metadata?.buudy_email_opt_in,"true");
          sent.push(String(options?.idempotencyKey));
          return {id:"pay_Example",client_secret:null,status:"paid" as const,failure_message:null};
        }},
        paymentQuotes:{retrieve:async () => {throw Error("unexpected lookup")}},
      },
    }),data,refusalOf);
    for (const resend of [undefined,true]) {
      const result = await checkoutPost(post("/charge",{key,inputs,resend},quoteCookie),charge,
        r => "payment" in r ? r.payment.id : undefined,"charge");
      assert.equal(result.status,200);
      const receipt = result.headers.get("set-cookie")!.split(";")[0];
      assert.ok(hasAccess("pay_Example",receipt));
      assert.ok(!hasAccess("pay_Example",""));
      assert.ok(!hasAccess("pay_Another",receipt));
      assert.ok(!hasAccess("pay_Example",quoteCookie));
      const url = new URL(completionUrl(inputs.returnUrl,"pay_Example","succeeded"));
      assert.equal(url.origin + url.pathname,origin+"/order-complete");
      assert.equal(url.searchParams.get("payment_id"),"pay_Example");
    }
    assert.deepEqual(sent,[key,key]);
  } finally {
    if (previous === undefined) delete process.env.BUUDY_RECEIPT_SECRET;
    else process.env.BUUDY_RECEIPT_SECRET = previous;
  }
});

test("hosted Whop returns give receipt instructions without confirming an unverified payment", () => {
  for (const search of [{}, {status:"succeeded",payment_id:"pay_Example"}]) {
    const html = renderToStaticMarkup(createElement(OrderCompletePageClient, { loaded: null, search }));
    assert.match(html, /Thank you for choosing Buudy/);
    assert.match(html, /receipt from Whop/);
    assert.match(html, /href="\/order-tracking"/);
    assert.doesNotMatch(html, /Total paid|Order Confirmed|Unlocked Now|pay_Example|href="https:\/\/(www\.)?buudy\.com/i);
  }
});

test("subscription schedule includes Whop's first-payment discount without discounting refills", () => {
  const money = {currency:"gbp",decimals:2,displayDecimals:2};
  const planId = "plan_nEUTP2eVP3iWt";
  const line = {planId,quantity:1,price:14900,title:"Showerhead",subtitle:"Starter",image:"/test.png"};
  const html = renderToStaticMarkup(createElement(OrderSummary, {
    order: {money, lines:[line], origin:"cart", seller:{accountId:"biz_test",name:"Buudy"}},
    quote: {id:"pq_Example",money,baseMoney:money,exchangeRate:null,baseTotal:10900,recommendedCurrencies:[],
      taxStatus:"not_applicable",taxBehavior:null,subtotal:14900,discount:-4000,tax:0,total:10900,
      lines:[{planId,subtotal:14900}],promoCode:"SHOWER40",estimated:false,lifetimeMs:300000},
    promo:{visible:true,applied:"SHOWER40",awaiting:null,draft:"",pending:false,error:null,
      onDraftChange:()=>{},onApply:()=>{},onRemove:()=>{}},
  }));
  assert.match(html,/First payment £109\.00, then <strong>£35\.00<\/strong> every 45 days/);
  assert.doesNotMatch(html,/First payment £149/);
});

test("shampoo and cleanser subscriptions wire to £49/30d plans and never leak 140ml or £35 filter terms", async () => {
  const cleanser = getProductById("buudy-sensitive-skin-face-body-cleanser")!;
  const shampoo = getProductById("buudy-sensitive-scalp-shampoo")!;

  const cleanserSubLines = buildProductCartLines({
    ...cleanser,
    planId: "plan_InrFKtfUqWFyh",
    isSubscription: true,
    priceCents: 4900,
    compareAtCents: 9900,
    shortDescription: "Monthly Refill Subscription · 390 ml / 13.19 fl oz",
  }, 2);
  assert.equal(cleanserSubLines[0]!.quantity, 1);
  assert.equal(cleanserSubLines[0]!.unitPriceCents, 4900);
  assert.equal(cleanserSubLines[0]!.compareAtCents, 9900);
  assert.match(cleanserSubLines[0]!.subtitle!, /390 ml/);
  assert.doesNotMatch(cleanserSubLines[0]!.subtitle!, /140ml/);
  assert.equal(calculateCartTotals(normalizeCartLines(cleanserSubLines)).totalCents, 4900);

  const cleanserOneTimeLines = buildProductCartLines({
    ...cleanser,
    planId: "plan_EwLcv6iEqWN0j",
    isSubscription: false,
    priceCents: 9900,
    compareAtCents: 11900,
    shortDescription: "One-Time Purchase · 390 ml / 13.19 fl oz",
  }, 1);
  assert.equal(cleanserOneTimeLines[0]!.unitPriceCents, 9900);
  assert.doesNotMatch(cleanserOneTimeLines[0]!.subtitle!, /140ml/);

  const shampooSubLines = buildProductCartLines({
    ...shampoo,
    planId: "plan_3c2T0U86BVNqw",
    isSubscription: true,
    priceCents: 4900,
    compareAtCents: 9900,
    shortDescription: "Monthly Refill Subscription · 400 ml / 13.53 fl oz",
  }, 1);
  assert.equal(calculateCartTotals(normalizeCartLines(shampooSubLines)).totalCents, 4900);

  for (const [productId, planId, qty] of [
    ["buudy-sensitive-scalp-shampoo", "plan_3c2T0U86BVNqw", 1],
    ["buudy-sensitive-scalp-shampoo", "plan_U7AXQ9czu3sYB", 2],
    ["buudy-sensitive-skin-face-body-cleanser", "plan_InrFKtfUqWFyh", 1],
    ["buudy-sensitive-skin-face-body-cleanser", "plan_EwLcv6iEqWN0j", 2],
  ] as const) {
    const res = await prepare(post("/api/checkout/prepare", { cart: { lines: [{ productId, planId, quantity: qty }] } }));
    assert.equal(res.status, 200);
    const url = new URL((await res.json()).checkoutUrl);
    assert.equal(url.origin, origin);
    assert.equal(url.searchParams.get("items"), `${planId}:${qty}`);
  }

  for (const subPlan of ["plan_3c2T0U86BVNqw", "plan_InrFKtfUqWFyh"]) {
    assert.ok("refusal" in quoteItems({ items: [{ planId: subPlan, quantity: 2 }] }));
  }

  const money = { currency: "gbp", decimals: 2, displayDecimals: 2 };
  for (const [planId, title, vol] of [
    ["plan_3c2T0U86BVNqw", "Buudy Sensitive Scalp Shampoo", "400 ml"],
    ["plan_InrFKtfUqWFyh", "Buudy Sensitive Skin Face & Body Cleanser", "390 ml"],
  ] as const) {
    const html = renderToStaticMarkup(createElement(OrderSummary, {
      order: { money, lines: [{ planId, quantity: 1, price: 4900, title, subtitle: "", image: "/test.png" }], origin: "cart", seller: { accountId: "biz_test", name: "Buudy" } },
      quote: { id: "pq_Bath", money, baseMoney: money, exchangeRate: null, baseTotal: 4900, recommendedCurrencies: [],
        taxStatus: "not_applicable", taxBehavior: null, subtotal: 4900, discount: 0, tax: 0, total: 4900,
        lines: [{ planId, subtotal: 4900 }], promoCode: null, estimated: false, lifetimeMs: 300000 },
      promo: { visible: true, applied: null, awaiting: null, draft: "", pending: false, error: null,
        onDraftChange: () => {}, onApply: () => {}, onRemove: () => {} },
    }));
    assert.match(html, /30-day subscription/);
    assert.match(html, /Auto-renews at <strong>£49\.00<\/strong> every 30 days/);
    assert.match(html, new RegExp(vol));
    assert.doesNotMatch(html, /£35\.00|45 days|filter refill/i);
  }
});
