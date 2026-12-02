import type { ProductFilters } from "./catalog";
import type { SortKey } from "./types";

export const PRICE_RANGES = [
  { value: "all", label: "All prices", min: undefined, max: undefined },
  { value: "under-1500", label: "Under ₹1,500", min: undefined, max: 1500 },
  { value: "1500-3000", label: "₹1,500 – ₹3,000", min: 1500, max: 3000 },
  { value: "3000-5000", label: "₹3,000 – ₹5,000", min: 3000, max: 5000 },
  { value: "over-5000", label: "₹5,000 and above", min: 5000, max: undefined },
] as const;

export const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "best-selling", label: "Best selling" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const SORT_KEYS = SORT_OPTIONS.map((option) => option.value);

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  collections: string[];
  price: string;
  inStockOnly: boolean;
}

export const EMPTY_FILTERS: FilterState = {
  categories: [],
  sizes: [],
  colors: [],
  collections: [],
  price: "all",
  inStockOnly: false,
};

export function splitParam(value: string | string[] | undefined): string[] {
  if (!value) return [];
  const raw = Array.isArray(value) ? value.join(",") : value;
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function parseShopQuery(params: {
  category?: string | string[];
  size?: string | string[];
  color?: string | string[];
  collection?: string | string[];
  price?: string | string[];
  stock?: string | string[];
  sort?: string | string[];
}): { filters: FilterState; sort: SortKey } {
  const price = Array.isArray(params.price) ? params.price[0] : params.price;
  const stock = Array.isArray(params.stock) ? params.stock[0] : params.stock;
  const sort = Array.isArray(params.sort) ? params.sort[0] : params.sort;
  return {
    filters: {
      categories: splitParam(params.category),
      sizes: splitParam(params.size),
      colors: splitParam(params.color),
      collections: splitParam(params.collection),
      price: PRICE_RANGES.some((range) => range.value === price)
        ? (price as string)
        : "all",
      inStockOnly: stock === "1",
    },
    sort: SORT_KEYS.includes(sort as SortKey)
      ? (sort as SortKey)
      : "featured",
  };
}

export function priceRangeOf(value: string) {
  const range = PRICE_RANGES.find((entry) => entry.value === value);
  return { min: range?.min, max: range?.max };
}

export function toCatalogFilters(filters: FilterState): ProductFilters {
  const range = priceRangeOf(filters.price);
  return {
    categories: filters.categories,
    sizes: filters.sizes,
    colors: filters.colors,
    collections: filters.collections,
    minPrice: range.min,
    maxPrice: range.max,
    inStockOnly: filters.inStockOnly,
  };
}

export function activeFilterCount(filters: FilterState): number {
  return (
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    filters.collections.length +
    (filters.price !== "all" ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0)
  );
}

export function applyFiltersToParams(
  filters: FilterState,
  sort: SortKey,
): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.categories.length) params.set("category", filters.categories.join(","));
  if (filters.sizes.length) params.set("size", filters.sizes.join(","));
  if (filters.colors.length) params.set("color", filters.colors.join(","));
  if (filters.collections.length) params.set("collection", filters.collections.join(","));
  if (filters.price !== "all") params.set("price", filters.price);
  if (filters.inStockOnly) params.set("stock", "1");
  if (sort !== "featured") params.set("sort", sort);
  return params;
}
