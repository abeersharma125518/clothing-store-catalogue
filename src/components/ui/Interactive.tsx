"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "./Icons";

/* -------------------------------------------------------------------------- */
/*  Accordion                                                                 */
/* -------------------------------------------------------------------------- */

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

export function Accordion({
  items,
  defaultOpen = -1,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number>(defaultOpen);
  const groupId = useId();

  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${groupId}-button-${index}`;
        const panelId = `${groupId}-panel-${index}`;
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-muted"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                  {item.title}
                </span>
                <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span
                    className={cn(
                      "absolute h-3.5 w-px bg-current transition-transform duration-300",
                      open && "rotate-90 opacity-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-all duration-400 [transition-timing-function:var(--ease-out-soft)]",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pr-8 text-sm leading-[1.8] text-muted">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Quantity stepper                                                          */
/* -------------------------------------------------------------------------- */

export function QuantityStepper({
  value,
  onChange,
  max = 10,
  min = 1,
  label = "Quantity",
  compact = false,
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  min?: number;
  label?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center border border-line-strong",
        compact ? "h-9" : "h-12",
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className={cn(
          "flex items-center justify-center text-ink transition-colors hover:bg-ink/5 disabled:opacity-30",
          compact ? "h-8 w-8" : "h-11 w-11",
        )}
      >
        <Minus className="h-3 w-3" />
      </button>
      <span
        className={cn(
          "flex items-center justify-center border-x border-line-strong text-xs tabular-nums",
          compact ? "h-8 w-8" : "h-11 w-10",
        )}
        aria-live="polite"
        aria-label={`${label}: ${value}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
        className={cn(
          "flex items-center justify-center text-ink transition-colors hover:bg-ink/5 disabled:opacity-30",
          compact ? "h-8 w-8" : "h-11 w-11",
        )}
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Form field                                                                */
/* -------------------------------------------------------------------------- */

export function Field({
  label,
  htmlFor,
  error,
  hint,
  optional,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink"
        >
          {label}
          {optional && <span className="ml-1 normal-case tracking-normal text-muted">(optional)</span>}
        </label>
        {hint && <span className="text-[10px] text-muted">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-[11px] leading-snug text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Segmented control                                                         */
/* -------------------------------------------------------------------------- */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="grid gap-px border border-line bg-line"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "min-h-11 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
              selected ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-bone",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
