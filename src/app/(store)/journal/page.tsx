import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Reveal } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { journalEntries } from "@/lib/journal";
import { image } from "@/lib/images";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes from the Kairo studio — on fabric, makers, style and the slow work of building a wardrobe that lasts.",
  alternates: { canonical: "/journal" },
  openGraph: {
    title: "Journal — KAIRO",
    description:
      "Notes from the Kairo studio — on fabric, makers, style and the slow work of building a wardrobe that lasts.",
    url: "/journal",
    images: [
      {
        url: image("1521572163474-6864f9cf17ab", { width: 1200, height: 630 }),
        width: 1200,
        height: 630,
        alt: "Close detail of a heavyweight cotton tee",
      },
    ],
  },
};

export default function JournalPage() {
  const [lead, ...rest] = journalEntries;

  return (
    <div>
      <PageIntro
        eyebrow="The journal"
        title={
          <>
            Notes from
            <br />
            <em className="italic">the studio.</em>
          </>
        }
        description="On fabric, the people who make it, and the quiet decisions behind a wardrobe that lasts longer than a season."
      />

      <section className="shell pb-16 lg:pb-24">
        {lead && (
          <Reveal>
            <Link
              href={`/journal/${lead.slug}`}
              className="group grid border border-line bg-paper lg:grid-cols-2"
            >
              <div className="relative min-h-[300px] overflow-hidden bg-shell sm:min-h-[380px] lg:min-h-[520px]">
                <Image
                  src={image(lead.imageId, { width: 1400, height: 1600 })}
                  alt={lead.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.03]"
                />
                <span className="absolute left-5 top-5 border border-paper/50 bg-ink/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
                  {lead.category}
                </span>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-11">
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted">
                    <span>{formatDate(lead.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.readTime}</span>
                  </p>
                  <h2 className="mt-4 font-display text-[2.3rem] leading-[1.02] tracking-[-0.01em] sm:text-[3rem]">
                    {lead.title}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-[1.85] text-muted">
                    {lead.excerpt}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                    Read the story
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center border border-line-strong transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {rest.map((entry, index) => (
            <Reveal
              key={entry.slug}
              delay={(Math.min(index, 3) + 1) as 1 | 2 | 3}
            >
              <Link
                href={`/journal/${entry.slug}`}
                className="group flex h-full flex-col border border-line bg-paper"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-shell">
                  <Image
                    src={image(entry.imageId, { width: 1200, height: 760 })}
                    alt={entry.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 border border-paper/50 bg-ink/45 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
                    {entry.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted">
                    <span>{formatDate(entry.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.readTime}</span>
                  </p>
                  <h2 className="mt-3 font-display text-2xl leading-tight sm:text-[1.9rem]">
                    {entry.title}
                  </h2>
                  <p className="mt-2.5 text-[12px] leading-[1.8] text-muted">
                    {entry.excerpt}
                  </p>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell grid gap-8 py-14 sm:grid-cols-2 sm:items-center lg:py-20">
          <div>
            <p className="eyebrow text-muted">A note, occasionally</p>
            <h2 className="mt-3 max-w-md font-display text-[2.2rem] leading-[1.05] sm:text-[2.8rem]">
              Studio letters, first access, no noise.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              New drops, restocks and the occasional story from the workroom.
              One email a month, at most.
            </p>
          </div>
          <div className="sm:justify-self-end sm:w-full sm:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>

      <section className="shell py-14 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-muted">Prefer to browse?</p>
            <p className="mt-2 max-w-md font-display text-2xl leading-snug sm:text-3xl">
              The collection is a story you can wear.
            </p>
          </div>
          <Button href="/shop" variant="secondary" arrow>
            Shop all pieces
          </Button>
        </div>
      </section>
    </div>
  );
}
