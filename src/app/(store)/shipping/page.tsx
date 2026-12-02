import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/content/PolicyLayout";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/brand";
import { formatPrice } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Shipping & delivery",
  description:
    "Dispatch times, delivery estimates, shipping rates and tracking for Kairo orders across India.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <PolicyLayout
      eyebrow="Help"
      title="Shipping & delivery."
      description="Everything leaves our Mumbai studio within one business day. Here is how it gets to you, and what it costs."
      updated="2 December 2026"
      sections={[
        {
          id: "dispatch",
          title: "Dispatch",
          content: (
            <>
              <p>
                Orders placed before <strong>2:00 pm IST</strong>, Monday to
                Saturday, are packed and dispatched the same day. Orders placed
                after 2:00 pm, on a Sunday or on a public holiday go out the next
                business day.
              </p>
              <p>
                You will receive an email and SMS with tracking details as soon as
                your parcel is handed to the courier. If you do not see it within
                24 hours, check your spam folder or write to{" "}
                <a href={`mailto:${brand.email}`}>{brand.email}</a>.
              </p>
            </>
          ),
        },
        {
          id: "rates",
          title: "Rates & estimates",
          content: (
            <>
              <p>
                We ship across India. Shipping is calculated at checkout and never
                marked up beyond the courier cost.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] border-collapse text-left text-xs">
                  <caption className="sr-only">Shipping methods and rates</caption>
                  <thead>
                    <tr className="border-b border-ink text-ink">
                      <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">
                        Method
                      </th>
                      <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">
                        Estimate
                      </th>
                      <th scope="col" className="py-2.5 font-semibold uppercase tracking-[0.12em]">
                        Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    <tr>
                      <th scope="row" className="py-3 pr-4 font-medium text-ink">
                        Standard
                      </th>
                      <td className="py-3 pr-4">3–5 business days</td>
                      <td className="py-3">
                        {formatPrice(brand.standardShipping)} — free over{" "}
                        {formatPrice(brand.freeShippingThreshold)}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 pr-4 font-medium text-ink">
                        Express
                      </th>
                      <td className="py-3 pr-4">1–2 business days</td>
                      <td className="py-3">{formatPrice(brand.expressShipping)}</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 pr-4 font-medium text-ink">
                        Cash on delivery
                      </th>
                      <td className="py-3 pr-4">Standard timeline</td>
                      <td className="py-3">{formatPrice(brand.codFee)} handling fee</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Delivery estimates begin from dispatch, not from the moment you
                place the order. Remote PIN codes may take one or two extra days.
              </p>
            </>
          ),
        },
        {
          id: "tracking",
          title: "Tracking your order",
          content: (
            <>
              <p>
                Every parcel is trackable. Use the link in your dispatch email, or
                reply to that email with your order number and we will look it up
                for you.
              </p>
              <p>
                Orders placed while signed in to the device-local account are also
                listed under{" "}
                <Link href="/account">your account</Link>. That history lives on
                your device only, not on our servers.
              </p>
            </>
          ),
        },
        {
          id: "packaging",
          title: "Packaging",
          content: (
            <>
              <p>
                All orders ship in recycled, plastic-free packaging. Garments are
                wrapped in acid-free tissue and sealed with a paper sticker.
              </p>
              <p>
                If you need your order gift-wrapped, add a note at checkout and we
                will include a hand-written card. There is no extra charge.
              </p>
            </>
          ),
        },
        {
          id: "international",
          title: "International orders",
          content: (
            <>
              <p>
                Not yet — we currently ship within India only. International
                delivery is in the works. Join the newsletter at the bottom of any
                page and we will tell you when it launches.
              </p>
            </>
          ),
        },
        {
          id: "issues",
          title: "Lost, delayed or damaged",
          content: (
            <>
              <p>
                If your parcel is delayed beyond the estimate, write to{" "}
                <a href={`mailto:${brand.email}`}>{brand.email}</a> with your order
                number. We will chase the courier and keep you updated.
              </p>
              <p>
                If a piece arrives damaged, send us a photo within 48 hours of
                delivery. We will replace it where stock allows, or refund you in
                full.
              </p>
            </>
          ),
        },
      ]}
      footer={
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-muted">Still unsure?</p>
            <p className="mt-2 font-display text-2xl leading-snug">
              The studio can help.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="secondary" arrow>
              Contact us
            </Button>
            <Button href="/returns" variant="ghost">
              Returns & exchanges
            </Button>
          </div>
        </div>
      }
    />
  );
}
