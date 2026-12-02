import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  description,
  meta,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  meta?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("shell pb-8 pt-10 sm:pt-12", className)}>
      <div className="flex flex-col gap-5 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-muted">{eyebrow}</p>
          <h1 className="mt-3 max-w-2xl font-display text-[2.8rem] leading-[0.95] tracking-[-0.02em] sm:text-6xl">
            {title}
          </h1>
          {meta && (
            <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-muted">
              {meta}
            </p>
          )}
        </div>
        {description && (
          <p className="max-w-sm pb-1 text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
