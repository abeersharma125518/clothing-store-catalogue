import { getProductById, getStock, productMainImage } from "./catalog";
import type { CheckoutInput, Order, OrderLine, OrderStatus } from "./checkout";
import { summarise, validatePromo } from "./pricing";

/**
 * GitHub Pages is a static host, so there is no API route to validate an order.
 * In the demo build we run the same catalogue, stock and pricing checks in the
 * browser and save the order to this device only. The UI clearly labels this.
 */
export const STATIC_DEMO = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";

export type DemoOrderResult =
  | { ok: true; order: Order }
  | { ok: false; error: string; fields?: Record<string, string> };

function randomSuffix(length = 6): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, length).toUpperCase();
  }
  return Math.random()
    .toString(36)
    .slice(2, 2 + length)
    .toUpperCase()
    .padEnd(length, "0");
}

export function demoReference(prefix = "KAI"): string {
  const now = new Date();
  const stamp = [
    now.getUTCFullYear().toString().slice(2),
    (now.getUTCMonth() + 1).toString().padStart(2, "0"),
    now.getUTCDate().toString().padStart(2, "0"),
  ].join("");
  return `${prefix}-${stamp}-${randomSuffix()}`;
}

export function createDemoOrder(input: CheckoutInput): DemoOrderResult {
  if (input.paymentMethod !== "cod") {
    return {
      ok: false,
      error: "Online payments aren't available yet. Please choose cash on delivery.",
      fields: { paymentMethod: "Choose cash on delivery to place this order." },
    };
  }

  // Collapse duplicate variant lines before validating stock.
  const requested = new Map<
    string,
    { productId: string; color: string; size: OrderLine["size"]; qty: number }
  >();
  for (const item of input.items) {
    const key = `${item.productId}::${item.color}::${item.size}`;
    const existing = requested.get(key);
    if (existing) {
      existing.qty += item.qty;
    } else {
      requested.set(key, { ...item });
    }
  }

  const lines: OrderLine[] = [];
  let subtotal = 0;

  for (const item of requested.values()) {
    const product = getProductById(item.productId);
    if (!product) {
      return {
        ok: false,
        error: "One of the pieces in your cart is no longer available.",
        fields: { items: "Remove the unavailable piece and try again." },
      };
    }
    if (!product.colors.some((color) => color.name === item.color)) {
      return {
        ok: false,
        error: `${product.name} is no longer available in that colour.`,
        fields: { items: "Please review your cart." },
      };
    }
    if (!product.sizes.includes(item.size)) {
      return {
        ok: false,
        error: `${product.name} is no longer available in that size.`,
        fields: { items: "Please review your cart." },
      };
    }
    const stock = getStock(product, item.color, item.size);
    if (stock <= 0) {
      return {
        ok: false,
        error: `${product.name} in ${item.color} / ${item.size} just sold out.`,
        fields: { items: "Please remove the sold-out piece and try again." },
      };
    }
    if (item.qty > stock) {
      return {
        ok: false,
        error: `Only ${stock} left of ${product.name} in ${item.color} / ${item.size}.`,
        fields: { items: `Reduce the quantity to ${stock} or fewer.` },
      };
    }

    lines.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: productMainImage(product, item.color),
      color: item.color,
      size: item.size,
      qty: item.qty,
      price: product.price,
    });
    subtotal += product.price * item.qty;
  }

  if (lines.length === 0 || subtotal <= 0) {
    return {
      ok: false,
      error: "Your cart is empty.",
      fields: { items: "Add a piece before checking out." },
    };
  }

  let discount = 0;
  let promoCode: string | undefined;
  if (input.promoCode.trim()) {
    const promo = validatePromo(input.promoCode, subtotal);
    if (!promo.valid) {
      return {
        ok: false,
        error: "That promo code can't be applied to this order.",
        fields: { promoCode: promo.message || "Check the code and try again." },
      };
    }
    discount = promo.discount;
    promoCode = promo.code;
  }

  const totals = summarise({
    subtotal,
    discount,
    method: input.shippingMethod,
    cod: true,
  });

  const status: OrderStatus = "Processing";
  const order: Order = {
    id: demoReference(),
    createdAt: new Date().toISOString(),
    status,
    email: input.email,
    items: lines,
    subtotal: totals.subtotal,
    discount: totals.discount,
    shipping: totals.shipping,
    codFee: totals.codFee,
    total: totals.total,
    paymentMethod: "cod",
    shippingMethod: input.shippingMethod,
    promoCode,
    address: input.address,
  };

  return { ok: true, order };
}
