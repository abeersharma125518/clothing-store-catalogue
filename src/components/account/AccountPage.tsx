"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccount } from "@/components/providers/AccountProvider";
import { useToast } from "@/components/providers/ToastProvider";
import {
  addressSchema,
  INDIAN_STATES,
  type Address,
  type Order,
} from "@/lib/checkout";
import { formatPrice } from "@/lib/pricing";
import { cn, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Interactive";
import { ArrowRight, Check, Trash, User } from "@/components/ui/Icons";

type Tab = "orders" | "profile" | "addresses";

const emptyAddress: Address = {
  firstName: "",
  lastName: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  phone: "",
};

function StatusDot({ status }: { status: Order["status"] }) {
  const tone =
    status === "Delivered"
      ? "bg-success"
      : status === "Shipped"
        ? "bg-clay"
        : status === "Packed"
          ? "bg-warning"
          : "bg-muted";
  return <span className={cn("h-1.5 w-1.5 rounded-full", tone)} aria-hidden="true" />;
}

function OrderCard({ order }: { order: Order }) {
  const count = order.items.reduce((total, item) => total + item.qty, 0);
  return (
    <details className="group border border-line bg-paper">
      <summary className="flex cursor-pointer list-none flex-col gap-3 p-4 transition-colors hover:bg-bone sm:flex-row sm:items-center sm:justify-between sm:p-5 [&::-webkit-details-marker]:hidden">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-line text-[10px] uppercase tracking-[0.1em] text-muted">
            {order.items.length}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium">{order.id}</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-muted">
              {formatDate(order.createdAt)} · {count} {count === 1 ? "piece" : "pieces"}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-5 sm:justify-end">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] text-muted">
            <StatusDot status={order.status} /> {order.status}
          </span>
          <span className="text-[13px] tabular-nums">{formatPrice(order.total)}</span>
          <span className="text-[10px] uppercase tracking-[0.1em] text-muted group-open:hidden">
            View
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.1em] text-muted group-open:inline">
            Hide
          </span>
        </div>
      </summary>

      <div className="border-t border-line px-4 py-5 sm:px-5">
        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li key={`${order.id}-${item.productId}-${item.color}-${item.size}`} className="flex gap-4 py-3 first:pt-0 last:pb-0">
              <Link
                href={`/products/${item.slug}`}
                className="relative h-[84px] w-[68px] shrink-0 overflow-hidden bg-shell"
              >
                <Image src={item.image} alt={item.name} fill sizes="68px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/products/${item.slug}`} className="truncate text-[12px] font-medium hover:underline">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-[10px] text-muted">
                    {item.color} / {item.size === "OS" ? "One Size" : item.size} · Qty {item.qty}
                  </p>
                </div>
                <span className="shrink-0 text-[12px] tabular-nums">
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
          <div className="space-y-1.5 text-[11px] text-muted">
            <p className="eyebrow text-ink">Delivery</p>
            <p>{order.address.firstName} {order.address.lastName}</p>
            <p>{order.address.line1}{order.address.line2 ? `, ${order.address.line2}` : ""}</p>
            <p>{order.address.city}, {order.address.state} {order.address.pincode}</p>
            <p>{order.address.phone}</p>
            <p className="pt-1 uppercase tracking-[0.1em]">
              {order.shippingMethod === "express" ? "Express" : "Standard"} · Cash on delivery
            </p>
          </div>
          <dl className="space-y-2 text-[11px] sm:border-l sm:border-line sm:pl-5">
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
              <dd className="tabular-nums">{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">COD fee</dt>
              <dd className="tabular-nums">{formatPrice(order.codFee)}</dd>
            </div>
            <div className="flex justify-between gap-3 border-t border-line pt-2 text-[12px]">
              <dt className="font-semibold">Total</dt>
              <dd className="tabular-nums">{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </details>
  );
}

export function AccountPage() {
  const {
    hydrated,
    profile,
    orders,
    addresses,
    signedIn,
    signIn,
    signOut,
    addAddress,
    removeAddress,
  } = useAccount();
  const { toast } = useToast();

  const [tab, setTab] = useState<Tab>("orders");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [signInError, setSignInError] = useState<string | undefined>();
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileError, setProfileError] = useState<string | undefined>();
  const [showAddress, setShowAddress] = useState(false);
  const [draft, setDraft] = useState<Address>(emptyAddress);
  const [addressErrors, setAddressErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (profile) {
      setProfileName(profile.name);
      setProfileEmail(profile.email);
    }
  }, [profile]);

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) {
      setSignInError("Enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setSignInError("Enter a valid email address.");
      return;
    }
    signIn(cleanName, cleanEmail);
    setSignInError(undefined);
    setTab("orders");
    toast(`Welcome, ${cleanName.split(" ")[0]}.`, { tone: "success" });
  };

  const handleProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = profileName.trim();
    const cleanEmail = profileEmail.trim().toLowerCase();
    if (cleanName.length < 2) {
      setProfileError("Enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setProfileError("Enter a valid email address.");
      return;
    }
    signIn(cleanName, cleanEmail);
    setProfileError(undefined);
    toast("Your details have been updated.", { tone: "success" });
  };

  const handleAddress = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = addressSchema.safeParse(draft);
    if (!parsed.success) {
      setAddressErrors(
        Object.fromEntries(
          Object.entries(parsed.error.flatten().fieldErrors).map(([key, value]) => [
            key,
            value?.[0] ?? "Check this field.",
          ]),
        ),
      );
      return;
    }
    addAddress(parsed.data);
    setDraft(emptyAddress);
    setAddressErrors({});
    setShowAddress(false);
    toast("Address saved to this device.", { tone: "success" });
  };

  const updateAddress = (key: keyof Address, value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
    if (addressErrors[key]) {
      setAddressErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  };

  if (!hydrated) {
    return (
      <div className="shell py-12">
        <div className="skeleton h-10 w-64" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div className="skeleton h-40 w-full" />
          <div className="space-y-4">
            <div className="skeleton h-20 w-full" />
            <div className="skeleton h-20 w-full" />
            <div className="skeleton h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!signedIn || !profile) {
    return (
      <div>
        <header className="shell border-b border-line pb-8 pt-10 sm:pt-12">
          <p className="eyebrow text-muted">Your account</p>
          <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
            Good to see you.
          </h1>
        </header>

        <div className="shell py-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="border border-line bg-paper p-6 sm:p-8">
              <p className="eyebrow text-muted">Sign in</p>
              <h2 className="mt-3 font-display text-3xl leading-none">
                Your details, on this device.
              </h2>
              <p className="mt-3 text-[12px] leading-relaxed text-muted">
                No password, no server. This demo account keeps your profile, saved
                addresses and order history in this browser only.
              </p>

              <form onSubmit={handleSignIn} noValidate className="mt-6 space-y-4">
                <Field label="Name" htmlFor="account-name" error={signInError && signInError.includes("name") ? signInError : undefined}>
                  <input
                    id="account-name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setSignInError(undefined);
                    }}
                    autoComplete="name"
                    className="field"
                    placeholder="Your name"
                    aria-invalid={Boolean(signInError && signInError.includes("name"))}
                  />
                </Field>
                <Field label="Email" htmlFor="account-email" error={signInError && !signInError.includes("name") ? signInError : undefined}>
                  <input
                    id="account-email"
                    type="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setSignInError(undefined);
                    }}
                    autoComplete="email"
                    className="field"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(signInError && !signInError.includes("name"))}
                  />
                </Field>
                <Button type="submit" fullWidth>
                  Continue
                </Button>
              </form>
              <p className="mt-4 text-[10px] leading-relaxed text-muted">
                By continuing you agree to our{" "}
                <Link href="/terms" className="underline underline-offset-2 hover:text-ink">
                  terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                  privacy policy
                </Link>
                .
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line">
                  <User className="h-5 w-5 text-muted" />
                </span>
                <div>
                  <p className="text-[12px] font-medium">No account needed to shop</p>
                  <p className="text-[11px] text-muted">Checkout as a guest anytime.</p>
                </div>
              </div>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {[
                  "Save addresses for faster checkout.",
                  "Keep your order history on this device.",
                  "No password to remember, no inbox noise.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 py-3.5 text-[12px] text-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
                    {line}
                  </li>
                ))}
              </ul>

              {orders.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="eyebrow text-muted">Orders on this device</h2>
                    <span className="text-[10px] text-muted">{orders.length}</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {orders.slice(0, 3).map((order) => (
                      <OrderCard key={order.id} order={order} />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[11px] leading-relaxed text-muted">
                  Looking for an order but don&apos;t see it? Orders are stored per
                  browser. Email{" "}
                  <a href="mailto:studio@kairo.in" className="text-ink underline underline-offset-2">
                    studio@kairo.in
                  </a>{" "}
                  and we&apos;ll help.
                </p>
                <Link
                  href="/shop"
                  className="link-underline mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]"
                >
                  Continue shopping <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: Tab; label: string; count?: number }> = [
    { id: "orders", label: "Orders", count: orders.length },
    { id: "profile", label: "Profile" },
    { id: "addresses", label: "Addresses", count: addresses.length },
  ];

  return (
    <div>
      <header className="shell border-b border-line pb-8 pt-10 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow text-muted">Your account</p>
            <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
              {profile.name.split(" ")[0]}&apos;s account.
            </h1>
            <p className="mt-3 text-sm text-muted">{profile.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              signOut();
              toast("Signed out on this device.");
            }}
            className="text-[10px] uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="shell py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <aside>
            <div className="border border-line bg-paper p-5">
              <p className="text-[13px] font-medium">{profile.name}</p>
              <p className="mt-1 truncate text-[11px] text-muted">{profile.email}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.12em] text-muted">
                Member since {formatDate(profile.since)}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Account sections"
              className="mt-4 flex flex-col border border-line bg-paper"
            >
              {tabs.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === entry.id}
                  aria-controls={`account-panel-${entry.id}`}
                  id={`account-tab-${entry.id}`}
                  onClick={() => setTab(entry.id)}
                  className={cn(
                    "flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors last:border-b-0",
                    tab === entry.id ? "bg-ink text-paper" : "text-muted hover:text-ink",
                  )}
                >
                  {entry.label}
                  {entry.count !== undefined && (
                    <span className={cn("text-[9px]", tab === entry.id ? "text-paper/60" : "text-muted")}>
                      {entry.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 border border-line p-4">
              <p className="text-[10px] leading-relaxed text-muted">
                This account is stored on this device only. Clearing browser data
                will remove your saved details.
              </p>
            </div>
          </aside>

          <div>
            {tab === "orders" && (
              <section
                role="tabpanel"
                id="account-panel-orders"
                aria-labelledby="account-tab-orders"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
                  <h2 className="font-display text-3xl">Order history.</h2>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                    {orders.length} {orders.length === 1 ? "order" : "orders"}
                  </p>
                </div>
                {orders.length === 0 ? (
                  <div className="mt-6 border border-line bg-paper px-6 py-14 text-center">
                    <p className="font-display text-2xl">No orders yet.</p>
                    <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-muted">
                      When you place an order, it will appear here on this device.
                    </p>
                    <Button href="/shop" className="mt-6" size="sm" arrow>
                      Start shopping
                    </Button>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {orders.map((order) => (
                      <OrderCard key={order.id} order={order} />
                    ))}
                  </div>
                )}
              </section>
            )}

            {tab === "profile" && (
              <section
                role="tabpanel"
                id="account-panel-profile"
                aria-labelledby="account-tab-profile"
              >
                <div className="border-b border-line pb-4">
                  <h2 className="font-display text-3xl">Profile.</h2>
                  <p className="mt-2 text-[12px] text-muted">
                    Your name and email are used to prefill checkout on this device.
                  </p>
                </div>
                <form onSubmit={handleProfile} noValidate className="mt-6 max-w-lg space-y-4">
                  <Field
                    label="Name"
                    htmlFor="profile-name"
                    error={profileError?.includes("name") ? profileError : undefined}
                  >
                    <input
                      id="profile-name"
                      value={profileName}
                      onChange={(event) => {
                        setProfileName(event.target.value);
                        setProfileError(undefined);
                      }}
                      autoComplete="name"
                      className="field"
                    />
                  </Field>
                  <Field
                    label="Email"
                    htmlFor="profile-email"
                    error={profileError && !profileError.includes("name") ? profileError : undefined}
                  >
                    <input
                      id="profile-email"
                      type="email"
                      inputMode="email"
                      value={profileEmail}
                      onChange={(event) => {
                        setProfileEmail(event.target.value);
                        setProfileError(undefined);
                      }}
                      autoComplete="email"
                      className="field"
                    />
                  </Field>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button type="submit">Save changes</Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setProfileName(profile.name);
                        setProfileEmail(profile.email);
                        setProfileError(undefined);
                      }}
                    >
                      Reset
                    </Button>
                  </div>
                </form>
              </section>
            )}

            {tab === "addresses" && (
              <section
                role="tabpanel"
                id="account-panel-addresses"
                aria-labelledby="account-tab-addresses"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <h2 className="font-display text-3xl">Addresses.</h2>
                    <p className="mt-2 text-[12px] text-muted">
                      Saved addresses are offered at checkout on this device.
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => setShowAddress((value) => !value)}
                  >
                    {showAddress ? "Cancel" : "Add address"}
                  </Button>
                </div>

                {showAddress && (
                  <form onSubmit={handleAddress} noValidate className="mt-6 border border-line bg-paper p-5 sm:p-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="First name" htmlFor="addr-first" error={addressErrors.firstName}>
                        <input id="addr-first" value={draft.firstName} onChange={(e) => updateAddress("firstName", e.target.value)} className="field" autoComplete="given-name" />
                      </Field>
                      <Field label="Last name" htmlFor="addr-last" error={addressErrors.lastName}>
                        <input id="addr-last" value={draft.lastName} onChange={(e) => updateAddress("lastName", e.target.value)} className="field" autoComplete="family-name" />
                      </Field>
                      <Field label="Address" htmlFor="addr-line1" error={addressErrors.line1} className="sm:col-span-2">
                        <input id="addr-line1" value={draft.line1} onChange={(e) => updateAddress("line1", e.target.value)} className="field" autoComplete="address-line1" placeholder="House / flat, street" />
                      </Field>
                      <Field label="Apartment, landmark" htmlFor="addr-line2" optional error={addressErrors.line2} className="sm:col-span-2">
                        <input id="addr-line2" value={draft.line2 ?? ""} onChange={(e) => updateAddress("line2", e.target.value)} className="field" autoComplete="address-line2" />
                      </Field>
                      <Field label="City" htmlFor="addr-city" error={addressErrors.city}>
                        <input id="addr-city" value={draft.city} onChange={(e) => updateAddress("city", e.target.value)} className="field" autoComplete="address-level2" />
                      </Field>
                      <Field label="State" htmlFor="addr-state" error={addressErrors.state}>
                        <select id="addr-state" value={draft.state} onChange={(e) => updateAddress("state", e.target.value)} className="field" autoComplete="address-level1">
                          <option value="">Select state</option>
                          {INDIAN_STATES.map((state) => (
                            <option key={state} value={state}>{state}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="PIN code" htmlFor="addr-pin" error={addressErrors.pincode}>
                        <input id="addr-pin" value={draft.pincode} onChange={(e) => updateAddress("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} className="field hide-spin" inputMode="numeric" autoComplete="postal-code" />
                      </Field>
                      <Field label="Phone" htmlFor="addr-phone" error={addressErrors.phone}>
                        <input id="addr-phone" value={draft.phone} onChange={(e) => updateAddress("phone", e.target.value.replace(/\D/g, "").slice(0, 10))} className="field hide-spin" inputMode="tel" autoComplete="tel-national" />
                      </Field>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Button type="submit" size="sm">Save address</Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setDraft(emptyAddress);
                          setAddressErrors({});
                          setShowAddress(false);
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                )}

                {addresses.length === 0 ? (
                  <div className="mt-6 border border-line bg-paper px-6 py-12 text-center">
                    <p className="font-display text-2xl">No saved addresses.</p>
                    <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-muted">
                      Add one above and it will be available at checkout.
                    </p>
                  </div>
                ) : (
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {addresses.map((address) => (
                      <li key={`${address.pincode}-${address.line1}`} className="relative border border-line bg-paper p-4">
                        <p className="text-[12px] font-medium">
                          {address.firstName} {address.lastName}
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                          {address.line1}
                          {address.line2 ? `, ${address.line2}` : ""}
                          <br />
                          {address.city}, {address.state} {address.pincode}
                          <br />
                          {address.phone}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            removeAddress(address.pincode, address.line1);
                            toast("Address removed.");
                          }}
                          aria-label={`Remove address in ${address.city}`}
                          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-ink"
                        >
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
