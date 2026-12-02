"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { useUI } from "@/components/providers/UIProvider";
import { useBodyLock, useFocusTrap } from "@/components/ui/Overlay";
import { productMainImage, searchProducts } from "@/lib/catalog";
import { trendingSearches } from "@/lib/navigation";
import { formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { ArrowRight, Close, Search } from "@/components/ui/Icons";

const RECENT_KEY = "kairo:recent-searches:v1";

function readRecent(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((entry): entry is string => typeof entry === "string").slice(0, 5)
      : [];
  } catch {
    return [];
  }
}

export function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const deferred = useDeferredValue(query);

  useBodyLock(searchOpen);
  useFocusTrap(panelRef, searchOpen, closeSearch);

  useEffect(() => {
    if (searchOpen) {
      setRecent(readRecent());
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
    setQuery("");
  }, [searchOpen]);

  const trimmed = deferred.trim();
  const results = trimmed ? searchProducts(trimmed).slice(0, 5) : [];
  const total = trimmed ? searchProducts(trimmed).length : 0;

  const commitRecent = (value: string) => {
    const term = value.trim();
    if (!term) return;
    const next = [term, ...recent.filter((entry) => entry.toLowerCase() !== term.toLowerCase())].slice(0, 5);
    setRecent(next);
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Non-critical.
    }
  };

  const submit = (event?: React.FormEvent) => {
    event?.preventDefault();
    const term = query.trim();
    if (!term) return;
    commitRecent(term);
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  const chooseTerm = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[105]",
        searchOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!searchOpen}
      inert={!searchOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-300",
          searchOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={closeSearch}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        tabIndex={-1}
        className={cn(
          "absolute inset-x-0 top-0 max-h-[92svh] overflow-y-auto overscroll-contain border-b border-line bg-bone shadow-2xl transition-all duration-400 [transition-timing-function:var(--ease-out-soft)]",
          searchOpen ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0",
        )}
      >
        <div className="shell">
          <div className="flex items-center justify-between border-b border-line py-4">
            <p className="eyebrow text-muted">Search Kairo</p>
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="-mr-2 flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-60"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={submit} role="search" className="py-6 sm:py-8">
            <label htmlFor="site-search" className="sr-only">
              Search for products
            </label>
            <div className="flex items-center gap-3 border-b border-ink pb-3">
              <Search className="h-5 w-5 shrink-0 text-muted" />
              <input
                ref={inputRef}
                id="site-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for a piece, fabric or colour"
                autoComplete="off"
                className="hide-spin w-full bg-transparent font-display text-2xl leading-tight text-ink outline-none placeholder:text-muted/60 sm:text-4xl"
              />
              <button
                type="submit"
                className="flex h-11 shrink-0 items-center gap-2 bg-ink px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink-soft"
              >
                Search
                <ArrowRight className="hidden h-3.5 w-3.5 sm:block" />
              </button>
            </div>
          </form>

          <div className="pb-8">
            {trimmed ? (
              results.length > 0 ? (
                <div>
                  <div className="mb-3 flex items-baseline justify-between">
                    <p className="eyebrow text-muted">
                      {total} {total === 1 ? "result" : "results"}
                    </p>
                  </div>
                  <ul className="divide-y divide-line border-y border-line">
                    {results.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => {
                            commitRecent(trimmed);
                            closeSearch();
                          }}
                          className="group flex items-center gap-4 py-3.5"
                        >
                          <div className="relative h-[70px] w-[56px] shrink-0 overflow-hidden bg-shell">
                            <Image
                              src={productMainImage(product)}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{product.name}</p>
                            <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">
                              {product.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 text-[13px] tabular-nums">
                            {formatPrice(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/search?q=${encodeURIComponent(trimmed)}`}
                    onClick={() => {
                      commitRecent(trimmed);
                      closeSearch();
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] underline-offset-4 hover:underline"
                  >
                    View all results <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="py-8">
                  <p className="font-display text-3xl">No matches for “{trimmed}”.</p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    Try a different piece, or browse one of our collections. Our
                    studio team can also help at studio@kairo.in.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Tees", "Shirts", "Knitwear", "Denim"].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => chooseTerm(term)}
                        className="border border-line-strong px-3 py-2 text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow mb-3 text-muted">Trending</p>
                  <div className="flex flex-wrap gap-2">
                    {trendingSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => chooseTerm(term)}
                        className="border border-line-strong px-3 py-2 text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-3 flex items-baseline justify-between">
                    <p className="eyebrow text-muted">Recent</p>
                    {recent.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setRecent([]);
                          try {
                            window.localStorage.removeItem(RECENT_KEY);
                          } catch {
                            // Non-critical.
                          }
                        }}
                        className="text-[10px] uppercase tracking-[0.12em] text-muted hover:text-ink"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  {recent.length > 0 ? (
                    <ul className="space-y-2">
                      {recent.map((term) => (
                        <li key={term}>
                          <button
                            type="button"
                            onClick={() => chooseTerm(term)}
                            className="text-left text-sm text-muted transition-colors hover:text-ink"
                          >
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted">
                      Your recent searches will appear here.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-line py-3 text-[10px] uppercase tracking-[0.14em] text-muted">
            <span>Press Esc to close</span>
            <span className="hidden sm:block">Kairo Studio — Mumbai</span>
          </div>
        </div>
      </div>
    </div>
  );
}
