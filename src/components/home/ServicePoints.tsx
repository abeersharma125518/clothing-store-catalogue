import { servicePoints } from "@/lib/navigation";
import { Craft, Return, Truck } from "@/components/ui/Icons";

const icons = {
  truck: Truck,
  return: Return,
  craft: Craft,
};

export function ServicePoints() {
  return (
    <section className="border-t border-line">
      <div className="shell grid gap-0 sm:grid-cols-3">
        {servicePoints.map((point, index) => {
          const Icon = icons[point.icon];
          return (
            <div
              key={point.title}
              className={`flex items-start gap-4 py-7 sm:py-8 ${
                index > 0
                  ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-7 lg:pl-10"
                  : "sm:pr-7 lg:pr-10"
              }`}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em]">
                  {point.title}
                </h2>
                <p className="mt-1.5 max-w-[280px] text-[11px] leading-relaxed text-muted">
                  {point.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
