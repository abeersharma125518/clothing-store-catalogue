"use client";

import type { ColorOption } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ColorSelector({
  colors,
  value,
  onChange,
  compact = false,
  showLabel = false,
  unavailableColors = [],
}: {
  colors: ColorOption[];
  value: string;
  onChange: (color: string) => void;
  compact?: boolean;
  showLabel?: boolean;
  unavailableColors?: string[];
}) {
  const active = colors.find((color) => color.name === value);

  return (
    <div>
      {showLabel && (
        <div className="mb-2.5 flex items-baseline justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em]">
            Colour
          </p>
          <p className="text-[11px] text-muted" aria-live="polite">
            {value}
          </p>
        </div>
      )}
      <div
        role="radiogroup"
        aria-label="Choose a colour"
        className={cn("flex flex-wrap items-center", compact ? "gap-1.5" : "gap-2.5")}
      >
        {colors.map((color) => {
          const selected = color.name === value;
          const unavailable =
            color.soldOut || unavailableColors.includes(color.name);
          return (
            <button
              key={color.name}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${color.name}${unavailable ? " — sold out" : ""}`}
              title={color.name}
              onClick={() => onChange(color.name)}
              className={cn(
                "relative flex items-center justify-center rounded-full border transition-all duration-200",
                selected
                  ? "border-ink"
                  : "border-transparent hover:border-line-strong",
                "h-8 w-8",
                unavailable && "opacity-40",
              )}
            >
              <span
                className={cn(
                  "block rounded-full",
                  compact ? "h-3 w-3" : "h-[22px] w-[22px]",
                  color.hex.toLowerCase() === "#f5f2ec" && "border border-line-strong",
                )}
                style={{ backgroundColor: color.hex }}
                aria-hidden="true"
              />
              {unavailable && (
                <span
                  aria-hidden="true"
                  className="absolute h-px w-[130%] rotate-45 bg-ink/70"
                />
              )}
            </button>
          );
        })}
      </div>
      {showLabel && active && (
        <p className="mt-2 text-[11px] text-muted">
          {active.soldOut ? "This colour is sold out." : `Colour: ${active.name}`}
        </p>
      )}
    </div>
  );
}
