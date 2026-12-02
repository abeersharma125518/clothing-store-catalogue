import { Reveal } from "@/components/ui/Overlay";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

export function NewsletterSection() {
  return (
    <section className="border-y border-line bg-paper">
      <div className="shell grid gap-8 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-muted">The Kairo letter</p>
          <h2 className="mt-3 font-display text-[2.6rem] leading-[0.95] tracking-[-0.015em] sm:text-[3.5rem]">
            Join the list.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            First access to new drops, restocks and the occasional note from the
            studio. No noise, and you can leave any time.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={1}>
          <NewsletterForm />
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-[10px] uppercase tracking-[0.14em] text-muted">
            <span>No spam</span>
            <span>Unsubscribe anytime</span>
            <span>11,000+ subscribers</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
