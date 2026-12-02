"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error);
    }
  }, [error]);

  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-muted">A loose thread</p>
      <h1 className="mt-4 max-w-xl font-display text-[2.4rem] leading-[1.02] sm:text-5xl">
        Something came apart.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page could not load just now. Try again, or head back to the shop.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center justify-center border border-ink bg-ink px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center border border-ink px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
