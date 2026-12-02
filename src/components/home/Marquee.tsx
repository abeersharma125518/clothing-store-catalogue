const items = [
  "Made in small runs",
  "Heavyweight fabrics",
  "Complimentary shipping over ₹2,499",
  "14-day returns",
  "Designed in Mumbai",
  "Plastic-free packaging",
];

export function Marquee() {
  return (
    <div className="overflow-hidden border-b border-line bg-bone py-3">
      <div className="group flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1}
          >
            {items.map((item) => (
              <span
                key={`${group}-${item}`}
                className="flex items-center whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.2em] text-muted"
              >
                {item}
                <span className="mx-6 text-line-strong" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
