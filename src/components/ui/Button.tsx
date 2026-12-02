import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Spinner } from "./Icons";

type Variant = "primary" | "secondary" | "light" | "ghost" | "underline";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLButtonElement | HTMLAnchorElement>;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href"> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants: Record<Variant, string> = {
  primary:
    "border border-ink bg-ink text-paper hover:bg-ink-soft hover:border-ink-soft",
  secondary:
    "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
  light:
    "border border-paper/30 bg-paper text-ink hover:bg-transparent hover:text-paper hover:border-paper",
  ghost:
    "border border-transparent bg-transparent text-ink hover:bg-ink/[0.04]",
  underline:
    "border-0 bg-transparent text-ink underline-offset-[6px] hover:underline px-0",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[10px] tracking-[0.18em]",
  md: "h-12 px-6 text-[11px] tracking-[0.16em]",
  lg: "h-14 px-8 text-[11px] tracking-[0.18em]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth,
    loading,
    arrow,
    className,
    children,
    ref,
    ...rest
  } = props;

  const shared = cn(
    "group/btn inline-flex items-center justify-center gap-3 font-semibold uppercase leading-none transition-all duration-300 [transition-timing-function:var(--ease-out-soft)] disabled:cursor-not-allowed disabled:opacity-45",
    variant !== "underline" && "rounded-[2px]",
    variant !== "underline" && sizes[size],
    variants[variant],
    fullWidth && "w-full",
    loading && "pointer-events-none opacity-70",
    className,
  );

  const content = (
    <>
      {loading && <Spinner className="h-3.5 w-3.5" />}
      <span>{children}</span>
      {arrow && !loading && (
        <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </>
  );

  if (rest.href !== undefined) {
    const { href, external, ...anchorProps } = rest as Omit<ButtonAsLink, "ref">;
    const anchorRef = ref as unknown as Ref<HTMLAnchorElement>;
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
          className={shared}
          ref={anchorRef}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={shared}
        ref={anchorRef}
        {...anchorProps}
      >
        {content}
      </Link>
    );
  }

  const { type = "button", disabled, ...buttonProps } = rest as Omit<
    ButtonAsButton,
    "ref"
  >;
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={shared}
      ref={ref as unknown as Ref<HTMLButtonElement>}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
