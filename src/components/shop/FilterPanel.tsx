"use client";

import { useState } from "react";
import { allColors, allSizes, categories, collections, products } from "@/lib/catalog";
import { PRICE_RANGES, type FilterState } from "@/lib/shop";
import { cn } from "@/lib/utils";

function Group({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line py-5">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
          {title}
        </span>
        <span className="relative flex h-3.5 w-3.5 items-center justify-center">
          <span className="absolute h-px w-3 bg-current" />
          <span
            className={cn(
              "absolute h-3 w-px bg-current transition-transform duration-300",
              open && "rotate-90 opacity-0",
            )}
          />
        </span>
      </button>
      <div
        className={cn(
          "grid transition-all duration-300",
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

function CheckRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="group flex cursor-pointer items-center justify-between gap-3 py-[7px] text-[12px]">
      <span className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={cn(
            "flex h-4 w-4 shrink-0 items-center justify-center border transition-colors",
            checked
              ? "border-ink bg-ink text-paper"
              : "border-line-strong bg-transparent group-hover:border-ink",
          )}
        >
          {checked && (
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
              <path d="M2 6.2l2.6 2.6L10 3.2" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          )}
        </span>
        <span className={cn("transition-colors", checked ? "text-ink" : "text-muted group-hover:text-ink")}>
          {label}
        </span>
      </span>
      {count !== undefined && (
        <span className="text-[10px] tabular-nums text-muted-light">{count}</span>
      )}
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
    </label>
  );
}

export function FilterPanel({
  filters,
  onChange,
  lockedCollection,
  hideCollections = false,
}: {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  lockedCollection?: string;
  hideCollections?: boolean;
}) {
  const [showAllColors, setShowAllColors] = useState(false);

  const toggle = (key: "categories" | "sizes" | "colors" | "collections", value: string) => {
    const current = filters[key];
    onChange({
      ...filters,
      [key]: current.includes(value)
        ? current.filter((entry) => entry !== value)
        : [...current, value],
    });
  };

  const categoryCount = (slug: string) =>
    products.filter((product) => product.category === slug).length;
  const collectionCount = (slug: string) =>
    products.filter((product) => product.collections.includes(slug)).length;
  const colorCount = (name: string) =>
    products.filter((product) => product.colors.some((color) => color.name === name))
      .length;

  const visibleColors = showAllColors ? allColors : allColors.slice(0, 12);

  return (
    <div>
      <div className="flex items-center justify-between border-b border-ink pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">
          Filter
        </p>
        <button
          type="button"
          onClick={() => onChange({ categories: [], sizes: [], colors: [], collections: [], price: "all", inStockOnly: false })}
          className="text-[10px] uppercase tracking-[0.12em] text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Clear all
        </button>
      </div>

      <Group title="Category">
        <div className="space-y-0.5">
          {categories.map((category) => (
            <CheckRow
              key={category.slug}
              label={category.name}
              count={categoryCount(category.slug)}
              checked={filters.categories.includes(category.slug)}
              onChange={() => toggle("categories", category.slug)}
            />
          ))}
        </div>
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggle("sizes", size)}
                aria-pressed={active}
                className={cn(
                  "flex h-9 min-w-10 items-center justify-center border px-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors",
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong text-ink hover:border-ink",
                )}
              >
                {size === "OS" ? "One size" : size}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Colour">
        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          {visibleColors.map((color) => {
            const active = filters.colors.includes(color.name);
            return (
              <label
                key={color.name}
                className="group flex cursor-pointer items-center gap-2 py-1.5 text-[11px]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-3.5 w-3.5 rounded-full border transition-all",
                    active ? "border-ink ring-1 ring-ink ring-offset-2 ring-offset-bone" : "border-line-strong",
                  )}
                  style={{ backgroundColor: color.hex }}
                />
                <span className={cn("truncate transition-colors", active ? "text-ink" : "text-muted group-hover:text-ink")}>
                  {color.name}
                </span>
                <span className="ml-auto text-[9px] text-muted-light">{colorCount(color.name)}</span>
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggle("colors", color.name)}
                  className="sr-only"
                />
              </label>
            );
          })}
        </div>
        {allColors.length > 12 && (
          <button
            type="button"
            onClick={() => setShowAllColors((value) => !value)}
            className="mt-3 text-[10px] uppercase tracking-[0.12em] text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            {showAllColors ? "Show fewer" : `Show all ${allColors.length} colours`}
          </button>
        )}
      </Group>

      <Group title="Price">
        <div className="space-y-0.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.value}
              className="group flex cursor-pointer items-center gap-2.5 py-[7px] text-[12px]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                  filters.price === range.value
                    ? "border-ink"
                    : "border-line-strong group-hover:border-ink",
                )}
              >
                {filters.price === range.value && (
                  <span className="h-2 w-2 rounded-full bg-ink" />
                )}
              </span>
              <span className={cn(filters.price === range.value ? "text-ink" : "text-muted group-hover:text-ink")}>
                {range.label}
              </span>
              <input
                type="radio"
                name="price"
                value={range.value}
                checked={filters.price === range.value}
                onChange={() => onChange({ ...filters, price: range.value })}
                className="sr-only"
              />
            </label>
          ))}
        </div>
      </Group>

      <Group title="Availability">
        <CheckRow
          label="In stock only"
          checked={filters.inStockOnly}
          onChange={() => onChange({ ...filters, inStockOnly: !filters.inStockOnly })}
        />
      </Group>

      {!hideCollections && !lockedCollection && (
        <Group title="Collection">
          {collections.map((collection) => (
            <CheckRow
              key={collection.slug}
              label={collection.name}
              count={collectionCount(collection.slug)}
              checked={filters.collections.includes(collection.slug)}
              onChange={() => toggle("collections", collection.slug)}
            />
          ))}
        </Group>
      )}
    </div>
  );
}
