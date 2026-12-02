import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { editorial } from "@/lib/images";

export function EditorialBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <Image
        src={editorial("1473966968600-fa801b869a1a", 2400, 1300)}
        alt="Model wearing a long camel overcoat on a city street"
        fill
        sizes="100vw"
        className="object-cover object-[center_32%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-ink/10" />
      <div className="shell relative z-10 flex min-h-[460px] flex-col justify-center py-16 sm:min-h-[540px] lg:min-h-[620px]">
        <div className="max-w-lg">
          <p className="eyebrow text-paper/60">The winter edit</p>
          <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.92] tracking-[-0.015em]">
            Layer light.
            <br />
            <em className="italic">Stay warm.</em>
          </h2>
          <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-paper/70">
            Double-faced wool, brushed fleece and deep indigo — pieces built for
            city winters and long evenings.
          </p>
          <Button
            href="/collections/winter-26"
            variant="light"
            size="lg"
            className="mt-7"
            arrow
          >
            Shop Winter 26
          </Button>
        </div>
      </div>
      <p className="absolute bottom-6 right-5 z-10 hidden text-[9px] uppercase tracking-[0.2em] text-paper/50 sm:right-8 lg:block">
        Photographed in Bandra, Mumbai
      </p>
    </section>
  );
}
