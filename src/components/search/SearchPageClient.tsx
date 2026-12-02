"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { categories, collections, searchProducts } from "@/lib/catalog";
import { trendingSearches } from "@/lib/navigation";
import { withBasePath } from "@/lib/paths";
import { ProductGrid } from "@/components/product/ProductGrid";
import { EmptyState } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Close, Search } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

function normalize(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const urlQuery = (searchParams.get("q") ?? "").trim().slice(0, 80);
  const [query, setQuery] = useState(urlQuery);
  const deferred = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastWritten = useRef<string | null>(null);
  const trimmed = normalize(deferred);

  const results = useMemo(() => {
    return trimmed ? searchProducts(trimmed) : [];
  }, [trimmed]);

  // Pick up queries that arrive from elsewhere (header search, shared links)
  // without fighting the user while they type.
  useEffect(() => {
    if (typeof document !== "undefined" && document.activeElement === inputRef.current) {
      return;
    }
    if (lastWritten.current === urlQuery) return;
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    const term = normalize(query);
    lastWritten.current = term;
    const next = withBasePath(
      term ? `/search?q=${encodeURIComponent(term)}` : "/search",
    );
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, "", next);
    }
  }, [query]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = normalize(query);
    if (!term) {
      inputRef.current?.focus();
      return;
    }
    window.history.replaceState(
      null,
      "",
      withBasePath(`/search?q=${encodeURIComponent(term)}`),
    );
  };

  const choose = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <div>
      <header className="shell border-b border-line pb-8 pt-10 sm:pt-12">
        <p className="eyebrow text-muted">Search the studio</p>
        <h1 className="mt-3 max-w-3xl font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
          Find your next piece.
        </h1>

        <form onSubmit={submit} role="search" className="mt-8 max-w-3xl">
          <label htmlFor="search-page-input" className="sr-only">
            Search products
          </label>
          <div className="flex items-center gap-3 border-b border-ink pb-3">
            <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              id="search-page-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “linen shirt”, “oversized” or “indigo”"
              autoComplete="off"
              autoFocus={!urlQuery}
              className="hide-spin w-full bg-transparent font-display text-2xl leading-tight text-ink outline-none placeholder:text-muted/60 sm:text-4xl"
            />
            {query && (
              <button
                type="button"
                onClick={clear}
                aria-label="Clear search"
                className="flex h-9 w-9 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
              >
                <Close className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              className="flex h-11 shrink-0 items-center gap-2 bg-ink px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink-soft sm:px-5"
            >
              Search
            </button>
          </div>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
            Trending
          </span>
          {trendingSearches.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => choose(term)}
              className="border border-line-strong px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              {term}
            </button>
          ))}
        </div>
      </header>

      <div className="shell py-8 lg:py-10">
        {!trimmed ? (
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-2xl sm:text-3xl">
                  Browse by category.
                </h2>
                <Link
                  href="/shop"
                  className="link-underline text-[10px] font-semibold uppercase tracking-[0.14em]"
                >
                  Shop all pieces
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/shop?category=${category.slug}`}
                    className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink p-4 text-paper"
                  >
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 30vw, 45vw"
                      className="object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                    <div className="relative z-10">
                      <p className="font-display text-2xl leading-none">{category.name}</p>
                      <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-paper/65">
                        {category.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <aside>
              <h2 className="eyebrow text-muted">The edits</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {collections.map((collection) => (
                  <li key={collection.slug}>
                    <Link
                      href={`/collections/${collection.slug}`}
                      className="flex items-baseline justify-between gap-3 py-3.5 text-sm transition-colors hover:text-muted"
                    >
                      <span>{collection.name}</span>
                      <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                        {collection.shortName}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[11px] leading-relaxed text-muted">
                Looking for something specific? Ask the studio at{" "}
                <a
                  href="mailto:studio@kairo.in"
                  className="underline underline-offset-2 hover:text-ink"
                >
                  studio@kairo.in
                </a>
                .
              </p>
            </aside>
          </div>
        ) : results.length > 0 ? (
          <div>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                {results.length} {results.length === 1 ? "result" : "results"} for{" "}
                <span className="normal-case tracking-normal text-ink">“{trimmed}”</span>
              </p>
              <Link
                href="/shop"
                className="link-underline text-[10px] font-semibold uppercase tracking-[0.14em]"
              >
                Browse everything
              </Link>
            </div>
            <ProductGrid products={results} priorityCount={4} />
          </div>
        ) : (
          <div className="space-y-10">
            <EmptyState
              eyebrow="No matches"
              title={`Nothing matches “${trimmed}”.`}
              description="Try a different word, a fabric or a colour. Or start from one of our edits — the right piece is in here somewhere."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Button href="/shop" variant="secondary">
                    Shop all pieces
                  </Button>
                  <Button href="/collections/new-arrivals" variant="ghost" arrow>
                    New arrivals
                  </Button>
                </div>
              }
            />
            <div>
              <h2 className="eyebrow mb-4 text-muted">Try one of these</h2>
              <div className="flex flex-wrap gap-2">
                {["Tees", "Linen", "Knitwear", "Denim", "Black", "Oversized"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => choose(term)}
                      className="border border-line-strong px-3 py-2 text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {term}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={cn("shell pb-16", !trimmed && "lg:pb-24")}>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[11px] text-muted">
            Every piece is made in a small run. No restocks once sold out.
          </p>
          <Link
            href="/about"
            className="link-underline text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            Inside the studio
          </Link>
        </div>
      </div>
    </div>
  );
}
