import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  viewBox: "0 0 24 24",
  "aria-hidden": true as const,
};

export function ArrowRight({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M4 12h15m0 0l-5.5-5.5M19 12l-5.5 5.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ArrowUpRight({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M7 17L17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ArrowLeft({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M20 12H5m0 0l5.5-5.5M5 12l5.5 5.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Search({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function User({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <circle cx="12" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M4.5 20c.7-3.7 3.7-5.8 7.5-5.8s6.8 2.1 7.5 5.8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Heart({
  className = "h-5 w-5",
  filled = false,
  ...props
}: IconProps & { filled?: boolean }) {
  return (
    <svg {...base} className={className} {...props}>
      <path
        d="M12 20s-7.5-4.6-7.5-9.7A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill={filled ? "currentColor" : "none"}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Bag({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M5 8h14l-1 12H6L5 8z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Menu({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M3 7h18M3 12h18M3 17h12" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Close({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ChevronDown({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M5 9l7 7 7-7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ChevronLeft({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M15 4l-8 8 8 8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ChevronRight({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M9 4l8 8-8 8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Plus({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Minus({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M4 12h16" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Check({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M4 12.5l5 5L20 6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Trash({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M4 7h16M9 7V4.5h6V7m-9 0l1 13h10l1-13M10 11v5.5M14 11v5.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Filter({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M3 6h18M6 12h12M10 18h4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Truck({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M2.5 6.5h11v10h-11v-10zM13.5 10h4l3 3v3.5h-7" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6.5" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="17" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Return({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Craft({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7L12 3z" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function Star({
  className = "h-3.5 w-3.5",
  filled = true,
  ...props
}: IconProps & { filled?: boolean }) {
  return (
    <svg {...base} className={className} {...props}>
      <path
        d="M12 3.5l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.9l6.1-.8L12 3.5z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function Lock({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <rect x="5" y="10" width="14" height="10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Instagram({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function Spinner({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={`animate-spin ${className}`} {...props}>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" opacity="0.25" />
      <path d="M20 12a8 8 0 0 0-8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Zoom({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M15.5 15.5L21 21M10.5 7.8v5.4M7.8 10.5h5.4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Play({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg {...base} className={className} {...props}>
      <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
    </svg>
  );
}
