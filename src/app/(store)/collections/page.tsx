import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { collections, products, productsInCollection } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Kairo's seasonal edits — New Arrivals, Everyday Essentials, Oversized, Statement Pieces and Winter 2026.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div>
      <header className="shell pb-8 pt-10 sm:pt-12">
        <div className="flex flex-col gap-5 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-muted">The edits</p>
            <h1 className="mt-3 max-w-xl font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
              Four ways to wear it.
            </h1>
          </div>
          <p className="max-w-sm pb-1 text-sm leading-relaxed text-muted">
            Each collection starts with a fabric and a feeling. Browse the edits,
            or look through everything in the studio.
          </p>
        </div>
      </header>

      <div className="shell pb-16 lg:pb-24">
        <div className="grid gap-3 md:grid-cols-2">
          {collections.map((collection, index) => {
            const count = productsInCollection(collection.slug).length;
            const isWide = index === 0;
            return (
              <Reveal
                key={collection.slug}
                delay={(Math.min(index, 3) + 1) as 1 | 2 | 3 | 4}
                className={cn(isWide && "md:col-span-2")}
              >
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden bg-ink p-5 text-paper sm:min-h-[380px] sm:p-7"
                >
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    sizes={isWide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    priority={index < 2}
                    className="object-cover transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="relative z-10 flex items-end justify-between gap-5">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-paper/65">
                        {collection.tagline} · {count} pieces
                      </p>
                      <h2 className="mt-2 font-display text-[2.3rem] leading-none sm:text-[3rem]">
                        {collection.name}
                      </h2>
                      <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-paper/65">
                        {collection.description}
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-paper/40 transition-all duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-muted">Still browsing?</p>
            <p className="mt-2 font-display text-2xl leading-snug sm:text-3xl">
              Everything lives in one place.
            </p>
          </div>
          <Button href="/shop" variant="secondary" arrow>
            Shop all {products.length} pieces
          </Button>
        </div>
      </div>
    </div>
  );
}
