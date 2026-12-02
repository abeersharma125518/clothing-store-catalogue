import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Overlay";
import { SectionHeading } from "@/components/ui/Primitives";
import { ArrowUpRight } from "@/components/ui/Icons";
import { collections, productsInCollection } from "@/lib/catalog";
import type { Collection } from "@/lib/types";
import { cn } from "@/lib/utils";

function CollectionCard({
  collection,
  className,
  priority = false,
}: {
  collection: Collection;
  className?: string;
  priority?: boolean;
}) {
  const count = productsInCollection(collection.slug).length;
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className={cn(
        "group relative isolate flex min-h-[300px] overflow-hidden bg-shell text-paper",
        className,
      )}
    >
      <Image
        src={collection.image}
        alt={collection.imageAlt}
        fill
        priority={priority}
        sizes="(min-width: 768px) 58vw, 100vw"
        className="object-cover transition-transform duration-[1100ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
      <div className="relative z-10 mt-auto flex w-full items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-paper/65">
            {collection.tagline} · {count} pieces
          </p>
          <h3 className="mt-1.5 font-display text-[1.9rem] leading-none sm:text-[2.4rem]">
            {collection.name}
          </h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-paper/40 transition-all duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

export function CollectionShowcase() {
  const [newArrivals, essentials, oversized, statement] = collections;
  return (
    <section className="shell py-14 sm:py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="The collections"
          title="Find your everyday."
          description="Four distinct edits, one point of view. Start with the new drop, or go straight to the pieces that never leave rotation."
          href="/collections"
          linkLabel="All collections"
        />
      </Reveal>

      <div className="mt-8 grid gap-3 md:h-[600px] md:grid-cols-12 md:grid-rows-2 lg:h-[680px]">
        <Reveal className="md:col-span-7 md:row-span-2" delay={1}>
          <CollectionCard
            collection={newArrivals}
            className="h-full min-h-[380px]"
            priority
          />
        </Reveal>
        <Reveal className="md:col-span-5" delay={2}>
          <CollectionCard collection={essentials} className="h-full" />
        </Reveal>
        <Reveal className="md:col-span-5" delay={3}>
          <CollectionCard collection={oversized} className="h-full" />
        </Reveal>
      </div>

      <Reveal delay={2}>
        <Link
          href={`/collections/${statement.slug}`}
          className="group relative mt-3 flex min-h-[120px] items-center justify-between gap-6 overflow-hidden border border-line bg-paper px-5 py-6 sm:px-8"
        >
          <div className="relative z-10">
            <p className="eyebrow text-muted">Statement pieces</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl">
              For days that ask for a little more.
            </p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line-strong transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <Image
            src={statement.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_35%] opacity-15 transition-opacity duration-500 group-hover:opacity-25"
          />
        </Link>
      </Reveal>
    </section>
  );
}
