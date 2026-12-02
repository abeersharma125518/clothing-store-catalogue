import Image from "next/image";
import { Reveal } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { image } from "@/lib/images";
import { brand } from "@/lib/brand";

const stats = [
  { value: "12", label: "Mill and maker partners" },
  { value: "03", label: "Collections a year" },
  { value: "100%", label: "Plastic-free packaging" },
];

export function StorySection() {
  return (
    <section id="story" className="border-y border-line bg-paper">
      <div className="grid lg:grid-cols-2">
        <Reveal className="relative min-h-[420px] overflow-hidden bg-shell lg:min-h-[640px]">
          <Image
            src={image("1445205170230-053b83016050", { width: 1600, height: 2000 })}
            alt="Neutral-toned pieces hanging in the Kairo studio"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-paper/40 pt-4 text-paper sm:bottom-7 sm:left-7 sm:right-7">
            <p className="max-w-[220px] font-display text-xl leading-snug">
              Considered from the first stitch.
            </p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-paper/70">
              Est. {brand.founded}
            </p>
          </div>
        </Reveal>

        <div className="flex items-center px-5 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
          <Reveal className="max-w-xl">
            <p className="eyebrow text-muted">Our story</p>
            <h2 className="mt-4 font-display text-[2.4rem] leading-[1.03] tracking-[-0.01em] sm:text-[3.25rem]">
              Fewer pieces.
              <br />
              <em className="italic">More intention.</em>
            </h2>
            <div className="mt-5 space-y-3.5 text-sm leading-[1.85] text-muted">
              <p>
                Kairo started with a simple frustration: good clothing was either
                disposable or unattainable. We wanted a third option — considered
                pieces, made properly, at a price that made sense.
              </p>
              <p>
                So we work in small runs with a handful of mills and family-run
                workshops across India. We choose heavier fabrics, simpler cuts
                and colours that live together. Then we make just enough.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-3xl leading-none sm:text-4xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-[10px] leading-snug text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <Button href="/about" variant="secondary" className="mt-8" arrow>
              Read our story
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
