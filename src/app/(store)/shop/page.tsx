import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ShopBrowserFallback } from "@/components/shop/ShopBrowserFallback";
import { categories, products } from "@/lib/catalog";
import { pluralise } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop all pieces",
  description:
    "Browse the full Kairo collection — heavyweight tees, linen shirts, knitwear, relaxed trousers and outerwear. Filter by size, colour and price.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div>
      <header className="shell border-b border-line pb-8 pt-10 sm:pt-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-muted">The collection</p>
            <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
              All pieces.
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {products.length} {pluralise(products.length, "piece")} designed to
              live together. Cut in small runs, made to be worn often.
            </p>
          </div>
          <nav aria-label="Browse by category" className="flex flex-wrap gap-x-4 gap-y-2">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/shop?category=${category.slug}`}
                className="link-underline text-[10px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <Suspense fallback={<ShopBrowserFallback products={products} />}>
        <ShopBrowser baseProducts={products} />
      </Suspense>
    </div>
  );
}
