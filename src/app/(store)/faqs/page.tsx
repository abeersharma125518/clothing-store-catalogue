import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { Accordion } from "@/components/ui/Interactive";
import { Reveal } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { faqs } from "@/lib/navigation";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to the questions we hear most: sizing, delivery, returns, care, materials and international shipping.",
  alternates: { canonical: "/faqs" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function FaqsPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Help"
        title={
          <>
            Questions,
            <br />
            <em className="italic">answered.</em>
          </>
        }
        description="Sizing, delivery, returns and care — the things we are asked most. If your question is not here, the studio is one message away."
      />

      <div className="shell grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-24">
        <div className="lg:col-span-8">
          <Reveal>
            <Accordion
              defaultOpen={0}
              items={faqs.map((faq) => ({
                title: faq.q,
                content: <p>{faq.a}</p>,
              }))}
            />
          </Reveal>
        </div>

        <aside className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <div className="border-t border-ink pt-5">
              <p className="eyebrow text-muted">Still stuck?</p>
              <p className="mt-3 font-display text-[1.9rem] leading-[1.15]">
                A real person will read your note.
              </p>
              <p className="mt-3 text-[12px] leading-[1.8] text-muted">
                We reply within one business day, Monday to Saturday, between 10:00
                and 18:00 IST.
              </p>
              <div className="mt-5 space-y-2 text-[12px]">
                <a
                  href={`mailto:${brand.email}`}
                  className="link-underline inline-block"
                >
                  {brand.email}
                </a>
                <br />
                <a
                  href={`tel:${brand.phone.replace(/\s/g, "")}`}
                  className="link-underline inline-block"
                >
                  {brand.phone}
                </a>
              </div>
              <Button href="/contact" variant="secondary" fullWidth arrow className="mt-6">
                Contact the studio
              </Button>
            </div>

            <div className="mt-8 border border-line bg-paper p-5">
              <p className="eyebrow text-muted">Useful pages</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {[
                  { label: "Size guide", href: "/size-guide" },
                  { label: "Shipping & delivery", href: "/shipping" },
                  { label: "Returns & exchanges", href: "/returns" },
                  { label: "Care & materials", href: "/about#story" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex items-center justify-between py-2.5 text-[12px] transition-colors hover:text-muted"
                    >
                      {link.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </div>
  );
}
