import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/content/PolicyLayout";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply when you browse the Kairo storefront, place a demo order or contact the studio.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Legal"
      title="Terms of service."
      description="The ground rules for using this storefront, placing an order and interacting with the studio."
      updated="2 December 2026"
      sections={[
        {
          id: "demo",
          title: "About this storefront",
          content: (
            <>
              <p>
                This is a demonstration storefront for the fictional label{" "}
                <strong>{brand.name}</strong>. It exists to showcase a complete
                fashion-commerce experience.
              </p>
              <p>
                <strong>
                  Orders placed here are not fulfilled, and no payment is captured.
                </strong>{" "}
                Checkout is deliberately limited to cash on delivery, and the
                confirmation page states that no payment has been taken. Do not
                enter real payment credentials anywhere on this site — the
                storefront does not ask for them.
              </p>
            </>
          ),
        },
        {
          id: "use",
          title: "Using the site",
          content: (
            <>
              <p>
                By browsing this site you agree to use it lawfully and not to
                interfere with its operation. You may not attempt to access
                administrative systems, scrape it at a disruptive rate, or use the
                forms to send unlawful, abusive or misleading content.
              </p>
              <p>
                We may suspend access or block requests that appear abusive,
                including automated form submissions.
              </p>
            </>
          ),
        },
        {
          id: "products",
          title: "Products & availability",
          content: (
            <>
              <p>
                Product names, descriptions, fabrics and imagery are illustrative.
                Stock levels are generated deterministically for the demo, but they
                can change between your cart and checkout because availability is
                rechecked server-side.
              </p>
              <p>
                Colours can appear differently depending on your screen. We try to
                represent fabrics honestly, but minor variation is normal.
              </p>
            </>
          ),
        },
        {
          id: "pricing",
          title: "Pricing & payment",
          content: (
            <>
              <p>
                All prices are shown in Indian rupees and are inclusive of
                applicable taxes. Shipping and cash-on-delivery fees are added at
                checkout and shown before you place the order.
              </p>
              <p>
                Online card and UPI payment is not available in this build. The
                server rejects online payment requests and accepts cash on delivery
                only. No card details are collected.
              </p>
              <p>
                Prices, promotions and shipping thresholds may change without
                notice. A promo code is valid only while it is displayed or
                communicated by the studio, and only on the terms shown.
              </p>
            </>
          ),
        },
        {
          id: "orders",
          title: "Orders",
          content: (
            <>
              <p>
                An order is confirmed when the checkout route returns an order
                number. That number and the order summary are stored on your device;
                they are not stored on a Kairo server in this build.
              </p>
              <p>
                We may refuse or cancel an order if a piece is unavailable, if a
                price error is obvious, or if the request appears fraudulent. In a
                live store, any amount already paid would be refunded in full.
              </p>
            </>
          ),
        },
        {
          id: "shipping-returns",
          title: "Shipping & returns",
          content: (
            <>
              <p>
                Delivery estimates, rates and the returns process are described on
                the <Link href="/shipping">shipping page</Link> and{" "}
                <Link href="/returns">returns page</Link>. Those pages form part of
                these terms.
              </p>
              <p>
                Because this is a demonstration store, no physical shipment is
                created and no refund can be processed for a demo order.
              </p>
            </>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          content: (
            <>
              <p>
                The Kairo name, wordmark, written content, layout and design of this
                storefront are original to this project. You may not copy or
                redistribute them for commercial use without permission.
              </p>
              <p>
                Photography is sourced from Unsplash under the Unsplash licence and
                is used here for demonstration. Product visuals do not depict
                actual Kairo garments.
              </p>
            </>
          ),
        },
        {
          id: "liability",
          title: "Limitation of liability",
          content: (
            <>
              <p>
                This site is provided “as is” for demonstration purposes. To the
                extent permitted by law, we are not liable for any loss arising from
                reliance on demo content, interruptions, or the unavailability of
                the site.
              </p>
              <p>
                Nothing in these terms limits liability that cannot be limited by
                applicable law.
              </p>
            </>
          ),
        },
        {
          id: "law",
          title: "Governing law",
          content: (
            <>
              <p>
                These terms are governed by the laws of India. Any dispute arising
                from use of this site is subject to the exclusive jurisdiction of
                the courts at Mumbai, Maharashtra.
              </p>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact",
          content: (
            <>
              <p>
                Questions about these terms can be sent to{" "}
                <a href={`mailto:${brand.email}`}>{brand.email}</a> or by post to{" "}
                {brand.legalName}, {brand.address.line1}, {brand.address.city},{" "}
                {brand.address.state} {brand.address.pincode}, {brand.address.country}.
              </p>
              <p>
                See also our <Link href="/privacy">privacy policy</Link>.
              </p>
            </>
          ),
        },
      ]}
      footer={
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-muted">Need clarity?</p>
            <p className="mt-2 font-display text-2xl leading-snug">
              Ask before you order.
            </p>
          </div>
          <Button href="/contact" variant="secondary" arrow>
            Contact the studio
          </Button>
        </div>
      }
    />
  );
}
