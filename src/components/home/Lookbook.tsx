import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Overlay";
import { SectionHeading } from "@/components/ui/Primitives";
import { image } from "@/lib/images";
import { brand } from "@/lib/brand";
import { Instagram } from "@/components/ui/Icons";

const looks = [
  {
    id: "1503341504253-dff4815485f1",
    alt: "Portrait in a dark tailored look",
    caption: "The evening uniform",
    href: "/collections/statement",
    tall: true,
  },
  {
    id: "1529139574466-a303027c1d8b",
    alt: "Editorial portrait in a relaxed neutral outfit",
    caption: "Neutral layering",
    href: "/collections/essentials",
  },
  {
    id: "1485462537746-965f33f7f6a7",
    alt: "Model in a long coat against a concrete wall",
    caption: "Winter, in the city",
    href: "/collections/winter-26",
  },
  {
    id: "1496747611176-843222e1e57c",
    alt: "Editorial photograph of a structured outer layer",
    caption: "Structure and softness",
    href: "/collections/statement",
    tall: true,
  },
];

export function Lookbook() {
  return (
    <section className="shell py-14 sm:py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Lookbook"
          title="Worn in the city."
          description="Shot on location in Mumbai, on people we know. No studio tricks — just the pieces in real light."
          href="/collections"
          linkLabel="Shop the looks"
        />
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {looks.map((look, index) => (
          <Reveal key={look.caption} delay={(index + 1) as 1 | 2 | 3 | 4}>
            <Link
              href={look.href}
              className="group relative block aspect-[4/5] overflow-hidden bg-shell"
            >
              <Image
                src={image(look.id, { width: 900, height: 1200 })}
                alt={look.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-[1000ms] [transition-timing-function:var(--ease-out-soft)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-paper">
                  {look.caption}
                </p>
                <Instagram className="h-3.5 w-3.5 text-paper/70" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
          Follow the studio
        </p>
        <a
          href={brand.instagram}
          target="_blank"
          rel="noreferrer noopener"
          className="link-underline text-[10px] font-semibold uppercase tracking-[0.16em]"
        >
          @kairostudio
        </a>
      </div>
    </section>
  );
}
