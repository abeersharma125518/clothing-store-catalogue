import { NextResponse } from "next/server";
import { getProductById, getStock, productMainImage } from "@/lib/catalog";
import {
  checkoutSchema,
  type Order,
  type OrderLine,
} from "@/lib/checkout";
import { summarise, validatePromo } from "@/lib/pricing";

export const dynamic = "force-dynamic";

type Failure = {
  error: string;
  fields?: Record<string, string>;
};

function fail(message: string, fields?: Record<string, string>) {
  const body: Failure = { error: message };
  if (fields) body.fields = fields;
  return NextResponse.json(body, { status: 400 });
}

/**
 * The browser is never trusted with prices or stock. Every line is rebuilt from
 * the server catalogue, the promo is re-validated, and shipping is recalculated
 * here before an order is returned.
 */
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return fail("We couldn't read that request. Please try again.");
  }

  const parsed = checkoutSchema.safeParse(payload);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (key && !fields[key]) fields[key] = issue.message;
    }
    return fail("Please check the highlighted fields.", fields);
  }

  const input = parsed.data;

  if (input.paymentMethod !== "cod") {
    return fail("Online payments aren't available yet. Please choose cash on delivery.", {
      paymentMethod: "Choose cash on delivery to place this order.",
    });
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
      return fail("One of the pieces in your cart is no longer available.", {
        items: "Remove the unavailable piece and try again.",
      });
    }
    if (!product.colors.some((color) => color.name === item.color)) {
      return fail(`${product.name} is no longer available in that colour.`, {
        items: "Please review your cart.",
      });
    }
    if (!product.sizes.includes(item.size)) {
      return fail(`${product.name} is no longer available in that size.`, {
        items: "Please review your cart.",
      });
    }
    const stock = getStock(product, item.color, item.size);
    if (stock <= 0) {
      return fail(`${product.name} in ${item.color} / ${item.size} just sold out.`, {
        items: "Please remove the sold-out piece and try again.",
      });
    }
    if (item.qty > stock) {
      return fail(
        `Only ${stock} left of ${product.name} in ${item.color} / ${item.size}.`,
        { items: `Reduce the quantity to ${stock} or fewer.` },
      );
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
    return fail("Your cart is empty.", { items: "Add a piece before checking out." });
  }

  let discount = 0;
  let promoCode: string | undefined;
  if (input.promoCode.trim()) {
    const promo = validatePromo(input.promoCode, subtotal);
    if (!promo.valid) {
      return fail("That promo code can't be applied to this order.", {
        promoCode: promo.message || "Check the code and try again.",
      });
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

  const now = new Date();
  const stamp = [
    now.getUTCFullYear().toString().slice(2),
    (now.getUTCMonth() + 1).toString().padStart(2, "0"),
    now.getUTCDate().toString().padStart(2, "0"),
  ].join("");
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();

  const order: Order = {
    id: `KAI-${stamp}-${suffix}`,
    createdAt: now.toISOString(),
    status: "Processing",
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

  return NextResponse.json(
    { ok: true, order },
    {
      status: 201,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export function GET() {
  return NextResponse.json(
    { error: "Use POST to place an order." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
