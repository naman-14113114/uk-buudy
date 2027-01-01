import { getProductById, getProductBySlug, type Product } from "@/data/products";
import {
  SHOWERHEAD_ONETIME_GIFTS,
  SHOWERHEAD_SUBSCRIBE_GIFTS,
  showerHeadCartProduct,
} from "@/data/buudyShowerHead";
import {
  CLEANSER_ONETIME_PLAN_ID,
  CLEANSER_SUBSCRIBE_30_PLAN_ID,
  FILTER_ONETIME_1_PLAN_ID,
  FILTER_ONETIME_3_PLAN_ID,
  FILTER_SUBSCRIBE_45_PLAN_ID,
  FILTER_SUBSCRIBE_90_PLAN_ID,
  isWhopSubscriptionPlan,
  resolveWhopPlanIdForLine,
  resolveWhopPromoCode,
  SHAMPOO_ONETIME_PLAN_ID,
  SHAMPOO_SUBSCRIBE_30_PLAN_ID,
  SHOWERHEAD_ONETIME_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_45_PLAN_ID,
  SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
} from "@/lib/checkout";

export type CartLineType = "product" | "gift";

export type CartLine = {
  id: string;
  productId: string;
  slug?: string;
  planId?: string;
  isSubscription?: boolean;
  type: CartLineType;
  title: string;
  subtitle?: string;
  image: string;
  unitPriceCents: number;
  compareAtCents?: number;
  quantity: number;
  locked?: boolean;
};

export function isSubscriptionCartLine(
  line: Pick<CartLine, "planId" | "subtitle" | "isSubscription">,
): boolean {
  return Boolean(
    line.isSubscription ||
      isWhopSubscriptionPlan(line.planId) ||
      line.subtitle?.toLowerCase().includes("subscription"),
  );
}

export type CartState = {
  lines: CartLine[];
  promoCode: string;
  manualPromoCode: string;
  manualPromoCodes?: string[];
  giftMessage: string;
};

export const promoCode = "AUTO";
export const manualPromoCode = "";
export const manualPromoDiscountCents = 1000;

export const VALID_PROMO_CODES: Record<
  string,
  {
    code: string;
    discountCents: number;
    type: "promo" | "gift_card";
    minProductUnitPriceCents?: number;
  }
> = {
  BLACKFRIDAY10: { code: "BLACKFRIDAY10", discountCents: 1000, type: "promo" },
  HOLIDAY10: { code: "HOLIDAY10", discountCents: 1000, type: "promo" },
  HOLIDAY20: { code: "HOLIDAY20", discountCents: 2000, type: "promo" },
  CYBERMONDAY10: { code: "CYBERMONDAY10", discountCents: 1000, type: "promo" },
  CHRISTMAS10: { code: "CHRISTMAS10", discountCents: 1000, type: "promo" },
  NEWYEAR10: { code: "NEWYEAR10", discountCents: 1000, type: "promo" },
  NEWYEAR20: { code: "NEWYEAR20", discountCents: 2000, type: "promo" },
  BUUDY10: { code: "BUUDY10", discountCents: 1000, type: "promo" },
  BUUDY: { code: "BUUDY10", discountCents: 1000, type: "promo" },
  BUUDYBF20: { code: "BUUDYBF20", discountCents: 2000, type: "promo" },
  BUUDY10BLACKFRIDAY10: { code: "BUUDY10BLACKFRIDAY10", discountCents: 2000, type: "promo" },
  GIFT30: { code: "GIFT30", discountCents: 3000, type: "promo" },
  SHOWER40: { code: "SHOWER40", discountCents: 4000, type: "promo" },
  EX64FY32Z556: {
    code: "EX64FY32Z556",
    discountCents: 3000,
    type: "gift_card",
    minProductUnitPriceCents: 9001,
  },
};

export const emptyCart: CartState = {
  lines: [],
  promoCode,
  manualPromoCode: "",
  manualPromoCodes: [],
  giftMessage: "",
};

export function normalizeManualPromoCode(code: string | null | undefined) {
  return (code ?? "").trim().toUpperCase().replace(/\s+/g, "");
}

export function getPromoCodeConfig(code: string | null | undefined) {
  const normalized = normalizeManualPromoCode(code);
  return Object.hasOwn(VALID_PROMO_CODES, normalized) ? VALID_PROMO_CODES[normalized] : null;
}

export function isValidManualPromoCode(code: string | null | undefined) {
  return Boolean(getPromoCodeConfig(code));
}

export function getAppliedManualPromoCode(code: string | null | undefined) {
  const config = getPromoCodeConfig(code);
  return config ? config.code : "";
}

export function canCombinePromos(codes: string[]) {
  if (codes.length <= 1) return true;
  const seasonal = ["NEWYEAR10", "HOLIDAY10", "CYBERMONDAY10", "CHRISTMAS10", "BLACKFRIDAY10"];
  return codes.length === 2 && codes.includes("BUUDY10") && codes.some((code) => seasonal.includes(code));
}

export function getPromoDiscountCents(code: string | null | undefined): number {
  const config = getPromoCodeConfig(code);
  return config ? config.discountCents : 0;
}

export function isPromoCodeEligibleForLines(
  code: string | null | undefined,
  lines: CartLine[],
): boolean {
  const config = getPromoCodeConfig(code);
  if (!config) return false;
  if (config.code === "SHOWER40" || config.code === "GIFT30") {
    return lines.some(
      (line) =>
        line.type === "product" &&
        line.quantity > 0 &&
        (line.productId === "buudy-shower-head" ||
          line.productId === "buudy-filtered-showerhead" ||
          line.slug === "buudy-shower-head"),
    );
  }
  if (!config.minProductUnitPriceCents) return true;
  return lines.some(
    (line) =>
      line.type === "product" &&
      line.quantity > 0 &&
      line.unitPriceCents >= config.minProductUnitPriceCents!,
  );
}

export function isProtocolProduct(product: Product | { id?: string; slug?: string; template?: string }) {
  const template = (product as Product).template;
  const slug = product.slug || "";
  const id = product.id || "";
  if (
    id === "buudy-sensitive-scalp-shampoo" ||
    slug === "buudy-sensitive-scalp-shampoo" ||
    id === "buudy-sensitive-skin-face-body-cleanser" ||
    slug === "buudy-sensitive-skin-face-body-cleanser"
  ) {
    return false;
  }
  return (
    template === "serum" ||
    template === "cleanser" ||
    id === "buudy-light-activating-hyaluronic-serum" ||
    slug.includes("serum") ||
    slug.includes("cream") ||
    slug.includes("concentrate") ||
    slug.includes("face-wash") ||
    slug.includes("collection") ||
    slug.includes("box") ||
    slug.includes("duo") ||
    slug.includes("hyaluronic")
  );
}

export function getProtocolCartDetails(product: Product, quantity: number) {
  const slug = product.slug || "";
  const isBox = slug.includes("collection") || slug.includes("box") || slug.includes("duo");

  if (isBox) {
    if (quantity === 2) {
      return {
        unitPriceCents: 17450,
        compareAtCents: product.compareAtCents ? product.compareAtCents : undefined,
        subtitle: slug.includes("duo")
          ? "2 Duo Gift Boxes (4 x 30ml) · Extended 120-Day Protocol"
          : slug.includes("peptide")
          ? "2 Collection Boxes · Extended 180-Day Firming Protocol"
          : "2 Collection Boxes (6 x 30ml) · Continuous Renewal Protocol",
      };
    }
    if (quantity === 3) {
      return {
        unitPriceCents: 14967,
        compareAtCents: product.compareAtCents ? product.compareAtCents : undefined,
        subtitle: slug.includes("duo")
          ? "3 Duo Gift Boxes (6 x 30ml) · Year-Round Hydration & Gifting"
          : slug.includes("peptide")
          ? "3 Collection Boxes · Ultimate Luxury Gifting & Year-Round Care"
          : "3 Collection Boxes (9 x 30ml) · Luxury Gifting & Year-Round Care",
      };
    }
    return {
      unitPriceCents: product.priceCents,
      compareAtCents: product.compareAtCents && product.compareAtCents > product.priceCents ? product.compareAtCents : undefined,
      subtitle: slug.includes("duo")
        ? "1 Duo Gift Box (2 x 30ml) · 2-Step Cellular Hydration"
        : slug.includes("peptide")
        ? "1 Collection Box (3-Step Trio) · Full Anti-Age Protocol"
        : "1 Collection Box (3 x 30ml) · Complete Renewal Trilogy",
    };
  }

  const isEyeCream = slug.includes("eye-cream") || slug.includes("eye");
  const isCream = (slug.includes("cream") || product.id.includes("cream")) && !isEyeCream;
  const isFaceWash = slug.includes("face-wash") || slug.includes("wash") || product.template === "cleanser";

  if (isEyeCream) {
    if (quantity === 3) {
      return {
        unitPriceCents: 8300,
        compareAtCents: 11900,
        subtitle: "3 Tubes (45ml) · Full 90-Day Protocol",
      };
    }
    if (quantity === 6) {
      return {
        unitPriceCents: 6650,
        compareAtCents: 11900,
        subtitle: "6 Tubes (90ml) · 6-Month Protocol",
      };
    }
    return {
      unitPriceCents: 9900,
      compareAtCents: 11900,
      subtitle: "1 Tube (15ml) · Daily Eye Contour Care",
    };
  }

  if (isCream) {
    if (quantity === 3) {
      return {
        unitPriceCents: 8300,
        compareAtCents: 11900,
        subtitle: "3 Jars (150ml) · Full 90-Day Protocol",
      };
    }
    if (quantity === 6) {
      return {
        unitPriceCents: 6650,
        compareAtCents: 11900,
        subtitle: "6 Jars (300ml) · 6-Month Protocol",
      };
    }
    return {
      unitPriceCents: 9900,
      compareAtCents: 11900,
      subtitle: "1 Jar (50ml) · Daily Restorative Care",
    };
  }

  if (isFaceWash) {
    if (quantity === 3) {
      return {
        unitPriceCents: 8300,
        compareAtCents: 11900,
        subtitle: "3 Bottles (420ml) · Full 90-Day Protocol",
      };
    }
    if (quantity === 6) {
      return {
        unitPriceCents: 6650,
        compareAtCents: 11900,
        subtitle: "6 Bottles (840ml) · 6-Month Protocol",
      };
    }
    return {
      unitPriceCents: 9900,
      compareAtCents: 11900,
      subtitle: "1 Bottle (140ml) · Daily Purifying & Balancing",
    };
  }

  if (product.id === "buudy-light-activating-hyaluronic-serum") {
    return {
      unitPriceCents: product.priceCents,
      compareAtCents: product.compareAtCents,
      subtitle: quantity === 3 ? "3 Bottles (90ml) · Full 90-Day Protocol"
        : quantity === 6 ? "6 Bottles (180ml) · 6-Month Protocol"
        : quantity === 1 ? "1 Bottle (30ml) · Daily Hydration" : quantity + " Bottles (30ml each)",
    };
  }

  let tier1Action = "Daily Hydration";
  if (slug.includes("peptide")) tier1Action = "Post-Light Collagen Lock";
  else if (slug.includes("prebiotic")) tier1Action = "Microbiome & Barrier Balance";
  else if (slug.includes("aha")) tier1Action = "Overnight Cellular Resurfacing";
  else if (slug.includes("retinol")) tier1Action = "LED-Safe Night Cellular Renewal";
  else if (slug.includes("niacinamide")) tier1Action = "Blemish Defence & Pore Control";
  else if (slug.includes("hydrating")) tier1Action = "Intensive Moisture & Barrier Care";

  if (quantity === 3) {
    return {
      unitPriceCents: 8300,
      compareAtCents: 11900,
      subtitle: "3 Bottles (90ml) · Full 90-Day Protocol",
    };
  }
  if (quantity === 6) {
    return {
      unitPriceCents: 6650,
      compareAtCents: 11900,
      subtitle: "6 Bottles (180ml) · 6-Month Protocol",
    };
  }
  return {
    unitPriceCents: 9900,
    compareAtCents: 11900,
    subtitle: `1 Bottle (30ml) · ${tier1Action}`,
  };
}

export function buildProductCartLines(product: Product, quantity = 1): CartLine[] {
  const isSubscription = Boolean(
    product.isSubscription ||
      isWhopSubscriptionPlan(product.planId) ||
      product.shortDescription.toLowerCase().includes("subscription"),
  );
  const rawQuantity = Math.max(quantity, 0);
  const normalizedQuantity = isSubscription && rawQuantity > 0 ? 1 : rawQuantity;

  if (normalizedQuantity <= 0) {
    return [];
  }

  let unitPriceCents = product.priceCents;
  let compareAtCents =
    product.compareAtCents && product.compareAtCents > product.priceCents
      ? product.compareAtCents
      : undefined;
  let subtitle = product.shortDescription;

  if (isProtocolProduct(product)) {
    const details = getProtocolCartDetails(product, normalizedQuantity);
    unitPriceCents = details.unitPriceCents;
    compareAtCents = details.compareAtCents;
    subtitle = details.subtitle;
  }

  const productLine: CartLine = {
    id: product.id,
    productId: product.id,
    slug: product.slug,
    planId: product.planId,
    isSubscription,
    type: "product",
    title: product.name,
    subtitle,
    image: product.stickyCartImage || product.cartImage,
    unitPriceCents,
    compareAtCents,
    quantity: normalizedQuantity,
  };

  const gifts = product.gifts.map<CartLine>((gift) => {
    const isEbook = gift.id === "skincare-ebook";
    const isTravelBox = gift.id === "premium-travel-box";
    const isTorch = gift.id === "buudy-led-torch" || gift.id.includes("torch");
    const isFilterBonus = gift.id === "buudy-replacement-filter-bonus";
    const isShampooBonus = gift.id === "buudy-shampoo-bonus";
    const isCleanserBonus = gift.id === "buudy-cleanser-bonus";
    const isShowerSubGift = product.id === "buudy-shower-head" && isSubscription;
    return {
      id: `${product.id}:${gift.id}`,
      productId: product.id,
      slug: isEbook
        ? "skincare-ebook"
        : isTravelBox
        ? "premium-travel-box"
        : isTorch
        ? "red-light-torch"
        : isFilterBonus
        ? "buudy-replacement-filter"
        : isShampooBonus
        ? "buudy-sensitive-scalp-shampoo"
        : isCleanserBonus
        ? "buudy-sensitive-skin-face-body-cleanser"
        : product.slug,
      type: "gift",
      title: isTravelBox ? "Premium Travel Case" : gift.name,
      subtitle: isEbook
        ? "Delivered digitally via email after checkout"
        : isTravelBox
        ? "Luxury protective hard travel case"
        : isTorch
        ? "Targeted red and near-infrared light therapy device"
        : isFilterBonus
        ? isShowerSubGift
          ? "Included FREE with your filter subscription"
          : "Included FREE with your order"
        : isShampooBonus
        ? "Included FREE with your order"
        : isCleanserBonus
        ? "Included FREE with your order"
        : `${product.name} free gift unlocked`,
      image: gift.image,
      unitPriceCents: 0,
      compareAtCents:
        gift.valueCents > 0 ? gift.valueCents : undefined,
      quantity: normalizedQuantity,
      locked: true,
    };
  });

  return [productLine, ...gifts];
}

function findProductForLine(line: CartLine) {
  return (
    getProductById(line.productId) ??
    getProductById(line.id) ??
    (line.slug ? getProductBySlug(line.slug) : undefined)
  );
}

export function resolveProductVariantForLine(product: Product, line?: CartLine): Product {
  if (!line) {
    return product;
  }

  if (product.id === "buudy-shower-head") {
    const sub = (line.subtitle || "").toLowerCase();
    const inferredSub =
      line.isSubscription ||
      line.planId === SHOWERHEAD_SUBSCRIBE_45_PLAN_ID ||
      line.planId === SHOWERHEAD_SUBSCRIBE_90_PLAN_ID ||
      sub.includes("subscription") ||
      line.unitPriceCents === 9900;

    if (inferredSub) {
      return {
        ...product,
        planId: SHOWERHEAD_SUBSCRIBE_90_PLAN_ID,
        isSubscription: true,
        priceCents: 14900,
        compareAtCents: 29900,
        gifts: SHOWERHEAD_SUBSCRIBE_GIFTS,
        shortDescription:
          line.subtitle && line.subtitle.includes("£35 every 90 days")
            ? line.subtitle
            : "Filter Subscription · Includes 1 Extra Filter + Shampoo (400 ml) FREE (£35 every 90 days after)",
      };
    }

    return {
      ...product,
      planId: SHOWERHEAD_ONETIME_PLAN_ID,
      isSubscription: false,
      priceCents: 19900,
      compareAtCents: 29900,
      gifts: SHOWERHEAD_ONETIME_GIFTS,
      shortDescription:
        line.subtitle && line.subtitle.includes("Shampoo")
          ? line.subtitle
          : "One-Time Bundle · Showerhead + 1 Extra Filter + Shampoo (400 ml) + Face & Body Cleanser (390 ml) FREE",
    };
  }

  if (product.id === "buudy-replacement-filter") {
    const sub = (line.subtitle || "").toLowerCase();
    if (
      line.isSubscription ||
      line.planId === FILTER_SUBSCRIBE_45_PLAN_ID ||
      line.planId === FILTER_SUBSCRIBE_90_PLAN_ID ||
      sub.includes("subscription")
    ) {
      const is90 = line.planId === FILTER_SUBSCRIBE_90_PLAN_ID || sub.includes("90");
      return {
        ...product,
        planId: is90 ? FILTER_SUBSCRIBE_90_PLAN_ID : FILTER_SUBSCRIBE_45_PLAN_ID,
        isSubscription: true,
        priceCents: 3500,
        compareAtCents: 4500,
        cartImage: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
        stickyCartImage: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
        shortDescription:
          line.subtitle ||
          `Filter Subscription · Delivered every ${is90 ? "90 days (1 person)" : "45 days (2+ people)"}`,
      };
    }

    if (
      line.planId === FILTER_ONETIME_3_PLAN_ID ||
      line.unitPriceCents === 9900 ||
      sub.includes("3-pack") ||
      sub.includes("3 pack")
    ) {
      return {
        ...product,
        planId: FILTER_ONETIME_3_PLAN_ID,
        isSubscription: false,
        priceCents: 9900,
        compareAtCents: 13500,
        cartImage: "/images/products/buudy-replacement-filter/05-filter-3pack-bundle.webp",
        stickyCartImage: "/images/products/buudy-replacement-filter/05-filter-3pack-bundle.webp",
        shortDescription:
          line.subtitle ||
          "3-Pack Replacement Cartridges (9 Months Supply) — One-Time Bundle",
      };
    }

    return {
      ...product,
      planId: FILTER_ONETIME_1_PLAN_ID,
      isSubscription: false,
      priceCents: 4500,
      compareAtCents: 4500,
      cartImage: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
      stickyCartImage: "/images/products/buudy-replacement-filter/04-filter-angle.webp",
      shortDescription:
        line.subtitle ||
        "Single 25-Stage Replacement Cartridge (3 Months / ~37,850 L) — One-Time",
    };
  }

  if (product.id === "buudy-sensitive-scalp-shampoo") {
    const sub = (line.subtitle || "").toLowerCase();
    const inferredSub =
      line.isSubscription ||
      line.planId === SHAMPOO_SUBSCRIBE_30_PLAN_ID ||
      sub.includes("subscription") ||
      (line.planId !== SHAMPOO_ONETIME_PLAN_ID && line.unitPriceCents === 4900);
    if (inferredSub) {
      return {
        ...product,
        planId: SHAMPOO_SUBSCRIBE_30_PLAN_ID,
        isSubscription: true,
        priceCents: 4900,
        compareAtCents: 9900,
        shortDescription: "Monthly Refill Subscription · 400 ml / 13.53 fl oz",
      };
    }
    return {
      ...product,
      planId: SHAMPOO_ONETIME_PLAN_ID,
      isSubscription: false,
      priceCents: 9900,
      compareAtCents: 11900,
      shortDescription: "One-Time Purchase · 400 ml / 13.53 fl oz",
    };
  }

  if (product.id === "buudy-sensitive-skin-face-body-cleanser") {
    const sub = (line.subtitle || "").toLowerCase();
    const inferredSub =
      line.isSubscription ||
      line.planId === CLEANSER_SUBSCRIBE_30_PLAN_ID ||
      sub.includes("subscription") ||
      (line.planId !== CLEANSER_ONETIME_PLAN_ID && line.unitPriceCents === 4900);
    if (inferredSub) {
      return {
        ...product,
        planId: CLEANSER_SUBSCRIBE_30_PLAN_ID,
        isSubscription: true,
        priceCents: 4900,
        compareAtCents: 9900,
        shortDescription: "Monthly Refill Subscription · 390 ml / 13.19 fl oz",
      };
    }
    return {
      ...product,
      planId: CLEANSER_ONETIME_PLAN_ID,
      isSubscription: false,
      priceCents: 9900,
      compareAtCents: 11900,
      shortDescription: "One-Time Purchase · 390 ml / 13.19 fl oz",
    };
  }

  return product;
}

export function normalizeCartLines(lines: CartLine[]) {
  const productLines = lines.filter((line) => line.type === "product");

  return productLines.flatMap((line) => {
    const product = findProductForLine(line);

    if (!product) {
      return [];
    }

    return buildProductCartLines(resolveProductVariantForLine(product, line), line.quantity);
  });
}

export function upsertProductCartLines(
  lines: CartLine[],
  product: Product,
  quantity: number,
) {
  const withoutProduct = lines.filter((line) => line.productId !== product.id);
  return [...withoutProduct, ...buildProductCartLines(product, quantity)];
}

// Product CTAs express "put this in my bag", rather than an instruction to
// increment an existing quantity. The cart controls own explicit increments.
export function ensureProductInCart(
  state: CartState,
  product: Product,
  requestedQuantity = 1,
): CartState {
  if (!Number.isSafeInteger(requestedQuantity) || requestedQuantity < 1) return state;
  const isProtocol = isProtocolProduct(product);
  const existing = state.lines.find(line => line.type === "product" && line.productId === product.id);
  if (isProtocol) {
    if (existing && existing.quantity === requestedQuantity) return state;
    return { ...state, lines: upsertProductCartLines(state.lines, product, requestedQuantity) };
  }
  if (
    (product.id === "buudy-shower-head" ||
      product.id === "buudy-replacement-filter" ||
      product.id === "buudy-sensitive-scalp-shampoo" ||
      product.id === "buudy-sensitive-skin-face-body-cleanser") &&
    existing
  ) {
    const sameOffer =
      existing.planId === product.planId &&
      existing.unitPriceCents === product.priceCents &&
      existing.subtitle === product.shortDescription;
    if (sameOffer && existing.quantity >= requestedQuantity) return state;
    const targetQty = product.isSubscription
      ? 1
      : sameOffer
        ? Math.max(existing.quantity, requestedQuantity)
        : requestedQuantity;
    return {
      ...state,
      lines: upsertProductCartLines(state.lines, product, targetQty),
    };
  }
  if (existing && existing.quantity >= requestedQuantity) return state;
  return { ...state, lines: upsertProductCartLines(state.lines, product, requestedQuantity) };
}

export function calculateCartTotals(
  lines: CartLine[],
  appliedManualPromo: string | string[] = "",
) {
  const promoCodesList = Array.isArray(appliedManualPromo)
    ? appliedManualPromo
    : appliedManualPromo
    ? [appliedManualPromo]
    : [];

  const uniqueAppliedCodes = Array.from(
    new Set(promoCodesList.map((c) => getAppliedManualPromoCode(c)).filter(Boolean)),
  );

  const productLines = lines.filter((line) => line.type === "product");
  const giftLines = lines.filter((line) => line.type === "gift");
  const subtotalCents = productLines.reduce(
    (total, line) => total + line.unitPriceCents * line.quantity,
    0,
  );
  const compareAtCents = productLines.reduce(
    (total, line) =>
      total + (line.compareAtCents ?? line.unitPriceCents) * line.quantity,
    0,
  );
  const giftValueCents = giftLines.reduce(
    (total, line) => total + (line.compareAtCents ?? 0) * line.quantity,
    0,
  );
  const savingsCents = Math.max(compareAtCents - subtotalCents, 0);

  // Whop takes one code. Use the same combined offer as the checkout URL.
  const planIds = productLines.map(resolveWhopPlanIdForLine).filter((p): p is string => Boolean(p));
  const applicable = uniqueAppliedCodes.filter((code) => isPromoCodeEligibleForLines(code, lines));
  const totalPromoDiscountCents = getPromoDiscountCents(resolveWhopPromoCode(applicable, planIds));
  const promoEligibleSubtotalCents = productLines.reduce(
    (total, line) => total + line.unitPriceCents * line.quantity,
    0,
  );
  const promoDiscountCents = Math.min(totalPromoDiscountCents, promoEligibleSubtotalCents);

  return {
    itemCount: productLines.reduce((total, line) => total + line.quantity, 0),
    subtotalCents,
    compareAtCents,
    giftValueCents,
    savingsCents,
    promoDiscountCents,
    shippingCents: subtotalCents > 0 ? 0 : 0,
    totalCents: Math.max(subtotalCents - promoDiscountCents, 0),
  };
}

export function getDisplayLines(lines: CartLine[]): CartLine[] {
  const hasMaskProduct = lines.some(
    (line) => line.productId === "buudy-led-mask" && line.type === "product"
  );

  const formatted = lines.map((line) => {
    if (line.type === "product") {
      const prod = findProductForLine(line);
      const isProtocol =
        (prod && isProtocolProduct(prod)) ||
        line.productId === "buudy-light-activating-hyaluronic-serum" ||
        Boolean(line.slug && line.slug.includes("hyaluronic"));
      return {
        ...line,
        title: line.productId === "buudy-led-mask" ? "Buudy LED Mask" : line.title,
        subtitle:
          (isProtocol ||
            line.productId === "buudy-shower-head" ||
            line.productId === "buudy-replacement-filter" ||
            line.productId === "buudy-sensitive-scalp-shampoo" ||
            line.productId === "buudy-sensitive-skin-face-body-cleanser") &&
          line.subtitle
            ? line.subtitle
            : (prod?.shortDescription ?? line.subtitle),
        image:
          line.productId === "buudy-led-mask"
            ? (getProductById("buudy-led-mask")?.cartImage ?? line.image)
            : line.productId === "buudy-shower-head"
              ? showerHeadCartProduct.cartImage
              : line.productId === "buudy-replacement-filter"
                ? line.image
                : (prod?.stickyCartImage ?? line.image),
      };
    }
    if (
      line.id.includes("buudy-led-torch") ||
      line.productId === "buudy-red-torch" ||
      line.title.toLowerCase().includes("torch")
    ) {
      return {
        ...line,
        title: "Buudy LED Torch",
        subtitle: "Targeted red and near-infrared light therapy device",
        compareAtCents:
          line.type === "gift"
            ? line.compareAtCents || 7000
            : line.compareAtCents,
      };
    }
    if (
      line.id.includes("premium-travel-box") ||
      line.productId === "premium-travel-box" ||
      line.title.toLowerCase().includes("travel")
    ) {
      return {
        ...line,
        title: "Premium Travel Case",
        subtitle: "Luxury protective hard travel case",
        compareAtCents:
          line.type === "gift"
            ? line.compareAtCents || 3900
            : line.compareAtCents,
      };
    }
    if (
      line.id.includes("skincare-ebook") ||
      line.productId === "buudy-skincare-ebook" ||
      line.slug === "skincare-ebook"
    ) {
      return {
        ...line,
        title: "Skincare E-Book",
        subtitle: "Delivered digitally via email after checkout",
        compareAtCents:
          line.type === "gift"
            ? line.compareAtCents || 1900
            : line.compareAtCents,
      };
    }
    if (line.type === "gift" && line.id.includes("buudy-replacement-filter-bonus")) {
      const cleanSubtitle =
        line.subtitle && line.subtitle.toLowerCase().includes("filter subscription")
          ? "Included FREE with your filter subscription"
          : "Included FREE with your order";
      return {
        ...line,
        subtitle: cleanSubtitle,
      };
    }
    if (
      line.type === "gift" &&
      (line.id.includes("buudy-shampoo-bonus") || line.id.includes("buudy-cleanser-bonus"))
    ) {
      return {
        ...line,
        subtitle: "Included FREE with your order",
      };
    }
    return line;
  });

  const lineOrder = (line: CartLine) => {
    if (line.type === "product") return 0;
    if (line.id.includes("buudy-replacement-filter-bonus")) return 1;
    if (line.id.includes("buudy-shampoo-bonus")) return 2;
    if (line.id.includes("buudy-cleanser-bonus")) return 3;
    if (line.id.includes("buudy-led-torch") || line.title.toLowerCase().includes("torch")) return 1;
    if (line.id.includes("premium-travel-box") || line.title.toLowerCase().includes("travel")) return 2;
    if (line.id.includes("skincare-ebook") || line.title.toLowerCase().includes("ebook") || line.title.toLowerCase().includes("e-book")) return 3;
    return 4;
  };

  return [...formatted].sort((a, b) => lineOrder(a) - lineOrder(b));
}
