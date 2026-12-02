import { brand } from "@/lib/brand";
import { Truck } from "@/components/ui/Icons";

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-paper">
      <div className="shell flex h-9 items-center justify-between gap-4 text-[10px] uppercase tracking-[0.16em]">
        <p className="hidden items-center gap-2 sm:flex">
          <Truck className="h-3.5 w-3.5" />
          Complimentary shipping over ₹2,499
        </p>
        <p className="sm:hidden">Free shipping over ₹2,499</p>
        <p className="hidden text-paper/60 md:block">
          Winter 2026 — Volume 03 is live
        </p>
        <a
          href={`mailto:${brand.email}`}
          className="hidden text-paper/60 transition-colors hover:text-paper sm:block"
        >
          {brand.email}
        </a>
      </div>
    </div>
  );
}
