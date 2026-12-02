import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/lib/brand";
import { Lock } from "@/components/ui/Icons";

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-bone">
      <header className="border-b border-line bg-bone">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-baseline gap-2 leading-none"
            aria-label={`${brand.name} — home`}
          >
            <span className="text-[19px] font-bold tracking-[0.3em]">
              {brand.wordmark}
            </span>
            <span className="hidden text-[8px] uppercase tracking-[0.2em] text-muted sm:inline">
              Studio
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-muted sm:flex">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Secure checkout
            </span>
            <Link
              href="/shop"
              className="link-underline text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              Back to shop
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-4 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Link href="/returns" className="transition-colors hover:text-ink">
              Returns
            </Link>
            <span className="uppercase tracking-[0.12em]">Cash on delivery</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
