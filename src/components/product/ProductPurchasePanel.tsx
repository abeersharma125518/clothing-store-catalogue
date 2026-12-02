"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { colorInStock, getStock } from "@/lib/catalog";
import type { Product, Size } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Accordion, QuantityStepper } from "@/components/ui/Interactive";
import { Button } from "@/components/ui/Button";
import { Price, Rating } from "@/components/ui/Primitives";
import { Truck, Return, Craft } from "@/components/ui/Icons";
import { ColorSelector } from "./ColorSelector";
import { SizeSelector } from "./SizeSelector";
import { SizeGuide } from "./SizeGuide";
import { WishlistButton } from "./WishlistButton";

export function ProductPurchasePanel({
  product,
  color,
  onColorChange,
}: {
  product: Product;
  color: string;
  onColorChange: (color: string) => void;
}) {
  const router = useRouter();
  const { addItem, closeCart } = useStore();
  const { toast } = useToast();

  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | undefined>();
  const [guideOpen, setGuideOpen] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const addButtonRef = useRef<HTMLButtonElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);

  const stockBySize = Object.fromEntries(
    product.sizes.map((entry) => [entry, getStock(product, color, entry)]),
  ) as Partial<Record<Size, number>>;

  const selectedStock = size ? (stockBySize[size] ?? 0) : 0;
  const unavailableColors = product.colors
    .filter((entry) => !colorInStock(product, entry.name))
    .map((entry) => entry.name);
  const soldOut = product.colors.every(
    (entry) => !colorInStock(product, entry.name),
  );

  useEffect(() => {
    const onScroll = () => {
      const node = addButtonRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const nearBottom =
        document.documentElement.scrollHeight -
          window.scrollY -
          window.innerHeight <
        520;
      setShowMobileBar(rect.bottom < 0 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setError(undefined);
    if (size && getStock(product, color, size) <= 0) {
      setSize(null);
      setQty(1);
    }
  }, [color, product, size]);

  const handleSize = (nextSize: Size) => {
    setSize(nextSize);
    setQty(1);
    setError(undefined);
  };

  const requireSize = () => {
    setError("Please select a size to continue.");
    sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    const firstFocusable = sizeRef.current?.querySelector<HTMLButtonElement>(
      "button:not([disabled])",
    );
    firstFocusable?.focus({ preventScroll: true });
  };

  const add = (goToCheckout = false) => {
    if (!size) {
      requireSize();
      return;
    }
    const result = addItem({
      productId: product.id,
      color,
      size,
      qty,
    });
    if (!result.ok) {
      setError(result.message);
      toast(result.message, { tone: "error" });
      return;
    }
    setError(undefined);
    toast(result.message, { tone: "success" });
    if (goToCheckout) {
      closeCart();
      router.push("/checkout");
    }
  };

  const accordionItems = [
    {
      title: "Description",
      content: (
        <div className="space-y-3">
          <p>{product.description}</p>
          <p>{product.story}</p>
        </div>
      ),
    },
    {
      title: "Fabric & care",
      content: (
        <div className="space-y-2">
          <p>{product.fabric}</p>
          <p>{product.care}</p>
        </div>
      ),
    },
    {
      title: "Fit & sizing",
      content: (
        <div className="space-y-2">
          <p>{product.fit}</p>
          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="link-underline inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink"
          >
            Open size guide
          </button>
        </div>
      ),
    },
    {
      title: "Shipping & returns",
      content: (
        <div className="space-y-2">
          <p>
            Dispatch within 24 hours on business days. Standard delivery in 3–5
            business days; express in 1–2. Complimentary standard shipping over
            ₹2,499.
          </p>
          <p>
            Unworn pieces with tags can be returned within 14 days. First return
            is complimentary.{" "}
            <Link href="/returns" className="underline underline-offset-2">
              Read the policy
            </Link>
            .
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="lg:sticky lg:top-24">
      <div className="flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted">
            <Link href={`/shop?category=${product.category}`} className="link-underline">
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{product.newArrival ? "New arrival" : "Kairo studio"}</span>
          </div>
          <h1 className="mt-3 font-display text-[2.5rem] leading-[1.02] tracking-[-0.015em] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted">
            {product.subtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Price
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="lg"
            />
            <Rating rating={product.rating} count={product.reviewCount} />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">Inclusive of all taxes</p>
        </div>

        <p className="border-t border-line pt-5 text-sm leading-[1.75] text-muted">
          {product.description}
        </p>

        <ColorSelector
          colors={product.colors}
          value={color}
          onChange={onColorChange}
          showLabel
          unavailableColors={unavailableColors}
        />

        <div ref={sizeRef}>
          <SizeSelector
            sizes={product.sizes}
            stockBySize={stockBySize}
            value={size}
            onChange={handleSize}
            onOpenGuide={() => setGuideOpen(true)}
            error={error}
          />
        </div>

        <div className="flex min-h-[18px] items-center gap-2 text-[11px] text-muted" aria-live="polite">
          {size && selectedStock > 0 ? (
            selectedStock <= 3 ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-clay" aria-hidden="true" />
                Only {selectedStock} left in {color} / {size}
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                In stock — ships within 24 hours
              </>
            )
          ) : soldOut ? (
            "This piece is currently sold out. Join the waitlist below."
          ) : (
            "Select a size to see availability"
          )}
        </div>

        <div className="flex items-stretch gap-2.5">
          <QuantityStepper
            value={qty}
            onChange={setQty}
            max={selectedStock > 0 ? selectedStock : 1}
            label="Quantity"
          />
          <div className="flex-1">
            <Button
              ref={addButtonRef}
              onClick={() => add(false)}
              fullWidth
              size="lg"
              disabled={soldOut}
              className="h-12"
            >
              {soldOut ? "Sold out" : "Add to cart"}
            </Button>
          </div>
          <WishlistButton
            productId={product.id}
            productName={product.name}
            variant="inline"
            className="h-12 w-12 shrink-0"
          />
        </div>

        <Button onClick={() => add(true)} variant="secondary" fullWidth disabled={soldOut}>
          Buy it now
        </Button>

        <div className="grid gap-3 border-y border-line py-5 text-[11px] text-muted sm:grid-cols-3">
          <div className="flex items-start gap-2.5">
            <Truck className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Free shipping over ₹2,499</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Return className="mt-0.5 h-4 w-4 shrink-0" />
            <span>14-day easy returns</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Craft className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Small-run, made in India</span>
          </div>
        </div>

        <Accordion items={accordionItems} defaultOpen={0} />
      </div>

      <SizeGuide
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        category={product.category}
      />

      {/* Mobile sticky purchase bar */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bone/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 [transition-timing-function:var(--ease-out-soft)] lg:hidden",
          showMobileBar ? "translate-y-0" : "translate-y-full",
        )}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        aria-hidden={!showMobileBar}
        inert={!showMobileBar}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-medium">{product.name}</p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-1 text-[11px] text-muted">
              <span>{size ? `${color} / ${size}` : "Select a size"} ·</span>
              <Price price={product.price} size="sm" className="inline text-[11px]" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => (size ? add(false) : requireSize())}
            className="h-11 shrink-0 bg-ink px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper"
          >
            {size ? "Add to cart" : "Choose size"}
          </button>
        </div>
      </div>
    </div>
  );
}
