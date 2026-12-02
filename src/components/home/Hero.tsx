import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { editorial } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0">
        <Image
          src={editorial("1469334031218-e382a71b716b", 2400, 1600)}
          alt="Kairo Winter 2026 editorial — a model in a layered neutral look"
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />
      </div>

      <div className="shell relative z-10 flex h-[calc(100svh-96px)] min-h-[560px] max-h-[880px] flex-col justify-end pb-8 pt-28 sm:pb-10 lg:pb-12">
        <div className="max-w-3xl">
          <div className="animate-slide-up flex items-center gap-3">
            <span className="h-px w-8 bg-paper/60" aria-hidden="true" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-paper/70">
              Winter 2026 — Volume 03
            </p>
          </div>
          <h1
            className="animate-slide-up mt-5 font-display text-[clamp(3.4rem,9.5vw,8rem)] leading-[0.86] tracking-[-0.02em]"
            style={{ animationDelay: "80ms" }}
          >
            Built quiet.
            <br />
            <em className="italic text-paper/90">Worn loud.</em>
          </h1>
          <p
            className="animate-slide-up mt-6 max-w-md text-[13px] leading-[1.8] text-paper/75 sm:text-sm"
            style={{ animationDelay: "180ms" }}
          >
            Heavyweight cottons, precise proportions and a palette borrowed from
            the city after dark. Considered pieces for the everyday — made in
            small runs in India.
          </p>
          <div
            className="animate-slide-up mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "260ms" }}
          >
            <Button href="/shop" variant="light" size="lg" arrow>
              Shop the collection
            </Button>
            <Link
              href="/collections/winter-26"
              className="group inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/80 transition-colors hover:border-paper hover:text-paper"
            >
              Explore Winter 26
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="animate-fade-in mt-10 flex items-center justify-between border-t border-paper/20 pt-4 text-[9px] uppercase tracking-[0.18em] text-paper/50 sm:mt-12">
          <span>Mumbai · 19.07° N, 72.87° E</span>
          <span className="hidden sm:block">Small-run production — no restocks once sold out</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
