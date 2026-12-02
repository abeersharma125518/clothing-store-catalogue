"use client";

import type { Size } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SizeSelector({
  sizes,
  stockBySize,
  value,
  onChange,
  onOpenGuide,
  error,
}: {
  sizes: Size[];
  stockBySize: Partial<Record<Size, number>>;
  value: Size | null;
  onChange: (size: Size) => void;
  onOpenGuide?: () => void;
  error?: string;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em]">
          Size
        </p>
        {onOpenGuide && (
          <button
            type="button"
            onClick={onOpenGuide}
            className="link-underline text-[11px] text-muted transition-colors hover:text-ink"
          >
            Size guide
          </button>
        )}
      </div>
      <div
        role="radiogroup"
        aria-label="Choose a size"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "size-error" : undefined}
        className="flex flex-wrap gap-2"
      >
        {sizes.map((size) => {
          const stock = stockBySize[size] ?? 0;
          const unavailable = stock <= 0;
          const selected = value === size;
          return (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={unavailable}
              title={unavailable ? `Size ${size} is sold out` : `Size ${size}`}
              onClick={() => onChange(size)}
              className={cn(
                "relative flex h-12 min-w-[3.25rem] items-center justify-center border px-3 text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-200",
                selected
                  ? "border-ink bg-ink text-paper"
                  : "border-line-strong bg-transparent text-ink hover:border-ink",
                unavailable &&
                  "cursor-not-allowed border-line/70 text-muted-light hover:border-line/70",
              )}
            >
              <span className={cn(unavailable && "line-through decoration-1")}>
                {size === "OS" ? "One Size" : size}
              </span>
              {unavailable && <span className="sr-only">— sold out</span>}
            </button>
          );
        })}
      </div>
      {error && (
        <p id="size-error" className="mt-2 text-[11px] text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
