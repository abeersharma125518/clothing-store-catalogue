import type { ReactNode } from "react";
import { PageIntro } from "./PageIntro";

export interface PolicySection {
  id: string;
  title: string;
  content: ReactNode;
}

export function PolicyLayout({
  eyebrow,
  title,
  description,
  updated,
  sections,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated?: string;
  sections: PolicySection[];
  footer?: ReactNode;
}) {
  return (
    <div>
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
        meta={updated ? `Last updated ${updated}` : undefined}
      />

      <div className="shell grid gap-10 pb-20 pt-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="eyebrow text-muted">On this page</p>
            <ol className="mt-4 border-l border-line">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px flex items-baseline gap-2.5 border-l border-transparent py-2 pl-4 text-[11px] leading-snug text-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    <span className="text-[9px] tabular-nums text-muted-light">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-1"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg leading-none text-muted-light tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-2xl leading-tight sm:text-[1.9rem]">
                  {section.title}
                </h2>
              </div>
              <div className="mt-4 space-y-4 pl-0 text-sm leading-[1.85] text-muted sm:pl-9 [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {section.content}
              </div>
            </section>
          ))}

          {footer && (
            <div className="mt-2 border-t border-line pt-8">{footer}</div>
          )}
        </div>
      </div>
    </div>
  );
}
