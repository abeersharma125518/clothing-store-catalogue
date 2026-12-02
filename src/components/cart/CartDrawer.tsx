"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { productMainImage } from "@/lib/catalog";
import { brand } from "@/lib/brand";
import { formatPrice } from "@/lib/pricing";
import { Drawer } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/Interactive";
import { Bag, Trash } from "@/components/ui/Icons";

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    lines,
    itemCount,
    subtotal,
    updateQty,
    removeLine,
    hydrated,
  } = useStore();
  const { toast } = useToast();
  const [removing, setRemoving] = useState<string | null>(null);

  const remaining = Math.max(0, brand.freeShippingThreshold - subtotal);
  const progress = Math.min(
    100,
    Math.round((subtotal / brand.freeShippingThreshold) * 100),
  );

  const handleRemove = (key: string, name: string) => {
    setRemoving(key);
    removeLine(key);
    window.setTimeout(() => setRemoving(null), 300);
    toast(`${name} removed from your cart.`);
  };

  return (
    <Drawer
      open={cartOpen}
      onClose={closeCart}
      title={`Your cart${hydrated && itemCount > 0 ? ` (${itemCount})` : ""}`}
      description={hydrated && lines.length > 0 ? "Reserved for 60 minutes." : undefined}
      closeLabel="Close cart"
      footer={
        lines.length > 0 ? (
          <div className="space-y-4 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                Subtotal
              </span>
              <span className="text-base tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-muted">
              Shipping and discounts calculated at checkout. Inclusive of all taxes.
            </p>
            <Button href="/checkout" fullWidth size="lg" onClick={closeCart}>
              Checkout
            </Button>
            <Link
              href="/cart"
              onClick={closeCart}
              className="link-underline block text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-muted"
            >
              View cart
            </Link>
          </div>
        ) : undefined
      }
    >
      {!hydrated ? (
        <div className="space-y-5 p-5">
          {[0, 1].map((index) => (
            <div key={index} className="flex gap-4">
              <div className="skeleton h-28 w-22" />
              <div className="flex-1 space-y-2 py-1">
                <div className="skeleton h-3 w-2/3" />
                <div className="skeleton h-3 w-1/3" />
                <div className="skeleton h-8 w-24" />
              </div>
            </div>
          ))}
        </div>
      ) : lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line">
            <Bag className="h-6 w-6 text-muted" />
          </span>
          <h3 className="mt-6 font-display text-3xl">Your cart is empty</h3>
          <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted">
            Every wardrobe starts somewhere. Explore the latest drop and find
            your first piece.
          </p>
          <Button href="/shop" onClick={closeCart} className="mt-7" arrow>
            Continue shopping
          </Button>
          <Link
            href="/wishlist"
            onClick={closeCart}
            className="link-underline mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted"
          >
            View wishlist
          </Link>
        </div>
      ) : (
        <div>
          <div className="border-b border-line px-5 py-4">
            {remaining > 0 ? (
              <p className="text-[11px] text-muted">
                You&apos;re {formatPrice(remaining)} away from{" "}
                <span className="font-medium text-ink">complimentary shipping</span>.
              </p>
            ) : (
              <p className="text-[11px] text-success">
                Complimentary shipping unlocked.
              </p>
            )}
            <div
              className="mt-2.5 h-[3px] w-full bg-line"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Progress towards free shipping"
            >
              <div
                className="h-full bg-ink transition-[width] duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-line">
            {lines.map((line) => (
              <li
                key={line.key}
                className={`flex gap-4 px-5 py-5 transition-opacity ${
                  removing === line.key ? "opacity-40" : "opacity-100"
                }`}
              >
                <Link
                  href={`/products/${line.product.slug}`}
                  onClick={closeCart}
                  className="relative h-[116px] w-[92px] shrink-0 overflow-hidden bg-shell"
                >
                  <Image
                    src={productMainImage(line.product, line.color)}
                    alt={line.product.name}
                    fill
                    sizes="92px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${line.product.slug}`}
                        onClick={closeCart}
                        className="block truncate text-[13px] font-medium leading-snug hover:underline"
                      >
                        {line.product.name}
                      </Link>
                      <p className="mt-1 text-[11px] text-muted">
                        {line.color} / {line.size === "OS" ? "One Size" : line.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemove(line.key, line.product.name)}
                      aria-label={`Remove ${line.product.name} from cart`}
                      className="-mr-2 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                    <QuantityStepper
                      value={line.qty}
                      onChange={(qty) => updateQty(line.key, qty)}
                      max={line.maxQty}
                      label="Quantity"
                      compact
                    />
                    <span className="text-[13px] tabular-nums">
                      {formatPrice(line.lineTotal)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="px-5 py-4">
            <p className="text-[11px] leading-relaxed text-muted">
              Have a code? You can apply it on the cart or checkout page.
            </p>
          </div>
        </div>
      )}
    </Drawer>
  );
}
