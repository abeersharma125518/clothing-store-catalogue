"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Overlay";
import { Segmented } from "@/components/ui/Interactive";
import { sizeChart } from "@/lib/navigation";
import type { CategorySlug } from "@/lib/types";

type ChartTab = "tops" | "bottoms";

export function SizeGuide({
  open,
  onClose,
  category,
}: {
  open: boolean;
  onClose: () => void;
  category?: CategorySlug;
}) {
  const defaultTab: ChartTab = category === "bottoms" ? "bottoms" : "tops";
  const [tab, setTab] = useState<ChartTab>(defaultTab);

  return (
    <Modal open={open} onClose={onClose} title="Size guide" size="md">
      <div className="p-5 sm:p-7">
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          Our pieces are cut for a relaxed, considered fit. Measure against a
          garment you already own, not your body. Between sizes? Size down for a
          closer fit, or stay true for the intended silhouette.
        </p>

        <div className="mt-6">
          <Segmented
            label="Measurement chart"
            value={tab}
            onChange={setTab}
            options={[
              { value: "tops", label: "Tops" },
              { value: "bottoms", label: "Bottoms" },
            ]}
          />
        </div>

        <div className="mt-5 overflow-x-auto">
          {tab === "tops" ? (
            <table className="w-full border-collapse text-left text-xs">
              <caption className="sr-only">Tops measurement chart in inches</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">Size</th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">Chest</th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">Waist</th>
                  <th scope="col" className="py-2.5 font-semibold uppercase tracking-[0.12em]">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                {sizeChart.tops.map((row) => (
                  <tr key={row.size}>
                    <th scope="row" className="py-2.5 pr-4 font-medium text-ink">{row.size}</th>
                    <td className="py-2.5 pr-4 tabular-nums">{row.chest}&quot;</td>
                    <td className="py-2.5 pr-4 tabular-nums">{row.waist}&quot;</td>
                    <td className="py-2.5 tabular-nums">{row.length}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full border-collapse text-left text-xs">
              <caption className="sr-only">Bottoms measurement chart in inches</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">Size</th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">Waist</th>
                  <th scope="col" className="py-2.5 pr-4 font-semibold uppercase tracking-[0.12em]">Hip</th>
                  <th scope="col" className="py-2.5 font-semibold uppercase tracking-[0.12em]">Inseam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                {sizeChart.bottoms.map((row) => (
                  <tr key={row.size}>
                    <th scope="row" className="py-2.5 pr-4 font-medium text-ink">{row.size}</th>
                    <td className="py-2.5 pr-4 tabular-nums">{row.waist}&quot;</td>
                    <td className="py-2.5 pr-4 tabular-nums">{row.hip}&quot;</td>
                    <td className="py-2.5 tabular-nums">{row.inseam}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-6 grid gap-4 border-t border-line pt-5 text-xs leading-relaxed text-muted sm:grid-cols-2">
          <div>
            <p className="mb-1 font-semibold uppercase tracking-[0.12em] text-ink">How to measure</p>
            <p>
              Chest: measure around the fullest part, keeping the tape level.
              Waist: measure around your natural waist. Inseam: measure from the
              crotch seam to the hem of a pair that fits well.
            </p>
          </div>
          <div>
            <p className="mb-1 font-semibold uppercase tracking-[0.12em] text-ink">Need a hand?</p>
            <p>
              All measurements are in inches and taken flat. Write to
              studio@kairo.in with your usual size and we will help you choose.
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
