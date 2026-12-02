import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/content/PolicyLayout";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Kairo handles your information: device-local cart, wishlist and account data, plus what is sent when you check out or contact the studio.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyLayout
      eyebrow="Legal"
      title="Privacy policy."
      description="A plain-language account of what this storefront stores, where it lives, and how to remove it."
      updated="2 December 2026"
      sections={[
        {
          id: "demonstration",
          title: "About this build",
          content: (
            <>
              <p>
                This is a demonstration storefront for the fictional label{" "}
                <strong>{brand.name}</strong>. It is designed to show a complete
                shopping experience without collecting or retaining personal data
                on a server.
              </p>
              <p>
                Cart, wishlist, demo profile, saved addresses and order history are
                stored in your browser&apos;s local storage. Checkout details are
                sent to a server route for validation, recalculated, and returned —
                they are not written to a database in this build.
              </p>
            </>
          ),
        },
        {
          id: "collect",
          title: "What we collect",
          content: (
            <>
              <p>There are three situations where information leaves your device:</p>
              <ul>
                <li>
                  <strong>Checkout.</strong> Your email, delivery address, chosen
                  shipping method and cart lines are sent to the order route so
                  prices and stock can be verified server-side.
                </li>
                <li>
                  <strong>Contact.</strong> Your name, email, topic, optional order
                  number and message are sent to the contact route for validation.
                </li>
                <li>
                  <strong>Newsletter.</strong> Your email address is sent to the
                  newsletter route so it can be validated.
                </li>
              </ul>
              <p>
                Standard technical information — such as your IP address and
                browser user agent — is visible to any web server as part of making
                a request. We use the IP address only for basic abuse prevention on
                the form endpoints.
              </p>
            </>
          ),
        },
        {
          id: "local-storage",
          title: "What stays on your device",
          content: (
            <>
              <p>
                The following are kept in your browser using <code>localStorage</code>{" "}
                or <code>sessionStorage</code> so the storefront works between
                visits:
              </p>
              <ul>
                <li>Cart contents and quantities.</li>
                <li>Wishlist and recently viewed pieces.</li>
                <li>Demo account profile and saved addresses.</li>
                <li>Order history created by this device.</li>
                <li>The last order summary shown on the confirmation page.</li>
                <li>The promo code you last applied.</li>
              </ul>
              <p>
                None of this is uploaded to a Kairo server. Clearing your browser
                storage removes it permanently.
              </p>
            </>
          ),
        },
        {
          id: "use",
          title: "How information is used",
          content: (
            <>
              <p>Information submitted to the form routes is used only to:</p>
              <ul>
                <li>Validate that a request is well-formed and not abusive.</li>
                <li>Recalculate prices, discounts, shipping and stock at checkout.</li>
                <li>Return an order confirmation or form acknowledgement to you.</li>
              </ul>
              <p>
                We do not sell data, build advertising profiles, or share form
                contents with third parties.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies & analytics",
          content: (
            <>
              <p>
                This storefront does not set advertising or analytics cookies. It
                does not load a third-party analytics script.
              </p>
              <p>
                Fonts are self-hosted through the framework&apos;s font pipeline.
                Product photography is served from Unsplash&apos;s image CDN, which
                will receive the image request as any image host would.
              </p>
            </>
          ),
        },
        {
          id: "retention",
          title: "Retention",
          content: (
            <>
              <p>
                Because this build does not write form submissions to a database,
                there is no server-side retention period for contact or newsletter
                messages.
              </p>
              <p>
                Device-local data remains until you clear it from your browser. The
                demo account page includes a sign-out control; clearing site data is
                the most complete reset.
              </p>
            </>
          ),
        },
        {
          id: "rights",
          title: "Your choices",
          content: (
            <>
              <p>
                You can clear all device-local data at any time through your
                browser settings. You can also remove individual items from the cart
                and wishlist, or clear the demo account from the account page.
              </p>
              <p>
                If you have a question about privacy, write to{" "}
                <a href={`mailto:${brand.email}`}>{brand.email}</a>. If this
                storefront is later connected to a live commerce backend, this
                policy will be updated before any real order is accepted.
              </p>
            </>
          ),
        },
        {
          id: "children",
          title: "Children",
          content: (
            <>
              <p>
                This storefront is not directed at children under 13, and we do not
                knowingly collect their information.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          content: (
            <>
              <p>
                We may update this policy as the storefront evolves. The date at the
                top of the page reflects the most recent change. Material changes
                will be noted on this page.
              </p>
              <p>
                Questions? Read the <Link href="/terms">terms of service</Link> or{" "}
                <Link href="/contact">contact the studio</Link>.
              </p>
            </>
          ),
        },
      ]}
      footer={
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-muted">Questions?</p>
            <p className="mt-2 font-display text-2xl leading-snug">
              We are happy to explain.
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
