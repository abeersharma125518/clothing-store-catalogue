"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { getBestsellers, productMainImage } from "@/lib/catalog";
import { brand } from "@/lib/brand";
import { formatPrice, summarise, validatePromo } from "@/lib/pricing";
import { readPromo, savePromo, clearPromo } from "@/lib/promo";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { EmptyState, SectionHeading } from "@/components/ui/Primitives";
import { QuantityStepper } from "@/components/ui/Interactive";
import { ArrowRight, Check, Trash, Truck } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function CartPage() {
  const {
    hydrated,
    lines,
    itemCount,
    subtotal,
    updateQty,
    removeLine,
    clearCart,
  } = useStore();
  const { toast } = useToast();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  const [feedback, setFeedback] = useState<{ tone: "success" | "error"; text: string } | null>(
    null,
  );
  const [promoReady, setPromoReady] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    const stored = readPromo();
    if (stored) {
      setApplied(stored);
      setCode(stored);
    }
    setPromoReady(true);
  }, []);

  const promo = useMemo(
    () => (applied ? validatePromo(applied, subtotal) : null),
    [applied, subtotal],
  );
  const discount = promo?.valid ? promo.discount : 0;
  const summary = summarise({ subtotal, discount, method: "standard", cod: true });
  const progress = Math.min(
    100,
    Math.round((subtotal / brand.freeShippingThreshold) * 100),
  );

  const applyCode = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = code.trim().toUpperCase();
    if (!value) {
      setFeedback({ tone: "error", text: "Enter a promo code first." });
      return;
    }
    const result = validatePromo(value, subtotal);
    if (!result.valid) {
      setFeedback({ tone: "error", text: result.message || "That code isn't valid." });
      return;
    }
    setApplied(value);
    savePromo(value);
    setFeedback({ tone: "success", text: result.message });
    toast("Promo code applied.", { tone: "success" });
  };

  const removeCode = () => {
    setApplied("");
    setCode("");
    setFeedback(null);
    clearPromo();
  };

  const handleRemove = (key: string, name: string) => {
    setRemoving(key);
    removeLine(key);
    window.setTimeout(() => setRemoving(null), 300);
    toast(`${name} removed from your cart.`);
  };

  if (!hydrated) {
    return (
      <div className="shell py-12">
        <div className="skeleton h-10 w-56" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            {[0, 1, 2].map((index) => (
              <div key={index} className="flex gap-5">
                <div className="skeleton h-36 w-28" />
                <div className="flex-1 space-y-3 py-1">
                  <div className="skeleton h-4 w-2/3" />
                  <div className="skeleton h-3 w-1/3" />
                  <div className="skeleton h-10 w-32" />
                </div>
              </div>
            ))}
          </div>
          <div className="skeleton h-72 w-full" />
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div>
        <header className="shell pb-8 pt-10 sm:pt-12">
          <p className="eyebrow text-muted">Your bag</p>
          <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
            Your cart.
          </h1>
        </header>
        <div className="shell pb-16 lg:pb-24">
          <EmptyState
            eyebrow="Empty for now"
            title="Your cart is waiting."
            description="Every wardrobe starts with one good piece. Explore the latest drop, or come back to something you saved."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button href="/shop" arrow>
                  Shop all pieces
                </Button>
                <Button href="/wishlist" variant="secondary">
                  View wishlist
                </Button>
              </div>
            }
          />
          <div className="mt-14">
            <SectionHeading
              eyebrow="Most wanted"
              title="Start with a bestseller."
              href="/shop?sort=best-selling"
              linkLabel="Shop bestsellers"
            />
            <div className="mt-8">
              <ProductGrid products={getBestsellers(4)} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="shell border-b border-line pb-8 pt-10 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow text-muted">Your bag</p>
            <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
              Your cart.
            </h1>
            <p className="mt-3 text-sm text-muted">
              {itemCount} {itemCount === 1 ? "piece" : "pieces"} ·{" "}
              {formatPrice(subtotal)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              clearCart();
              clearPromo();
              setApplied("");
              setCode("");
              toast("Your cart has been cleared.");
            }}
            className="text-[10px] uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Empty cart
          </button>
        </div>
      </header>

      <div className="shell py-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14 xl:gap-20">
          <section aria-labelledby="cart-items-heading">
            <h2 id="cart-items-heading" className="sr-only">
              Items in your cart
            </h2>

            <div className="border border-line bg-paper px-4 py-4 sm:px-5">
              <div className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                {summary.freeShippingRemaining > 0 ? (
                  <p className="text-[11px] text-muted">
                    Add{" "}
                    <span className="font-medium text-ink">
                      {formatPrice(summary.freeShippingRemaining)}
                    </span>{" "}
                    for complimentary shipping.
                  </p>
                ) : (
                  <p className="flex items-center gap-1.5 text-[11px] text-success">
                    <Check className="h-3.5 w-3.5" /> Complimentary shipping
                    unlocked.
                  </p>
                )}
              </div>
              <div
                className="mt-3 h-[3px] w-full bg-line"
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

            <ul className="divide-y divide-line border-b border-line">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className={cn(
                    "flex gap-4 py-6 transition-opacity sm:gap-6 sm:py-7",
                    removing === line.key && "opacity-40",
                  )}
                >
                  <Link
                    href={`/products/${line.product.slug}`}
                    className="relative h-[132px] w-[106px] shrink-0 overflow-hidden bg-shell sm:h-[160px] sm:w-[128px]"
                  >
                    <Image
                      src={productMainImage(line.product, line.color)}
                      alt={line.product.name}
                      fill
                      sizes="128px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${line.product.slug}`}
                          className="link-underline text-[13px] font-medium leading-snug sm:text-sm"
                        >
                          {line.product.name}
                        </Link>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                          {line.product.subtitle}
                        </p>
                        <p className="mt-2 text-[11px] text-muted">
                          {line.color} / {line.size === "OS" ? "One Size" : line.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(line.key, line.product.name)}
                        aria-label={`Remove ${line.product.name} from cart`}
                        className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                      <QuantityStepper
                        value={line.qty}
                        onChange={(qty) => updateQty(line.key, qty)}
                        max={line.maxQty}
                        label="Quantity"
                        compact
                      />
                      <div className="text-right">
                        <p className="text-[13px] tabular-nums">
                          {formatPrice(line.lineTotal)}
                        </p>
                        {line.qty > 1 && (
                          <p className="mt-0.5 text-[10px] text-muted">
                            {formatPrice(line.unitPrice)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/shop"
                className="link-underline inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]"
              >
                Continue shopping
              </Link>
              <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
                Prices include all taxes
              </p>
            </div>
          </section>

          <aside aria-labelledby="cart-summary-heading" className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-paper p-5 sm:p-6">
              <h2
                id="cart-summary-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                Order summary
              </h2>

              <dl className="mt-5 space-y-3 text-[12px]">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(summary.subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex items-baseline justify-between gap-3 text-success">
                    <dt>Discount {promo?.code ? `(${promo.code})` : ""}</dt>
                    <dd className="tabular-nums">−{formatPrice(discount)}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">Shipping</dt>
                  <dd className="tabular-nums">
                    {summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">COD fee</dt>
                  <dd className="tabular-nums">{formatPrice(summary.codFee)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4 text-sm">
                  <dt className="font-semibold uppercase tracking-[0.12em]">Total</dt>
                  <dd className="text-base tabular-nums">{formatPrice(summary.total)}</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-line pt-5">
                {applied ? (
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="flex items-center gap-1.5 text-[11px] font-medium">
                        <Check className="h-3.5 w-3.5 text-success" />
                        Code applied: {applied}
                      </p>
                      <button
                        type="button"
                        onClick={removeCode}
                        className="text-[10px] uppercase tracking-[0.1em] text-muted underline-offset-2 hover:text-ink hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    {!promo?.valid && (
                      <p className="mt-2 text-[11px] leading-relaxed text-clay" role="status">
                        {promo?.message ||
                          "This code doesn't apply to your current cart."}
                      </p>
                    )}
                  </div>
                ) : (
                  <form onSubmit={applyCode} noValidate>
                    <label
                      htmlFor="cart-promo"
                      className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                    >
                      Promo code
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="cart-promo"
                        value={code}
                        onChange={(event) => {
                          setCode(event.target.value.toUpperCase());
                          if (feedback) setFeedback(null);
                        }}
                        placeholder="Enter code"
                        autoComplete="off"
                        maxLength={30}
                        className="field h-11 min-h-11 flex-1 uppercase tracking-[0.08em]"
                        aria-invalid={feedback?.tone === "error"}
                        aria-describedby={feedback ? "cart-promo-feedback" : undefined}
                      />
                      <Button type="submit" size="sm" variant="secondary" className="h-11 shrink-0">
                        Apply
                      </Button>
                    </div>
                  </form>
                )}
                <div aria-live="polite">
                  {feedback && (
                    <p
                      id="cart-promo-feedback"
                      className={cn(
                        "mt-2 text-[11px] leading-relaxed",
                        feedback.tone === "error" ? "text-error" : "text-success",
                      )}
                      role={feedback.tone === "error" ? "alert" : "status"}
                    >
                      {feedback.text}
                    </p>
                  )}
                  {!applied && !feedback && promoReady && (
                    <p className="mt-2 text-[10px] text-muted">
                      Try <span className="font-medium text-ink">WELCOME10</span> or{" "}
                      <span className="font-medium text-ink">KAIRO250</span>.
                    </p>
                  )}
                </div>
              </div>

              <Button href="/checkout" fullWidth size="lg" className="mt-6">
                Checkout
              </Button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] text-muted">
                Cash on delivery available across India
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </p>
              <p className="mt-1.5 text-center text-[10px] text-muted">
                Shipping and COD fee calculated at checkout.
              </p>
            </div>

            <div className="mt-4 border border-line p-4">
              <p className="text-[10px] leading-relaxed text-muted">
                Need a hand? Email{" "}
                <a
                  href={`mailto:${brand.email}`}
                  className="text-ink underline underline-offset-2"
                >
                  {brand.email}
                </a>{" "}
                or read our{" "}
                <Link href="/returns" className="text-ink underline underline-offset-2">
                  returns policy
                </Link>
                .
              </p>
            </div>

          </aside>
        </div>

        <section className="mt-16 border-t border-line pt-12 lg:mt-24">
          <SectionHeading
            eyebrow="Keep looking"
            title="Complete the wardrobe."
            href="/shop?sort=best-selling"
            linkLabel="Shop bestsellers"
          />
          <div className="mt-8">
            <ProductGrid products={getBestsellers(4)} />
          </div>
        </section>
      </div>
    </div>
  );
}
