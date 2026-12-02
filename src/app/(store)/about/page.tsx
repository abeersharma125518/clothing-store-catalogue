import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Reveal } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";
import { ArrowUpRight, Craft, Heart, Return } from "@/components/ui/Icons";
import { brand } from "@/lib/brand";
import { image, editorial } from "@/lib/images";

export const metadata: Metadata = {
  title: "About the studio",
  description:
    "Kairo is a small Indian label making considered essentials in limited runs. Read how we started, who we make with, and why we choose fewer, better pieces.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About the studio — ${brand.name}`,
    description: brand.description,
    url: "/about",
    images: [
      {
        url: editorial("1490481651871-ab68de25d43d", 1200, 630),
        width: 1200,
        height: 630,
        alt: "Kairo studio editorial",
      },
    ],
  },
};

const stats = [
  { value: "12", label: "Mill and maker partners" },
  { value: "06", label: "Years in the making" },
  { value: "100%", label: "Plastic-free packaging" },
];

const values = [
  {
    icon: Craft,
    title: "Fewer, better pieces",
    body: "We would rather make twelve things properly than two hundred things quickly. Every style earns its place in the line before it goes into production.",
  },
  {
    icon: Heart,
    title: "Made close to home",
    body: "Our mills and tailoring units are in Ludhiana, Ahmedabad, Jaipur and Mumbai. We visit them in person, know the people by name, and pay above the regional living wage.",
  },
  {
    icon: Return,
    title: "A fairer pace",
    body: "Small runs, considered timelines and no artificial drops. We release when the work is ready, not when a calendar says it should be.",
  },
];

const timeline = [
  {
    year: "2021",
    title: "A table, a sketchbook, a first sample",
    body: "Kairo begins in a one-room studio in Bandra with a single heavyweight tee and a stubborn idea: Indian clothing could be both honest and beautifully made.",
  },
  {
    year: "2022",
    title: "The first full collection",
    body: "Six pieces, one mill in Ludhiana and a tiny run of 120 units. Most sold to friends. The rest taught us what to fix.",
  },
  {
    year: "2023",
    title: "The Ahmedabad partnership",
    body: "We meet the family-run mill that still weaves our 13.5 oz denim. Slower looms, better cloth, a relationship that shapes everything after it.",
  },
  {
    year: "2024",
    title: "The studio grows, carefully",
    body: "A proper cutting table, a pattern maker and a small team. Still no investors, still no seasonal clearance. Just a longer list of things to get right.",
  },
  {
    year: "2026",
    title: "Winter, and what comes next",
    body: "Our most complete collection yet: wool, brushed cotton and deep indigo. The same small runs, the same mills, a little more confidence.",
  },
];

const process = [
  {
    title: "Start with the fabric",
    body: "A piece begins with a swatch, not a sketch. We handle the cloth, wash it, wear it, and only then decide what it wants to become.",
  },
  {
    title: "Cut the pattern slowly",
    body: "Our patterns are developed on real bodies over several fittings. A shoulder line or a hem is adjusted until it feels inevitable.",
  },
  {
    title: "Make in small batches",
    body: "Production runs are deliberately short. It costs more per unit and means fewer markdowns, less waste and more attention at the machine.",
  },
  {
    title: "Finish by hand",
    body: "Buttons, bartacks and labels are checked by hand before anything is folded. If a piece does not pass, it does not leave the studio.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageIntro
        eyebrow="The studio"
        title={
          <>
            Clothing for a slower,
            <br />
            <em className="italic">better everyday.</em>
          </>
        }
        description="Kairo is a small Indian label making considered essentials in limited runs — designed in Mumbai, made with mills and makers we know by name."
      />

      <section className="shell pb-16 lg:pb-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="relative min-h-[440px] overflow-hidden bg-shell lg:col-span-7 lg:min-h-[660px]">
            <Image
              src={image("1490481651871-ab68de25d43d", { width: 1400, height: 1750 })}
              alt="Model in a relaxed tailored look against a warm studio wall"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 border-t border-paper/40 pt-4 text-paper sm:inset-x-7 sm:bottom-7">
              <p className="max-w-[230px] font-display text-xl leading-snug">
                Designed in Bandra. Made across India.
              </p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-paper/70">
                Est. {brand.founded}
              </p>
            </div>
          </Reveal>

          <div className="flex items-center lg:col-span-5">
            <Reveal className="max-w-xl">
              <p className="eyebrow text-muted">Why we exist</p>
              <p className="mt-5 font-display text-[1.9rem] leading-[1.15] tracking-[-0.01em] sm:text-[2.3rem]">
                “We wanted a third option: clothing that was neither disposable
                nor unattainable.”
              </p>
              <div className="mt-6 space-y-4 text-sm leading-[1.85] text-muted">
                <p>
                  Kairo started with a simple frustration. The high street moved
                  too fast and the luxury floor felt out of reach. In between,
                  there was room for something quieter — well-made pieces at a
                  price that made sense for the life you actually live.
                </p>
                <p>
                  So we work in small runs with a handful of family-run
                  workshops. We choose heavier fabrics, simpler cuts and colours
                  that live together. Then we make just enough.
                </p>
              </div>

              <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6">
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
            </Reveal>
          </div>
        </div>
      </section>

      <section id="story" className="scroll-mt-28 border-y border-line bg-paper">
        <div className="shell grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-muted">Our story</p>
              <h2 className="mt-4 font-display text-[2.4rem] leading-[1.02] tracking-[-0.01em] sm:text-[3.2rem]">
                Built slowly,
                <br />
                <em className="italic">on purpose.</em>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal className="grid gap-8 sm:grid-cols-2">
              <div className="space-y-4 text-sm leading-[1.85] text-muted">
                <p>
                  The first Kairo tee was made because we could not find one we
                  wanted to wear. Everything was either too thin, too loud, or
                  cut for a body that did not exist. We spent nine months on the
                  fabric alone.
                </p>
                <p>
                  That obsession became a way of working. Today, every piece
                  begins with a question about use: where will this be worn, how
                  often, and what will it look like after a year of ordinary
                  mornings?
                </p>
              </div>
              <div className="space-y-4 text-sm leading-[1.85] text-muted">
                <p>
                  We do not chase trends or manufacture urgency. Collections are
                  small, releases are quiet, and restocks are rare. If something
                  works, we make it again — sometimes with a better seam, always
                  with the same intent.
                </p>
                <p>
                  The result is a wardrobe that asks less of you: fewer decisions,
                  more combinations, and clothes that feel familiar from the
                  first wear.
                </p>
              </div>
            </Reveal>
            <Reveal className="mt-8 border-t border-line pt-6">
              <p className="font-display text-[1.7rem] leading-[1.2] sm:text-[2rem]">
                “A good piece is not the one that looks best on the hanger. It is
                the one you reach for without thinking.”
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">
                Kairo studio notes
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="What we believe"
            title="Three rules we keep coming back to."
            description="They are not slogans. They are the filters every decision passes through, from a button to a shipping box."
          />
        </Reveal>
        <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal
                key={value.title}
                delay={(Math.min(index, 3) + 1) as 1 | 2 | 3}
                className="bg-paper p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-line-strong">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl text-line-strong tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl leading-tight">
                  {value.title}
                </h3>
                <p className="mt-3 text-[12px] leading-[1.8] text-muted">
                  {value.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="shell py-16 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="The timeline"
              title="Six years, one direction."
              description="No pivots, no shortcuts. Just a steady attempt to make the next piece better than the last."
            />
          </Reveal>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {timeline.map((entry, index) => (
              <Reveal
                key={entry.year}
                as="article"
                delay={(Math.min(index, 3) + 1) as 1 | 2 | 3}
                className="grid gap-3 py-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-8 sm:py-7"
              >
                <p className="font-display text-3xl leading-none text-muted tabular-nums">
                  {entry.year}
                </p>
                <div className="max-w-2xl">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em]">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.8] text-muted">
                    {entry.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-0">
          <Reveal className="relative min-h-[360px] overflow-hidden bg-shell lg:min-h-[560px]">
            <Image
              src={image("1441986300917-64674bd600d8", { width: 1400, height: 1750 })}
              alt="Inside a textile mill with rolls of fabric"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="flex items-center bg-ink px-5 py-12 text-paper sm:px-10 lg:px-14 lg:py-16">
            <Reveal className="max-w-xl">
              <p className="eyebrow text-paper/50">The process</p>
              <h2 className="mt-4 font-display text-[2.3rem] leading-[1.03] sm:text-[3rem]">
                How a piece
                <br />
                <em className="italic">gets made.</em>
              </h2>
              <ol className="mt-8 divide-y divide-paper/15 border-y border-paper/15">
                {process.map((step, index) => (
                  <li key={step.title} className="flex gap-5 py-4">
                    <span className="pt-0.5 text-[10px] tabular-nums text-paper/40">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-[1.75] text-paper/60">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                href="/journal/notes-from-the-mill"
                className="link-underline mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper"
              >
                Read notes from the mill
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell pb-16 lg:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-9 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-muted">Come see the rest</p>
            <p className="mt-2 max-w-md font-display text-3xl leading-snug sm:text-[2.5rem]">
              The collection is the story, too.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/shop" arrow>
              Shop all pieces
            </Button>
            <Button href="/journal" variant="secondary">
              Read the journal
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
