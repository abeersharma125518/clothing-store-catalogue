import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { Reveal } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";
import { sizeChart } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Size guide",
  description:
    "Flat measurements and fit notes for Kairo tops and bottoms. Find your size, or ask the studio for advice.",
  alternates: { canonical: "/size-guide" },
};

const measuring = [
  {
    label: "Chest",
    body: "Measure around the fullest part of your chest, keeping the tape level and relaxed. Do not pull it tight.",
  },
  {
    label: "Waist",
    body: "Measure around your natural waist — the narrowest point above your hips. Keep one finger under the tape.",
  },
  {
    label: "Hip",
    body: "Stand with feet together and measure around the fullest part of your hips and seat.",
  },
  {
    label: "Inseam",
    body: "Measure from the crotch seam of a pair that fits you well down to the hem.",
  },
];

const fits = [
  {
    title: "Relaxed",
    body: "Our default cut. A little room through the body and shoulder, with a clean line. Take your usual size.",
  },
  {
    title: "Oversized",
    body: "Deliberately generous, with a dropped shoulder. Take your usual size for the intended silhouette, or size down for a closer fit.",
  },
  {
    title: "Tailored",
    body: "Cut closer to the body with a defined shoulder. If you are between sizes, size up for comfort.",
  },
];

export default function SizeGuidePage() {
  return (
    <div>
      <PageIntro
        eyebrow="Fit"
        title={
          <>
            Find your
            <br />
            <em className="italic">right size.</em>
          </>
        }
        description="Our pieces are cut for a relaxed, considered fit. Measurements below are taken flat, in inches. Between sizes? Size down for a closer fit, or stay true for the intended silhouette."
      />

      <div className="shell grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-24">
        <div className="space-y-12 lg:col-span-8">
          <Reveal>
            <div className="border border-line bg-paper p-5 sm:p-7">
              <p className="eyebrow text-muted">How to measure</p>
              <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {measuring.map((item, index) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="pt-0.5 text-[10px] tabular-nums text-muted-light">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-[1.75] text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
                Measure a garment you already own and love, laid flat, rather than
                your body. That is the most reliable comparison.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow="Tops"
              title="Tees, shirts, knits & outerwear."
              description="Chest, waist and length are measured flat across the garment. Allow 1–2 inches of ease for the intended fit."
            />
            <div className="mt-6 overflow-x-auto border border-line bg-paper">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <caption className="sr-only">Tops measurement chart in inches</caption>
                <thead>
                  <tr className="border-b border-ink bg-bone/60 text-ink">
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Size</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Chest</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Waist</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Length</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-muted">
                  {sizeChart.tops.map((row) => (
                    <tr key={row.size} className="transition-colors hover:bg-bone/40">
                      <th scope="row" className="px-4 py-3 font-medium text-ink">{row.size}</th>
                      <td className="px-4 py-3 tabular-nums">{row.chest}&quot;</td>
                      <td className="px-4 py-3 tabular-nums">{row.waist}&quot;</td>
                      <td className="px-4 py-3 tabular-nums">{row.length}&quot;</td>
                      <td className="px-4 py-3 tabular-nums">23–25&quot;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow="Bottoms"
              title="Trousers, denim & cargos."
              description="Waist and hip are measured flat around the garment. Inseam is measured from the crotch seam to the hem."
            />
            <div className="mt-6 overflow-x-auto border border-line bg-paper">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <caption className="sr-only">Bottoms measurement chart in inches</caption>
                <thead>
                  <tr className="border-b border-ink bg-bone/60 text-ink">
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Size</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Waist</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Hip</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Inseam</th>
                    <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-[0.12em]">Leg opening</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-muted">
                  {sizeChart.bottoms.map((row) => (
                    <tr key={row.size} className="transition-colors hover:bg-bone/40">
                      <th scope="row" className="px-4 py-3 font-medium text-ink">{row.size}</th>
                      <td className="px-4 py-3 tabular-nums">{row.waist}&quot;</td>
                      <td className="px-4 py-3 tabular-nums">{row.hip}&quot;</td>
                      <td className="px-4 py-3 tabular-nums">{row.inseam}&quot;</td>
                      <td className="px-4 py-3 tabular-nums">7–9&quot;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow="Silhouettes"
              title="How our fits behave."
            />
            <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-3">
              {fits.map((fit) => (
                <div key={fit.title} className="bg-paper p-5">
                  <h3 className="font-display text-xl leading-tight">{fit.title}</h3>
                  <p className="mt-2 text-[12px] leading-[1.8] text-muted">{fit.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <aside className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <div className="border-t border-ink pt-5">
              <p className="eyebrow text-muted">A few notes</p>
              <ul className="mt-4 space-y-4 text-[12px] leading-[1.8] text-muted">
                <li className="border-b border-line pb-4">
                  <strong className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Between sizes?
                  </strong>
                  Size up for outerwear and relaxed knits, down for oversized tees.
                </li>
                <li className="border-b border-line pb-4">
                  <strong className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Shrinkage
                  </strong>
                  Our cotton is pre-shrunk. Expect no more than 1–2% movement after
                  a cold wash.
                </li>
                <li className="border-b border-line pb-4">
                  <strong className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Still unsure?
                  </strong>
                  Tell us your usual size and the fit you prefer. We will recommend
                  one before you order.
                </li>
              </ul>
              <Button href="/contact" variant="secondary" fullWidth arrow className="mt-6">
                Ask the studio
              </Button>
            </div>

            <div className="mt-8 border border-line bg-paper p-5">
              <p className="font-display text-2xl leading-tight">
                Measurements are a starting point.
              </p>
              <p className="mt-2 text-[12px] leading-[1.8] text-muted">
                If a piece does not fit, returns are free for the first item within
                14 days. Read the{" "}
                <a href="/returns" className="underline underline-offset-4">
                  returns policy
                </a>
                .
              </p>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
