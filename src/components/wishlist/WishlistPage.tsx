"use client";

import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";
import { getBestsellers, getProductById } from "@/lib/catalog";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { EmptyState, SectionHeading } from "@/components/ui/Primitives";
import type { Product } from "@/lib/types";

export function WishlistPage() {
  const { wishlist, hydrated, wishlistCount } = useStore();

  const products = wishlist
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));

  if (!hydrated) {
    return (
      <div className="shell py-12">
        <div className="skeleton h-10 w-64" />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="space-y-3">
              <div className="skeleton aspect-[4/5] w-full" />
              <div className="skeleton h-3 w-2/3" />
              <div className="skeleton h-3 w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div>
        <header className="shell pb-8 pt-10 sm:pt-12">
          <p className="eyebrow text-muted">Saved pieces</p>
          <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
            Your wishlist.
          </h1>
        </header>
        <div className="shell pb-16 lg:pb-24">
          <EmptyState
            eyebrow="Nothing saved yet"
            title="Keep the good ones close."
            description="Tap the heart on any piece to save it here. Your wishlist lives on this device, so it will be waiting when you come back."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button href="/shop" arrow>
                  Explore the collection
                </Button>
                <Button href="/collections/new-arrivals" variant="secondary">
                  New arrivals
                </Button>
              </div>
            }
          />
          <div className="mt-14">
            <SectionHeading
              eyebrow="Most wanted"
              title="A good place to start."
              href="/shop?sort=best-selling"
              linkLabel="Shop bestsellers"
            />
            <div className="mt-8">
              <ProductGrid products={getBestsellers(4)} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="shell border-b border-line pb-8 pt-10 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow text-muted">Saved pieces</p>
            <h1 className="mt-3 font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
              Your wishlist.
            </h1>
            <p className="mt-3 text-sm text-muted">
              {products.length} {wishlistCount === 1 ? "piece" : "pieces"} saved on
              this device.
            </p>
          </div>
          <Link
            href="/shop"
            className="link-underline text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            Continue shopping
          </Link>
        </div>
      </header>

      <div className="shell py-8 lg:py-12">
        <ProductGrid products={products} priorityCount={4} />

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-muted">Made in small runs</p>
            <p className="mt-2 max-w-lg font-display text-2xl leading-snug sm:text-3xl">
              Saved pieces can sell out. If you love it, don&apos;t wait too long.
            </p>
          </div>
          <Button href="/shop" variant="secondary" arrow>
            Shop all pieces
          </Button>
        </div>
      </div>
    </div>
  );
}
