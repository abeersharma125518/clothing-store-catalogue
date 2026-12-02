import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Overlay";
import { ArrowUpRight } from "@/components/ui/Icons";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about sizing, an order or a return? Talk to the Kairo studio in Mumbai. We reply within one business day, Monday to Saturday.",
  alternates: { canonical: "/contact" },
};

const quickLinks = [
  {
    label: "Shipping & delivery",
    href: "/shipping",
    body: "Dispatch times, rates and tracking.",
  },
  {
    label: "Returns & exchanges",
    href: "/returns",
    body: "Start a return within 14 days.",
  },
  {
    label: "Size guide",
    href: "/size-guide",
    body: "Measurements and fit notes.",
  },
  {
    label: "FAQs",
    href: "/faqs",
    body: "The questions we hear most.",
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Talk to
            <br />
            <em className="italic">the studio.</em>
          </>
        }
        description="Sizing advice, an order question, a return, or just a hello — a real person reads every note. We reply within one business day."
      />

      <div className="shell grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-24">
        <div className="lg:col-span-7 xl:col-span-8">
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>

        <aside className="lg:col-span-5 xl:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <div className="border-t border-ink pt-5">
              <p className="eyebrow text-muted">Direct lines</p>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${brand.email}`}
                    className="link-underline mt-1 inline-block text-sm"
                  >
                    {brand.email}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    Phone
                  </p>
                  <a
                    href={`tel:${brand.phone.replace(/\s/g, "")}`}
                    className="link-underline mt-1 inline-block text-sm"
                  >
                    {brand.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    Studio
                  </p>
                  <address className="mt-1 text-sm not-italic leading-[1.8] text-muted">
                    {brand.address.line1}
                    <br />
                    {brand.address.city}, {brand.address.state}{" "}
                    {brand.address.pincode}
                    <br />
                    {brand.address.country}
                  </address>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    Hours
                  </p>
                  <p className="mt-1 text-sm leading-[1.8] text-muted">
                    Monday to Saturday
                    <br />
                    10:00 – 18:00 IST
                  </p>
                </div>
              </div>

              <a
                href={brand.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                @kairo.studio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 border-t border-line pt-5">
              <p className="eyebrow mb-3 text-muted">Before you write</p>
              <ul className="divide-y divide-line border-y border-line">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-4 py-3"
                    >
                      <span>
                        <span className="block text-[12px] font-medium">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-muted">
                          {link.body}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-l border-line-strong pl-4 text-[10px] leading-[1.8] text-muted">
              Demo note: this storefront validates and acknowledges contact
              messages, but is not connected to a live support inbox yet. For
              urgent help, email{" "}
              <a href={`mailto:${brand.email}`} className="underline underline-offset-2">
                {brand.email}
              </a>{" "}
              directly.
            </p>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
