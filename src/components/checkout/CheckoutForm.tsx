"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { useAccount } from "@/components/providers/AccountProvider";
import { useToast } from "@/components/providers/ToastProvider";
import {
  checkoutSchema,
  INDIAN_STATES,
  type Address,
  type CheckoutResponse,
  type Order,
} from "@/lib/checkout";
import { readPromo, savePromo, clearPromo } from "@/lib/promo";
import { storeLastOrder } from "@/lib/orders";
import { createDemoOrder, STATIC_DEMO } from "@/lib/demo";
import {
  formatPrice,
  SHIPPING_METHODS,
  shippingCost,
  summarise,
  validatePromo,
  type ShippingMethodId,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Interactive";
import { EmptyState } from "@/components/ui/Primitives";
import { ArrowRight, Check, ChevronRight, Lock, Truck } from "@/components/ui/Icons";

interface FormState {
  email: string;
  shippingMethod: ShippingMethodId;
  firstName: string;
  lastName: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  notes: string;
}

const initialForm: FormState = {
  email: "",
  shippingMethod: "standard",
  firstName: "",
  lastName: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  phone: "",
  notes: "",
};

const FIELD_IDS: Record<string, string> = {
  email: "checkout-email",
  "address.firstName": "checkout-firstName",
  "address.lastName": "checkout-lastName",
  "address.line1": "checkout-line1",
  "address.line2": "checkout-line2",
  "address.city": "checkout-city",
  "address.state": "checkout-state",
  "address.pincode": "checkout-pincode",
  "address.phone": "checkout-phone",
  notes: "checkout-notes",
};

function issuesToFields(error: {
  issues: Array<{ path: Array<string | number>; message: string }>;
}): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (key && !fields[key]) fields[key] = issue.message;
  }
  return fields;
}

export function CheckoutForm() {
  const router = useRouter();
  const { hydrated, lines, itemCount, subtotal, clearCart } = useStore();
  const { hydrated: accountHydrated, profile, addresses, addOrder, addAddress } = useAccount();
  const { toast } = useToast();

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    tone: "success" | "error";
    text: string;
  } | null>(null);
  const prefilled = useRef(false);

  useEffect(() => {
    const stored = readPromo();
    if (stored) {
      setAppliedPromo(stored);
      setPromoInput(stored);
    }
  }, []);

  useEffect(() => {
    if (!accountHydrated || prefilled.current) return;
    prefilled.current = true;
    setForm((current) => {
      const next = { ...current };
      if (profile?.email && !next.email) next.email = profile.email;
      const saved = addresses[0];
      if (saved) {
        next.firstName = next.firstName || saved.firstName;
        next.lastName = next.lastName || saved.lastName;
        next.line1 = next.line1 || saved.line1;
        next.line2 = next.line2 || saved.line2 || "";
        next.city = next.city || saved.city;
        next.state = next.state || saved.state;
        next.pincode = next.pincode || saved.pincode;
        next.phone = next.phone || saved.phone;
      }
      return next;
    });
  }, [accountHydrated, profile, addresses]);

  const promo = useMemo(
    () => (appliedPromo ? validatePromo(appliedPromo, subtotal) : null),
    [appliedPromo, subtotal],
  );
  const discount = promo?.valid ? promo.discount : 0;
  const totals = summarise({
    subtotal,
    discount,
    method: form.shippingMethod,
    cod: true,
  });

  const change = (patch: Partial<FormState>, errorKey?: string) => {
    setForm((current) => ({ ...current, ...patch }));
    if (errorKey) {
      setErrors((current) => {
        if (!current[errorKey]) return current;
        const next = { ...current };
        delete next[errorKey];
        return next;
      });
    }
    setSubmitError("");
  };

  const fillAddress = (address: Address) => {
    setForm((current) => ({
      ...current,
      firstName: address.firstName,
      lastName: address.lastName,
      line1: address.line1,
      line2: address.line2 ?? "",
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      phone: address.phone,
    }));
    setErrors({});
    setSubmitError("");
    toast("Address filled from this device.");
  };

  const applyPromo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = promoInput.trim().toUpperCase();
    if (!value) {
      setPromoFeedback({ tone: "error", text: "Enter a promo code first." });
      return;
    }
    const result = validatePromo(value, subtotal);
    if (!result.valid) {
      setPromoFeedback({ tone: "error", text: result.message || "That code isn't valid." });
      return;
    }
    setAppliedPromo(value);
    savePromo(value);
    setPromoFeedback({ tone: "success", text: result.message });
  };

  const removePromo = () => {
    setAppliedPromo("");
    setPromoInput("");
    setPromoFeedback(null);
    clearPromo();
  };

  const completeOrder = (order: Order) => {
    addOrder(order);
    addAddress(order.address);
    clearCart();
    clearPromo();
    storeLastOrder(order);
    toast(
      STATIC_DEMO ? "Demo order saved to this device." : "Order placed. Thank you.",
      { tone: "success" },
    );
    router.push("/checkout/success");
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitError("");

    const payload = {
      email: form.email,
      shippingMethod: form.shippingMethod,
      paymentMethod: "cod" as const,
      promoCode: appliedPromo,
      notes: form.notes,
      address: {
        firstName: form.firstName,
        lastName: form.lastName,
        line1: form.line1,
        line2: form.line2,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        phone: form.phone,
      },
      items: lines.map((line) => ({
        productId: line.product.id,
        color: line.color,
        size: line.size,
        qty: line.qty,
      })),
    };

    const parsed = checkoutSchema.safeParse(payload);
    if (!parsed.success) {
      const fields = issuesToFields(parsed.error);
      setErrors(fields);
      setSubmitError("Please check the highlighted fields.");
      const first = Object.keys(fields).find((key) => FIELD_IDS[key]);
      if (first) {
        document.getElementById(FIELD_IDS[first])?.focus();
      }
      return;
    }

    setSubmitting(true);
    try {
      if (STATIC_DEMO) {
        const result = createDemoOrder(parsed.data);
        if (!result.ok) {
          setSubmitError(result.error);
          if (result.fields) {
            setErrors(result.fields);
            const first = Object.keys(result.fields).find((key) => FIELD_IDS[key]);
            if (first) document.getElementById(FIELD_IDS[first])?.focus();
          }
          return;
        }
        completeOrder(result.order);
        return;
      }

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as
        | CheckoutResponse
        | { error?: string; fields?: Record<string, string> };

      if (!response.ok || !("ok" in data)) {
        const failure = data as { error?: string; fields?: Record<string, string> };
        setSubmitError(
          failure.error ?? "We couldn't place that order. Please try again.",
        );
        if (failure.fields) {
          setErrors(failure.fields);
          const first = Object.keys(failure.fields).find((key) => FIELD_IDS[key]);
          if (first) document.getElementById(FIELD_IDS[first])?.focus();
        }
        return;
      }

      completeOrder(data.order);
    } catch {
      setSubmitError(
        "We couldn't reach the checkout. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="shell py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="space-y-5">
            <div className="skeleton h-8 w-48" />
            <div className="skeleton h-14 w-full" />
            <div className="skeleton h-14 w-full" />
            <div className="skeleton h-52 w-full" />
          </div>
          <div className="skeleton h-80 w-full" />
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="shell py-12 lg:py-16">
        <EmptyState
          eyebrow="Checkout"
          title="Your cart is empty."
          description="Add a piece to your cart before checking out. Everything is made in small runs, so the good ones don't stay long."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button href="/shop" arrow>
                Shop all pieces
              </Button>
              <Button href="/cart" variant="secondary">
                Back to cart
              </Button>
            </div>
          }
        />
      </div>
    );
  }

  const standardPrice = shippingCost(subtotal, "standard", discount);
  const shippingOptions: Array<{
    id: ShippingMethodId;
    price: number;
  }> = [
    { id: "standard", price: standardPrice },
    { id: "express", price: SHIPPING_METHODS.express.price },
  ];

  return (
    <div className="shell py-8 lg:py-12">
      <nav aria-label="Checkout progress" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted">
          <li>
            <Link href="/cart" className="transition-colors hover:text-ink">
              Cart
            </Link>
          </li>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <li className="text-ink" aria-current="step">
            Information
          </li>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <li>Payment</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14 xl:gap-20">
        <form id="checkout-form" onSubmit={submit} noValidate>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="eyebrow text-muted">Checkout</p>
              <h1 className="mt-2 font-display text-[2.5rem] leading-[0.95] tracking-[-0.02em] sm:text-5xl">
                Almost yours.
              </h1>
            </div>
            <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-muted">
              <Lock className="h-3.5 w-3.5" /> Cash on delivery
            </p>
          </div>

          {STATIC_DEMO && (
            <div
              className="mt-5 border border-line bg-shell/60 px-4 py-3 text-[11px] leading-relaxed text-muted"
              role="note"
            >
              <span className="font-semibold text-ink">Static demo.</span>{" "}
              This build runs entirely in your browser. No payment is taken and
              no order reaches a real warehouse — your order is saved only on
              this device.
            </div>
          )}

          {submitError && (
            <div
              className="mt-5 border border-error/30 bg-error/[0.06] px-4 py-3 text-[12px] leading-relaxed text-error"
              role="alert"
            >
              {submitError}
            </div>
          )}

          <section className="mt-8" aria-labelledby="checkout-contact-heading">
            <div className="flex items-baseline justify-between gap-3">
              <h2
                id="checkout-contact-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                01 — Contact
              </h2>
              <Link
                href="/account"
                className="text-[10px] uppercase tracking-[0.1em] text-muted underline-offset-2 hover:text-ink hover:underline"
              >
                Use saved details
              </Link>
            </div>
            <div className="mt-4 max-w-xl">
              <Field
                label="Email address"
                htmlFor="checkout-email"
                error={errors.email}
                hint="For your order confirmation"
              >
                <input
                  id="checkout-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => change({ email: event.target.value }, "email")}
                  className="field"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "checkout-email-error" : undefined}
                  placeholder="you@example.com"
                />
              </Field>
            </div>
          </section>

          <section className="mt-9" aria-labelledby="checkout-address-heading">
            <h2
              id="checkout-address-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              02 — Delivery address
            </h2>

            {addresses.length > 0 && (
              <div className="mt-4">
                <p className="eyebrow mb-2 text-muted">Saved on this device</p>
                <div className="flex flex-wrap gap-2">
                  {addresses.map((address) => (
                    <button
                      key={`${address.pincode}-${address.line1}`}
                      type="button"
                      onClick={() => fillAddress(address)}
                      className="border border-line-strong px-3 py-2 text-left text-[10px] uppercase tracking-[0.08em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {address.firstName} {address.lastName} · {address.city}{" "}
                      {address.pincode}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                label="First name"
                htmlFor="checkout-firstName"
                error={errors["address.firstName"]}
              >
                <input
                  id="checkout-firstName"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={(event) => change({ firstName: event.target.value }, "address.firstName")}
                  className="field"
                  aria-invalid={Boolean(errors["address.firstName"])}
                />
              </Field>
              <Field
                label="Last name"
                htmlFor="checkout-lastName"
                error={errors["address.lastName"]}
              >
                <input
                  id="checkout-lastName"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={(event) => change({ lastName: event.target.value }, "address.lastName")}
                  className="field"
                  aria-invalid={Boolean(errors["address.lastName"])}
                />
              </Field>
              <Field
                label="Address"
                htmlFor="checkout-line1"
                error={errors["address.line1"]}
                className="sm:col-span-2"
              >
                <input
                  id="checkout-line1"
                  autoComplete="address-line1"
                  value={form.line1}
                  onChange={(event) => change({ line1: event.target.value }, "address.line1")}
                  className="field"
                  aria-invalid={Boolean(errors["address.line1"])}
                  placeholder="House / flat, street"
                />
              </Field>
              <Field
                label="Apartment, landmark"
                htmlFor="checkout-line2"
                optional
                error={errors["address.line2"]}
                className="sm:col-span-2"
              >
                <input
                  id="checkout-line2"
                  autoComplete="address-line2"
                  value={form.line2}
                  onChange={(event) => change({ line2: event.target.value }, "address.line2")}
                  className="field"
                />
              </Field>
              <Field label="City" htmlFor="checkout-city" error={errors["address.city"]}>
                <input
                  id="checkout-city"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(event) => change({ city: event.target.value }, "address.city")}
                  className="field"
                  aria-invalid={Boolean(errors["address.city"])}
                />
              </Field>
              <Field label="State" htmlFor="checkout-state" error={errors["address.state"]}>
                <select
                  id="checkout-state"
                  autoComplete="address-level1"
                  value={form.state}
                  onChange={(event) => change({ state: event.target.value }, "address.state")}
                  className="field"
                  aria-invalid={Boolean(errors["address.state"])}
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="PIN code"
                htmlFor="checkout-pincode"
                error={errors["address.pincode"]}
              >
                <input
                  id="checkout-pincode"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  value={form.pincode}
                  onChange={(event) =>
                    change(
                      { pincode: event.target.value.replace(/\D/g, "").slice(0, 6) },
                      "address.pincode",
                    )
                  }
                  className="field hide-spin"
                  aria-invalid={Boolean(errors["address.pincode"])}
                  placeholder="400050"
                />
              </Field>
              <Field
                label="Phone"
                htmlFor="checkout-phone"
                error={errors["address.phone"]}
                hint="For delivery updates"
              >
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  value={form.phone}
                  onChange={(event) =>
                    change(
                      { phone: event.target.value.replace(/\D/g, "").slice(0, 10) },
                      "address.phone",
                    )
                  }
                  className="field hide-spin"
                  aria-invalid={Boolean(errors["address.phone"])}
                  placeholder="10-digit mobile number"
                />
              </Field>
            </div>
          </section>

          <section className="mt-9" aria-labelledby="checkout-shipping-heading">
            <h2
              id="checkout-shipping-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              03 — Delivery method
            </h2>
            <div className="mt-4 space-y-2">
              {shippingOptions.map((option) => {
                const method = SHIPPING_METHODS[option.id];
                const selected = form.shippingMethod === option.id;
                return (
                  <label
                    key={option.id}
                    className={cn(
                      "flex cursor-pointer items-start justify-between gap-4 border px-4 py-4 transition-colors",
                      selected
                        ? "border-ink bg-paper"
                        : "border-line bg-transparent hover:border-line-strong",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value={option.id}
                        checked={selected}
                        onChange={() =>
                          change({ shippingMethod: option.id }, "shippingMethod")
                        }
                        className="mt-1 h-4 w-4 accent-ink"
                      />
                      <div>
                        <p className="text-[12px] font-medium">{method.label}</p>
                        <p className="mt-0.5 text-[11px] text-muted">{method.detail}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[12px] tabular-nums">
                      {option.price === 0 ? "Free" : formatPrice(option.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="mt-9" aria-labelledby="checkout-payment-heading">
            <h2
              id="checkout-payment-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              04 — Payment
            </h2>
            <div className="mt-4 space-y-2">
              <div className="flex items-start gap-3 border border-ink bg-paper px-4 py-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked
                  readOnly
                  className="mt-1 h-4 w-4 accent-ink"
                  aria-label="Cash on delivery"
                />
                <div className="flex-1">
                  <p className="text-[12px] font-medium">Cash on delivery</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                    Pay in cash when your order arrives. A ₹{totals.codFee} handling
                    fee applies.
                  </p>
                </div>
                <Check className="mt-0.5 h-4 w-4 shrink-0" />
              </div>
              <div
                className="flex items-start gap-3 border border-line px-4 py-4 opacity-60"
                aria-disabled="true"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online"
                  disabled
                  className="mt-1 h-4 w-4"
                  aria-label="UPI and cards, coming soon"
                />
                <div className="flex-1">
                  <p className="text-[12px] font-medium">UPI / Cards</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                    Online payments are not available yet. We&apos;re working on it.
                  </p>
                </div>
                <span className="shrink-0 border border-line-strong px-2 py-1 text-[9px] uppercase tracking-[0.1em] text-muted">
                  Soon
                </span>
              </div>
            </div>
            {errors.paymentMethod && (
              <p className="mt-2 text-[11px] text-error" role="alert">
                {errors.paymentMethod}
              </p>
            )}
          </section>

          <section className="mt-9" aria-labelledby="checkout-notes-heading">
            <h2
              id="checkout-notes-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              05 — Order notes
            </h2>
            <Field
              label="Anything we should know?"
              htmlFor="checkout-notes"
              optional
              hint={`${form.notes.length}/500`}
              className="mt-4 max-w-xl"
            >
              <textarea
                id="checkout-notes"
                value={form.notes}
                onChange={(event) => change({ notes: event.target.value.slice(0, 500) }, "notes")}
                rows={3}
                className="field resize-none"
                placeholder="Delivery instructions, gift note, or a question for the studio."
              />
            </Field>
          </section>

          <div className="mt-8 border-t border-line pt-6">
            <Button type="submit" size="lg" fullWidth loading={submitting} arrow={!submitting}>
              {submitting ? "Placing your order" : `Place order · ${formatPrice(totals.total)}`}
            </Button>
            <p className="mt-3 text-center text-[10px] leading-relaxed text-muted">
              By placing this order you agree to our{" "}
              <Link href="/terms" className="underline underline-offset-2 hover:text-ink">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/returns" className="underline underline-offset-2 hover:text-ink">
                returns policy
              </Link>
              .
            </p>
          </div>
        </form>

        <aside aria-labelledby="checkout-summary-heading" className="lg:sticky lg:top-8 lg:self-start">
          <div className="border border-line bg-paper">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <h2
                id="checkout-summary-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                Order summary
              </h2>
              <Link
                href="/cart"
                className="text-[10px] uppercase tracking-[0.1em] text-muted underline-offset-2 hover:text-ink hover:underline"
              >
                Edit cart
              </Link>
            </div>

            <ul className="max-h-[280px] divide-y divide-line overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3 py-4">
                  <div className="relative h-[76px] w-[62px] shrink-0 overflow-hidden bg-shell">
                    <Image
                      src={line.product.images[0]?.src ?? ""}
                      alt={line.product.name}
                      fill
                      sizes="62px"
                      className="object-cover"
                    />
                    <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center bg-ink px-1 text-[9px] text-paper">
                      {line.qty}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <p className="truncate text-[12px] font-medium">{line.product.name}</p>
                    <p className="mt-0.5 text-[10px] text-muted">
                      {line.color} / {line.size === "OS" ? "One Size" : line.size}
                    </p>
                  </div>
                  <span className="self-center text-[12px] tabular-nums">
                    {formatPrice(line.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 py-4">
              {appliedPromo ? (
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-medium">
                      <Check className="h-3.5 w-3.5 text-success" /> {appliedPromo}
                    </p>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-[10px] uppercase tracking-[0.1em] text-muted underline-offset-2 hover:text-ink hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  {promo && !promo.valid && (
                    <p className="mt-2 text-[11px] leading-relaxed text-clay" role="status">
                      {promo.message}
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={applyPromo} noValidate>
                  <label
                    htmlFor="checkout-promo"
                    className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Promo code
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input
                      id="checkout-promo"
                      value={promoInput}
                      onChange={(event) => {
                        setPromoInput(event.target.value.toUpperCase());
                        setPromoFeedback(null);
                      }}
                      placeholder="Enter code"
                      autoComplete="off"
                      maxLength={30}
                      className="field h-10 min-h-10 flex-1 uppercase tracking-[0.08em]"
                      aria-invalid={promoFeedback?.tone === "error"}
                    />
                    <Button type="submit" size="sm" variant="secondary" className="h-10 shrink-0">
                      Apply
                    </Button>
                  </div>
                </form>
              )}
              <div aria-live="polite">
                {promoFeedback && (
                  <p
                    className={cn(
                      "mt-2 text-[11px] leading-relaxed",
                      promoFeedback.tone === "error" ? "text-error" : "text-success",
                    )}
                    role={promoFeedback.tone === "error" ? "alert" : "status"}
                  >
                    {promoFeedback.text}
                  </p>
                )}
              </div>
              {errors.promoCode && (
                <p className="mt-2 text-[11px] text-error" role="alert">
                  {errors.promoCode}
                </p>
              )}
            </div>

            <dl className="space-y-2.5 border-t border-line px-5 py-4 text-[12px]">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted">
                  Subtotal · {itemCount} {itemCount === 1 ? "piece" : "pieces"}
                </dt>
                <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex items-baseline justify-between gap-3 text-success">
                  <dt>Discount{promo?.code ? ` (${promo.code})` : ""}</dt>
                  <dd className="tabular-nums">−{formatPrice(discount)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted">Shipping</dt>
                <dd className="tabular-nums">
                  {totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted">COD fee</dt>
                <dd className="tabular-nums">{formatPrice(totals.codFee)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3 text-sm">
                <dt className="font-semibold uppercase tracking-[0.1em]">Total</dt>
                <dd className="text-base tabular-nums">{formatPrice(totals.total)}</dd>
              </div>
            </dl>

            <div className="border-t border-line px-5 py-4">
              <Button
                type="submit"
                form="checkout-form"
                fullWidth
                loading={submitting}
                className="hidden lg:flex"
              >
                Place order
              </Button>
              <p className="mt-3 text-center text-[10px] text-muted">
                Inclusive of all taxes · Cash on delivery
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-2 border border-line p-4 text-[10px] text-muted">
            <p className="flex items-center gap-2">
              <Truck className="h-3.5 w-3.5 shrink-0" /> Dispatched within 24 hours on
              business days.
            </p>
            <p className="flex items-center gap-2">
              <ArrowRight className="h-3.5 w-3.5 shrink-0" /> 14-day returns on unworn
              pieces.
            </p>
            <p className="flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 shrink-0" />{" "}
              {STATIC_DEMO
                ? "Prices and stock checked against the catalogue in your browser."
                : "Prices and stock verified on our server."}
            </p>
          </div>

          {errors.items && (
            <p className="mt-3 text-[11px] leading-relaxed text-error" role="alert">
              {errors.items}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
