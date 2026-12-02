import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ShopBrowserFallback } from "@/components/shop/ShopBrowserFallback";
import { collections, getCollection, productsInCollection } from "@/lib/catalog";
import { pluralise } from "@/lib/utils";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      title: `${collection.name} — KAIRO`,
      description: collection.description,
      url: `/collections/${collection.slug}`,
      images: [{ url: collection.image, width: 1600, height: 1000, alt: collection.imageAlt }],
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const baseProducts = productsInCollection(collection.slug);

  return (
    <div>
      <div className="shell pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted"
        >
          <Link href="/" className="transition-colors hover:text-ink">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/collections" className="transition-colors hover:text-ink">
            Collections
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink" aria-current="page">{collection.name}</span>
        </nav>
      </div>

      <header className="shell py-6">
        <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden bg-ink p-6 text-paper sm:min-h-[420px] sm:p-10">
          <Image
            src={collection.image}
            alt={collection.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10" />
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow text-paper/60">{collection.tagline}</p>
            <h1 className="mt-3 font-display text-[2.8rem] leading-[0.92] tracking-[-0.02em] sm:text-6xl">
              {collection.name}
            </h1>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-paper/70">
              {collection.description}
            </p>
            <p className="mt-5 text-[9px] uppercase tracking-[0.2em] text-paper/50">
              {baseProducts.length} {pluralise(baseProducts.length, "piece")} — small-run production
            </p>
          </div>
        </div>
      </header>

      <Suspense
        fallback={
          <ShopBrowserFallback products={baseProducts} lockedCollection />
        }
      >
        <ShopBrowser
          key={collection.slug}
          baseProducts={baseProducts}
          lockedCollection={collection.slug}
        />
      </Suspense>

      <div className="shell pb-16">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[11px] text-muted">
            Looking for something else? Browse the full studio.
          </p>
          <Link
            href="/shop"
            className="link-underline text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            Shop all pieces
          </Link>
        </div>
      </div>
    </div>
  );
}
