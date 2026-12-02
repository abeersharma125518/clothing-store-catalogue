import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/product/ProductGrid";

/**
 * Static, no-JavaScript version of the shop grid. Used as the Suspense
 * fallback so the exported GitHub Pages HTML still contains real products
 * before the interactive browser boots.
 */
export function ShopBrowserFallback({
  products,
  lockedCollection,
}: {
  products: Product[];
  lockedCollection?: boolean;
}) {
  return (
    <div>
      <div className="border-y border-line bg-bone/95">
        <div className="shell flex h-14 items-center justify-between gap-3">
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
            Featured
          </p>
        </div>
      </div>

      <div className="shell py-8 lg:py-10">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <aside className="hidden lg:block">
            <p className="eyebrow text-muted">Filter</p>
            <p className="mt-3 max-w-[180px] text-[11px] leading-relaxed text-muted">
              Filters, sorting and category links activate as soon as the page
              finishes loading.
            </p>
          </aside>

          <div>
            <ProductGrid
              products={products}
              columns={3}
              className="xl:grid-cols-4"
              priorityCount={4}
            />
          </div>
        </div>
      </div>

      {lockedCollection && (
        <span className="sr-only">
          Showing a curated collection. Filters are available once the page
          loads.
        </span>
      )}
    </div>
  );
}
