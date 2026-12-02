import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { StorySection } from "@/components/home/StorySection";
import { EditorialBanner } from "@/components/home/EditorialBanner";
import { Lookbook } from "@/components/home/Lookbook";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ServicePoints } from "@/components/home/ServicePoints";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Overlay";
import { SectionHeading } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { getBestsellers, getNewArrivals } from "@/lib/catalog";

export const metadata: Metadata = {
  title: { absolute: "KAIRO — Uncommon essentials" },
  description:
    "Considered clothing for the everyday. Heavyweight fabrics, relaxed silhouettes and small-run production, made in India. Shop Winter 2026.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const newArrivals = getNewArrivals(4);
  const bestsellers = getBestsellers(4);

  return (
    <>
      <Hero />
      <Marquee />
      <CollectionShowcase />

      <section className="shell pb-14 sm:pb-16 lg:pb-24">
        <Reveal>
          <SectionHeading
            eyebrow="Just landed"
            title="New arrivals."
            description="The newest pieces to leave the studio. Small runs, no restocks — once they're gone, they're gone."
            href="/collections/new-arrivals"
          />
        </Reveal>
        <div className="mt-8">
          <ProductGrid products={newArrivals} priorityCount={2} />
        </div>
        <div className="mt-8 flex justify-center sm:hidden">
          <Button href="/collections/new-arrivals" variant="secondary" fullWidth arrow>
            View all new arrivals
          </Button>
        </div>
      </section>

      <StorySection />
      <EditorialBanner />

      <section className="shell py-14 sm:py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Most wanted"
            title="The ones you keep coming back to."
            description="Our most reordered, most borrowed and most requested pieces — the quiet heavyweights of the wardrobe."
            href="/shop?sort=best-selling"
            linkLabel="Shop bestsellers"
          />
        </Reveal>
        <div className="mt-8">
          <ProductGrid products={bestsellers} />
        </div>
      </section>

      <Lookbook />
      <ServicePoints />
      <NewsletterSection />

      <section className="shell py-12 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-muted">Not sure where to start?</p>
            <p className="mt-2 max-w-md font-display text-2xl leading-snug sm:text-3xl">
              Browse everything, or tell us what you&apos;re looking for.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/shop" variant="secondary">
              Shop all pieces
            </Button>
            <Link
              href="/contact"
              className="link-underline inline-flex h-12 items-center text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              Ask the studio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
