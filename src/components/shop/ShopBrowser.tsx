"use client";

import { useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  categories,
  collections,
  filterProducts,
  sortProducts,
} from "@/lib/catalog";
import {
  activeFilterCount,
  applyFiltersToParams,
  EMPTY_FILTERS,
  parseShopQuery,
  PRICE_RANGES,
  SORT_OPTIONS,
  toCatalogFilters,
  type FilterState,
} from "@/lib/shop";
import { withBasePath } from "@/lib/paths";
import type { Product, SortKey } from "@/lib/types";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Primitives";
import { Drawer } from "@/components/ui/Overlay";
import { ChevronDown, Close, Filter } from "@/components/ui/Icons";
import { FilterPanel } from "./FilterPanel";

export function ShopBrowser({
  baseProducts,
  lockedCollection,
}: {
  baseProducts: Product[];
  lockedCollection?: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryKey = searchParams.toString();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // The URL is the single source of truth so filters survive refreshes, work
  // on a static host, and can be shared as links.
  const parsed = useMemo(
    () => parseShopQuery(Object.fromEntries(new URLSearchParams(queryKey))),
    [queryKey],
  );

  const filters = parsed.filters;
  const sort: SortKey =
    parsed.sort === "featured" && lockedCollection === "new-arrivals"
      ? "newest"
      : parsed.sort;

  const apply = (nextFilters: FilterState, nextSort: SortKey = sort) => {
    const query = applyFiltersToParams(nextFilters, nextSort).toString();
    const next = `${withBasePath(pathname)}${query ? `?${query}` : ""}`;
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== next) {
      window.history.replaceState(null, "", next);
    }
  };

  const filtered = useMemo(() => {
    const list = filterProducts(baseProducts, toCatalogFilters(filters));
    return sortProducts(list, sort);
  }, [baseProducts, filters, sort]);

  const filterCount = activeFilterCount(filters);

  const chips: Array<{ key: string; label: string; remove: () => void }> = [
    ...filters.categories.map((slug) => ({
      key: `cat-${slug}`,
      label: categories.find((entry) => entry.slug === slug)?.name ?? slug,
      remove: () =>
        apply({
          ...filters,
          categories: filters.categories.filter((entry) => entry !== slug),
        }),
    })),
    ...filters.collections.map((slug) => ({
      key: `col-${slug}`,
      label: collections.find((entry) => entry.slug === slug)?.shortName ?? slug,
      remove: () =>
        apply({
          ...filters,
          collections: filters.collections.filter((entry) => entry !== slug),
        }),
    })),
    ...filters.sizes.map((size) => ({
      key: `size-${size}`,
      label: `Size ${size === "OS" ? "One Size" : size}`,
      remove: () =>
        apply({
          ...filters,
          sizes: filters.sizes.filter((entry) => entry !== size),
        }),
    })),
    ...filters.colors.map((color) => ({
      key: `color-${color}`,
      label: color,
      remove: () =>
        apply({
          ...filters,
          colors: filters.colors.filter((entry) => entry !== color),
        }),
    })),
    ...(filters.price !== "all"
      ? [
          {
            key: "price",
            label: PRICE_RANGES.find((entry) => entry.value === filters.price)?.label ?? "",
            remove: () => apply({ ...filters, price: "all" }),
          },
        ]
      : []),
    ...(filters.inStockOnly
      ? [
          {
            key: "stock",
            label: "In stock",
            remove: () => apply({ ...filters, inStockOnly: false }),
          },
        ]
      : []),
  ];

  const clearAll = () => apply({ ...EMPTY_FILTERS });

  return (
    <div>
      <div className="sticky top-[60px] z-30 border-y border-line bg-bone/95 backdrop-blur-md md:top-[76px]">
        <div className="shell flex h-14 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-9 items-center gap-2 border border-line-strong px-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-ink lg:hidden"
            >
              <Filter className="h-3.5 w-3.5" />
              Filter
              {filterCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[8px] text-paper">
                  {filterCount}
                </span>
              )}
            </button>
            <p className="hidden text-[10px] uppercase tracking-[0.16em] text-muted lg:block" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted lg:hidden" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {chips.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="hidden text-[10px] uppercase tracking-[0.12em] text-muted underline-offset-4 hover:text-ink hover:underline sm:block"
              >
                Clear all
              </button>
            )}
            <div className="relative">
              <label htmlFor="sort" className="sr-only">
                Sort products
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => apply(filters, event.target.value as SortKey)}
                className="h-9 appearance-none border border-line-strong bg-transparent pl-3 pr-9 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink outline-none transition-colors hover:border-ink focus:border-ink"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </div>

      <div className="shell py-8 lg:py-10">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-[150px] max-h-[calc(100svh-170px)] overflow-y-auto pr-3 no-scrollbar">
              <FilterPanel
                filters={filters}
                onChange={(next) => apply(next)}
                lockedCollection={lockedCollection}
              />
            </div>
          </aside>

          <div>
            {chips.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.remove}
                    className="group flex items-center gap-2 border border-line-strong bg-paper px-2.5 py-1.5 text-[10px] uppercase tracking-[0.08em] transition-colors hover:border-ink"
                  >
                    {chip.label}
                    <Close className="h-2.5 w-2.5 text-muted group-hover:text-ink" />
                    <span className="sr-only">Remove filter</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-1 text-[10px] uppercase tracking-[0.1em] text-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {filtered.length > 0 ? (
              <ProductGrid
                products={filtered}
                columns={3}
                className="xl:grid-cols-4"
                priorityCount={4}
              />
            ) : (
              <EmptyState
                eyebrow="No results"
                title="Nothing matches those filters."
                description="Try removing a filter or two, or clear everything and start again. The right piece is in here somewhere."
                action={
                  <Button onClick={clearAll} variant="secondary">
                    Clear all filters
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filter"
        description={`${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"}`}
        side="left"
        closeLabel="Close filters"
        footer={
          <div className="grid grid-cols-2 gap-2 p-4">
            <Button variant="secondary" onClick={clearAll} fullWidth>
              Clear all
            </Button>
            <Button onClick={() => setDrawerOpen(false)} fullWidth>
              Show {filtered.length}
            </Button>
          </div>
        }
      >
        <div className="px-5 pb-6">
          <FilterPanel
            filters={filters}
            onChange={(next) => apply(next)}
            lockedCollection={lockedCollection}
          />
        </div>
      </Drawer>
    </div>
  );
}
