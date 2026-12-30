"use client";
export const MASK_BUNDLE_PLAN = "plan_IY6bXASo3Gh15";
const SHOWERHEAD_PLANS = new Set([
  "plan_woiesAARodl7d",
  "plan_nEUTP2eVP3iWt",
  "plan_0gJHJ80KLWzXL",
]);

const showerHeadIncludedFilters = [
  {
    name: "2x Extra 25-Stage Replacement Filters",
    subtitle: "3 white cartridges total · up to 9 months supply",
    value: "£90.00",
    image: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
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
  if (planId && SHOWERHEAD_PLANS.has(planId)) {
    return (
      <div className="ck-gifts" aria-label="Included complimentary replacement filters">
        <p className="ck-gifts-heading">Complimentary Filters Included (£90 Value)</p>
        {showerHeadIncludedFilters.map((gift) => (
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
              <span className="ck-gift-free">FREE INCLUDED</span>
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
