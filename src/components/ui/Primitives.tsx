import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./Icons";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow text-muted", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className="font-display text-[2rem] leading-[1.05] tracking-[-0.01em] sm:text-[2.75rem] lg:text-[3.25rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="link-underline inline-flex shrink-0 items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.16em] sm:self-auto"
        >
          {linkLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export function Price({
  price,
  compareAtPrice,
  className,
  size = "md",
}: {
  price: number;
  compareAtPrice?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
  const compare = compareAtPrice
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(compareAtPrice)
    : null;

  return (
    <p
      className={cn(
        "flex flex-wrap items-baseline gap-2 tabular-nums",
        size === "sm" && "text-[13px]",
        size === "md" && "text-sm",
        size === "lg" && "text-lg",
        className,
      )}
    >
      <span className={cn(compare && "text-clay")}>{formatted}</span>
      {compare && (
        <span className="text-xs text-muted-light line-through">{compare}</span>
      )}
    </p>
  );
}

export function Rating({
  rating,
  count,
  compact = false,
}: {
  rating: number;
  count?: number;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5 text-ink">
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <svg
            key={index}
            viewBox="0 0 20 20"
            className={cn(
              "h-3 w-3",
              index < Math.round(rating) ? "text-ink" : "text-line-strong",
            )}
            fill="currentColor"
          >
            <path d="M10 2.2l2.4 5.2 5.6.7-4.1 3.9 1.1 5.6L10 14.9l-5 2.7 1.1-5.6L2 8.1l5.6-.7L10 2.2z" />
          </svg>
        ))}
      </span>
      <span className="text-[11px] tabular-nums text-muted">
        {rating.toFixed(1)}
        {!compact && count !== undefined && ` (${count})`}
      </span>
    </div>
  );
}

export function EmptyState({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-line bg-paper px-6 py-16 text-center sm:py-24",
        className,
      )}
    >
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} aria-hidden="true" />;
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="aspect-[4/5] w-full" />
      <Skeleton className="h-3 w-2/3" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4"
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
