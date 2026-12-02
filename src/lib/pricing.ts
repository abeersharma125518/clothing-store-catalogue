import { brand } from "./brand";
import type { PriceSummary } from "./types";

export const PROMO_CODES = {
  WELCOME10: {
    code: "WELCOME10",
    label: "10% off your first order",
    kind: "percent" as const,
    value: 10,
    maxDiscount: 750,
  },
  KAIRO250: {
    code: "KAIRO250",
    label: "₹250 off orders over ₹2,500",
    kind: "flat" as const,
    value: 250,
    minSubtotal: 2500,
  },
};

export type PromoCodeKey = keyof typeof PROMO_CODES;

export const SHIPPING_METHODS = {
  standard: {
    id: "standard",
    label: "Standard delivery",
    detail: "3–5 business days",
    price: brand.standardShipping,
  },
  express: {
    id: "express",
    label: "Express delivery",
    detail: "1–2 business days",
    price: brand.expressShipping,
  },
} as const;

export type ShippingMethodId = keyof typeof SHIPPING_METHODS;

export interface PromoResult {
  valid: boolean;
  discount: number;
  message: string;
  code?: string;
}

export function validatePromo(
  code: string | null | undefined,
  subtotal: number,
): PromoResult {
  if (!code) return { valid: false, discount: 0, message: "" };
  const normalized = code.trim().toUpperCase();
  const promo = PROMO_CODES[normalized as PromoCodeKey];
  if (!promo) {
    return { valid: false, discount: 0, message: "That code isn't valid." };
  }
  if ("minSubtotal" in promo && subtotal < promo.minSubtotal) {
    return {
      valid: false,
      discount: 0,
      message: `Add ₹${(promo.minSubtotal - subtotal).toLocaleString("en-IN")} more to use this code.`,
    };
  }
  const discount =
    promo.kind === "percent"
      ? Math.min(Math.round((subtotal * promo.value) / 100), promo.maxDiscount)
      : promo.value;
  return {
    valid: true,
    discount,
    message: promo.label,
    code: promo.code,
  };
}

export function shippingCost(
  subtotal: number,
  method: ShippingMethodId = "standard",
  discount = 0,
): number {
  const eligible = subtotal - discount;
  if (method === "express") return SHIPPING_METHODS.express.price;
  return eligible >= brand.freeShippingThreshold ? 0 : SHIPPING_METHODS.standard.price;
}

export function summarise({
  subtotal,
  discount = 0,
  method = "standard",
  cod = false,
}: {
  subtotal: number;
  discount?: number;
  method?: ShippingMethodId;
  cod?: boolean;
}): PriceSummary {
  const shipping = shippingCost(subtotal, method, discount);
  const codFee = cod ? brand.codFee : 0;
  return {
    subtotal,
    discount,
    shipping,
    codFee,
    total: Math.max(0, subtotal - discount + shipping + codFee),
    freeShippingRemaining: Math.max(0, brand.freeShippingThreshold - (subtotal - discount)),
  };
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
