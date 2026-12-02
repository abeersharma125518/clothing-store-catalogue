"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccount } from "@/components/providers/AccountProvider";
import { readLastOrder } from "@/lib/orders";
import type { Order } from "@/lib/checkout";
import { formatPrice } from "@/lib/pricing";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Primitives";
import { Check, Truck } from "@/components/ui/Icons";

function deliveryEstimate(order: Order): string {
  const date = new Date(order.createdAt);
  date.setDate(date.getDate() + (order.shippingMethod === "express" ? 2 : 5));
  return formatDate(date);
}

export function OrderConfirmation() {
  const { hydrated, orders } = useAccount();
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    const latest = readLastOrder();
    setOrder(latest ?? orders[0] ?? null);
    setReady(true);
  }, [hydrated, orders]);

  if (!ready) {
    return (
      <div className="shell py-14">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="skeleton h-12 w-2/3" />
          <div className="skeleton h-4 w-1/2" />
          <div className="skeleton h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="shell py-12 lg:py-16">
        <EmptyState
          eyebrow="Order confirmation"
          title="We couldn't find that order."
          description="Orders are stored on the device they were placed on. If you're on a different browser or cleared your data, email the studio and we'll help you track it down."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button href="/shop" arrow>
                Back to the shop
              </Button>
              <Button href="/account" variant="secondary">
                Your account
              </Button>
            </div>
          }
          className="mx-auto max-w-3xl"
        />
      </div>
    );
  }

  const itemCount = order.items.reduce((total, item) => total + item.qty, 0);
  const firstName = order.address.firstName;

  return (
    <div className="shell py-10 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="border-b border-line pb-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-ink">
            <Check className="h-6 w-6" />
          </span>
          <p className="eyebrow mt-6 text-muted">Order placed</p>
          <h1 className="mt-3 font-display text-[2.6rem] leading-[0.96] tracking-[-0.02em] sm:text-6xl">
            Thank you, {firstName}.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Your order <span className="font-medium text-ink">{order.id}</span> is
            confirmed. A copy is saved to your device account, and you can view it
            any time under orders.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-muted">
            <span>Confirmed {formatDate(order.createdAt)}</span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" /> Estimated{" "}
              {deliveryEstimate(order)}
            </span>
          </div>
        </div>

        <div className="mt-8 border border-line bg-paper">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em]">
              Order summary
            </p>
            <p className="text-[10px] uppercase tracking-[0.1em] text-muted">
              {itemCount} {itemCount === 1 ? "piece" : "pieces"}
            </p>
          </div>

          <ul className="divide-y divide-line px-5">
            {order.items.map((item) => (
              <li
                key={`${item.productId}-${item.color}-${item.size}`}
                className="flex gap-4 py-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="relative h-[88px] w-[70px] shrink-0 overflow-hidden bg-shell"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="70px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      className="text-[12px] font-medium hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-[10px] text-muted">
                      {item.color} / {item.size === "OS" ? "One Size" : item.size} · Qty{" "}
                      {item.qty}
                    </p>
                  </div>
                  <span className="shrink-0 text-[12px] tabular-nums">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 border-t border-line px-5 py-4 text-[12px]">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between gap-3 text-success">
                <dt>Discount{order.promoCode ? ` (${order.promoCode})` : ""}</dt>
                <dd className="tabular-nums">−{formatPrice(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Shipping</dt>
              <dd className="tabular-nums">
                {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">COD fee</dt>
              <dd className="tabular-nums">{formatPrice(order.codFee)}</dd>
            </div>
            <div className="flex justify-between gap-3 border-t border-line pt-3 text-sm">
              <dt className="font-semibold uppercase tracking-[0.1em]">Total</dt>
              <dd className="text-base tabular-nums">{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="border border-line bg-paper p-5">
            <p className="eyebrow text-muted">Delivering to</p>
            <p className="mt-3 text-[12px] font-medium">
              {order.address.firstName} {order.address.lastName}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              {order.address.line1}
              {order.address.line2 ? `, ${order.address.line2}` : ""}
              <br />
              {order.address.city}, {order.address.state} {order.address.pincode}
              <br />
              {order.address.phone}
            </p>
          </div>
          <div className="border border-line bg-paper p-5">
            <p className="eyebrow text-muted">Payment & delivery</p>
            <p className="mt-3 text-[12px] font-medium">Cash on delivery</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              {order.shippingMethod === "express" ? "Express delivery" : "Standard delivery"} ·{" "}
              {order.status}
              <br />
              Keep the exact amount ready for the courier.
            </p>
            <p className="mt-3 text-[11px] text-muted">{order.email}</p>
          </div>
        </div>

        <div className="mt-6 border border-line bg-shell/60 p-4 text-[10px] leading-relaxed text-muted">
          Demo checkout — no payment has been taken. This order is stored only on
          this device and is not sent to a warehouse or payment provider.
        </div>

        <div className="mt-8 flex flex-col justify-center gap-2 sm:flex-row">
          <Button href="/shop" arrow>
            Continue shopping
          </Button>
          <Button href="/account" variant="secondary">
            View your orders
          </Button>
        </div>

        <p className="mt-6 text-center text-[10px] text-muted">
          Need to change something? Email{" "}
          <a href="mailto:studio@kairo.in" className="text-ink underline underline-offset-2">
            studio@kairo.in
          </a>{" "}
          with your order number.
        </p>
      </div>
    </div>
  );
}
