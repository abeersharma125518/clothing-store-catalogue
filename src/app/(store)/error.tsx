"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function StoreError({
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
    <section className="shell flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-muted">A loose thread</p>
      <h1 className="mt-4 max-w-xl font-display text-[2.4rem] leading-[1.02] sm:text-5xl">
        Something came apart.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page could not load just now. Try again, or head back to the studio
        while we re-thread things.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="secondary">
          Back to home
        </Button>
      </div>
      {error.digest && (
        <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-muted-light">
          Reference {error.digest}
        </p>
      )}
    </section>
  );
}
