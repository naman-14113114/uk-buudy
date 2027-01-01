"use client";
export const MASK_BUNDLE_PLAN = "plan_IY6bXASo3Gh15";
const SHOWERHEAD_ONETIME_PLAN = "plan_woiesAARodl7d";
const SHOWERHEAD_SUB_PLANS = new Set([
  "plan_nEUTP2eVP3iWt",
  "plan_0gJHJ80KLWzXL",
]);

const showerHeadSubscribeGifts = [
  {
    name: "1× Extra 25-Stage Replacement Filter",
    subtitle: "Refill cartridge · £35/90d subscription value",
    value: "£35.00",
    image: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
  },
  {
    name: "Buudy Sensitive Scalp Shampoo (400 ml)",
    subtitle: "One-time free gift · not a subscription",
    value: "£99.00",
    image: "/images/products/buudy-sensitive-scalp-shampoo/buudy-sensitive-scalp-shampoo-art-book-flatlay-uk.webp",
  },
];

const showerHeadOneTimeGifts = [
  {
    name: "1× Extra 25-Stage Replacement Filter",
    subtitle: "25-stage refill cartridge",
    value: "£45.00",
    image: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
  },
  {
    name: "Buudy Sensitive Scalp Shampoo (400 ml)",
    subtitle: "Unisex COSMOS Natural shampoo",
    value: "£99.00",
    image: "/images/products/buudy-sensitive-scalp-shampoo/buudy-sensitive-scalp-shampoo-art-book-flatlay-uk.webp",
  },
  {
    name: "Buudy Sensitive Skin Face & Body Cleanser (390 ml)",
    subtitle: "pH 4.6–5.0 gentle face & body wash",
    value: "£99.00",
    image: "/images/products/buudy-sensitive-skin-face-body-cleanser/buudy-sensitive-skin-face-body-cleanser-mirror-over-shoulder-uk.webp",
  },
];

const gifts = [
  {
    name: "Buudy LED Red Light Torch",
    subtitle: "830nm targeted booster",
    value: "£70.00",
    image:
      "https://www.buudy.co.uk/images/products/buudy-red-torch/01-buudy-red-light-therapy-torch-main.webp",
  },
  {
    name: "Premium Hard-Shell Travel Case",
    subtitle: "Protective storage box",
    value: "£39.00",
    image:
      "https://www.buudy.co.uk/media/products/buudy-led-mask/images/ChatGPT%20Image%20May%2031%2C%202026%2C%2011_53_13%20PM.png",
  },
  {
    name: "Skincare Masterclass E-Book",
    subtitle: "12-week guided routine",
    value: "£19.00",
    image:
      "https://www.buudy.co.uk/media/products/buudy-led-mask/images/free_guide-v2.webp",
  },
];

export function BundleContents({ planId }: { planId: string | null }) {
  if (planId && SHOWERHEAD_SUB_PLANS.has(planId)) {
    return (
      <div className="ck-gifts" aria-label="Included New Year gifts">
        <p className="ck-gifts-heading">2 New Year Gifts Included (£134 Value)</p>
        {showerHeadSubscribeGifts.map((gift) => (
          <div className="ck-gift-card" key={gift.name}>
            <img
              className="ck-gift-thumb"
              alt={gift.name}
              src={gift.image}
              loading="eager"
            />
            <div className="ck-gift-meta">
              <span className="ck-gift-name">{gift.name}</span>
              <span className="ck-gift-sub">{gift.subtitle}</span>
            </div>
            <div className="ck-gift-right">
              <span className="ck-gift-struck">{gift.value}</span>
              <span className="ck-gift-free">FREE GIFT</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (planId === SHOWERHEAD_ONETIME_PLAN) {
    return (
      <div className="ck-gifts" aria-label="Included New Year gifts">
        <p className="ck-gifts-heading">3 New Year Gifts Included (£243 Value)</p>
        {showerHeadOneTimeGifts.map((gift) => (
          <div className="ck-gift-card" key={gift.name}>
            <img
              className="ck-gift-thumb"
              alt={gift.name}
              src={gift.image}
              loading="eager"
            />
            <div className="ck-gift-meta">
              <span className="ck-gift-name">{gift.name}</span>
              <span className="ck-gift-sub">{gift.subtitle}</span>
            </div>
            <div className="ck-gift-right">
              <span className="ck-gift-struck">{gift.value}</span>
              <span className="ck-gift-free">FREE GIFT</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (planId !== MASK_BUNDLE_PLAN) return null;
  return (
    <div className="ck-gifts" aria-label="Included free gifts">
      <p className="ck-gifts-heading">3 Complimentary Gifts Included (£128 Value)</p>
      {gifts.map((gift) => (
        <div className="ck-gift-card" key={gift.name}>
          <img
            className="ck-gift-thumb"
            alt={gift.name}
            src={gift.image}
            loading="eager"
          />
          <div className="ck-gift-meta">
            <span className="ck-gift-name">{gift.name}</span>
            <span className="ck-gift-sub">{gift.subtitle}</span>
          </div>
          <div className="ck-gift-right">
            <span className="ck-gift-struck">{gift.value}</span>
            <span className="ck-gift-free">FREE GIFT</span>
          </div>
        </div>
      ))}
    </div>
  );
}
