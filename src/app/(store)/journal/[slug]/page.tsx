import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Overlay";
import { SectionHeading } from "@/components/ui/Primitives";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { getBestsellers } from "@/lib/catalog";
import { brand } from "@/lib/brand";
import { getJournalEntry, journalEntries } from "@/lib/journal";
import { image } from "@/lib/images";
import { formatDate } from "@/lib/utils";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) return { title: "Journal entry not found" };

  const shareImage = image(entry.imageId, { width: 1200, height: 630 });

  return {
    title: entry.title,
    description: entry.excerpt,
    alternates: { canonical: `/journal/${entry.slug}` },
    openGraph: {
      type: "article",
      title: `${entry.title} — ${brand.name}`,
      description: entry.excerpt,
      url: `/journal/${entry.slug}`,
      publishedTime: entry.date,
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: entry.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} — ${brand.name}`,
      description: entry.excerpt,
      images: [shareImage],
    },
  };
}

export default async function JournalEntryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();

  const index = journalEntries.findIndex((item) => item.slug === entry.slug);
  const previous = index > 0 ? journalEntries[index - 1] : undefined;
  const next =
    index >= 0 && index < journalEntries.length - 1
      ? journalEntries[index + 1]
      : undefined;
  const shopPieces = getBestsellers(3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.title,
    description: entry.excerpt,
    image: [image(entry.imageId, { width: 1600, height: 900 })],
    datePublished: entry.date,
    dateModified: entry.date,
    author: { "@type": "Organization", name: `${brand.name} Studio` },
    publisher: {
      "@type": "Organization",
      name: brand.legalName,
      logo: { "@type": "ImageObject", url: `${brand.siteUrl}/icon.svg` },
    },
    mainEntityOfPage: `${brand.siteUrl}/journal/${entry.slug}`,
    articleSection: entry.category,
  };

  return (
    <div>
      <div className="shell pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/journal" className="transition-colors hover:text-ink">
            Journal
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink" aria-current="page">
            {entry.title}
          </span>
        </nav>
      </div>

      <header className="shell pb-8 pt-10 sm:pt-14">
        <div className="mx-auto max-w-4xl text-center">
          <p className="flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>{entry.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{entry.readTime}</span>
          </p>
          <h1 className="mt-5 font-display text-[2.7rem] leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4.2rem]">
            {entry.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-[1.85] text-muted sm:text-[15px]">
            {entry.excerpt}
          </p>
        </div>
      </header>

      <figure className="shell">
        <Reveal className="relative aspect-[4/3] overflow-hidden bg-shell sm:aspect-[16/9]">
          <Image
            src={image(entry.imageId, { width: 2000, height: 1125 })}
            alt={entry.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </Reveal>
        <figcaption className="mt-2.5 flex flex-col gap-1 text-[10px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{entry.imageAlt}</span>
          <span>Kairo studio journal</span>
        </figcaption>
      </figure>

      <article className="shell pb-16 pt-10 lg:pb-20">
        <div className="mx-auto max-w-2xl">
          <p className="border-l border-ink pl-5 font-display text-[1.45rem] leading-[1.4] tracking-[-0.005em] sm:text-[1.7rem]">
            {entry.intro}
          </p>

          <div className="mt-9 space-y-6 text-[15px] leading-[1.9] text-ink-soft">
            {entry.paragraphs.map((paragraph, paragraphIndex) => (
              <p
                key={paragraph.slice(0, 32)}
                className={
                  paragraphIndex === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[3.8rem] first-letter:leading-[0.78] first-letter:text-ink"
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <blockquote className="my-10 border-y border-line py-8 text-center">
            <p className="font-display text-[1.7rem] leading-[1.3] tracking-[-0.01em] sm:text-[2.1rem]">
              “{entry.pullQuote}”
            </p>
          </blockquote>

          {entry.credits && (
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
              {entry.credits}
            </p>
          )}
        </div>
      </article>

      <section className="border-y border-line bg-paper">
        <div className="shell py-14 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Shop the story"
              title="Pieces from the studio."
              href="/shop"
              linkLabel="Shop all"
            />
          </Reveal>
          <div className="mt-8">
            <ProductGrid products={shopPieces} />
          </div>
        </div>
      </section>

      <nav
        aria-label="Journal navigation"
        className="shell grid gap-px py-12 sm:grid-cols-2 lg:py-16"
      >
        {previous ? (
          <Link
            href={`/journal/${previous.slug}`}
            className="group flex flex-col justify-between gap-6 border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8"
          >
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              Previous
            </span>
            <span className="font-display text-2xl leading-tight sm:text-[1.9rem]">
              {previous.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/journal"
            className="group flex flex-col justify-between gap-6 border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8"
          >
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              Back
            </span>
            <span className="font-display text-2xl leading-tight sm:text-[1.9rem]">
              All journal entries
            </span>
          </Link>
        )}

        {next ? (
          <Link
            href={`/journal/${next.slug}`}
            className="group flex flex-col justify-between gap-6 border border-line bg-paper p-6 text-right transition-colors hover:border-ink sm:p-8"
          >
            <span className="flex items-center justify-end gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Next
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="font-display text-2xl leading-tight sm:text-[1.9rem]">
              {next.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/journal"
            className="group flex flex-col justify-between gap-6 border border-line bg-paper p-6 text-right transition-colors hover:border-ink sm:p-8"
          >
            <span className="flex items-center justify-end gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              More reading
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="font-display text-2xl leading-tight sm:text-[1.9rem]">
              Back to the journal
            </span>
          </Link>
        )}
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </div>
  );
}
