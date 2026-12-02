"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Scroll lock + focus management helpers                                    */
/* -------------------------------------------------------------------------- */

let lockCount = 0;

export function useBodyLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const { body } = document;
    lockCount += 1;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        body.style.overflow = previousOverflow;
        body.style.paddingRight = previousPadding;
      }
    };
  }, [active]);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useFocusTrap(
  ref: React.RefObject<HTMLElement | null>,
  active: boolean,
  onClose?: () => void,
) {
  const previous = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;
    previous.current = document.activeElement as HTMLElement | null;
    const node = ref.current;
    if (!node) return;
    const focusFirst = () => {
      const target = node.querySelector<HTMLElement>(
        "[data-autofocus], input, button, a[href]",
      );
      target?.focus({ preventScroll: true });
    };
    const timer = window.setTimeout(focusFirst, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && onClose) {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      previous.current?.focus({ preventScroll: true });
    };
  }, [active, onClose, ref]);
}

/* -------------------------------------------------------------------------- */
/*  Drawer                                                                    */
/* -------------------------------------------------------------------------- */

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  side?: "right" | "left" | "bottom";
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  closeLabel?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  side = "right",
  children,
  footer,
  className,
  closeLabel = "Close panel",
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyLock(open);
  useFocusTrap(panelRef, open, onClose);

  const sideClasses =
    side === "right"
      ? "inset-y-0 right-0 h-full w-full max-w-[440px] border-l"
      : side === "left"
        ? "inset-y-0 left-0 h-full w-full max-w-[400px] border-r"
        : "inset-x-0 bottom-0 max-h-[88svh] w-full border-t";

  const hiddenClasses =
    side === "right"
      ? "translate-x-full"
      : side === "left"
        ? "-translate-x-full"
        : "translate-y-full";

  return (
    <div
      className={cn(
        "fixed inset-0 z-[120]",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        aria-describedby={description ? "drawer-desc" : undefined}
        tabIndex={-1}
        className={cn(
          "absolute flex flex-col bg-bone shadow-2xl transition-transform duration-400 [transition-timing-function:var(--ease-out-soft)]",
          sideClasses,
          open ? "translate-x-0 translate-y-0" : hiddenClasses,
          !open && "shadow-none",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
          <div>
            <h2 id="drawer-title" className="text-sm font-semibold uppercase tracking-[0.16em]">
              {title}
            </h2>
            {description && (
              <p id="drawer-desc" className="mt-1 text-xs text-muted">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-mr-2 -mt-1 flex h-10 w-10 items-center justify-center text-ink transition-opacity hover:opacity-60"
          >
            <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="border-t border-line bg-paper">{footer}</div>}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Modal                                                                     */
/* -------------------------------------------------------------------------- */

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "full";
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  size = "md",
  className,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyLock(open);
  useFocusTrap(panelRef, open, onClose);

  const widths = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-5xl",
    full: "max-w-[min(1200px,94vw)]",
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/50 backdrop-blur-[3px] transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={cn(
          "relative flex max-h-[92svh] w-full flex-col overflow-hidden bg-bone shadow-[0_30px_100px_-30px_rgba(0,0,0,0.5)] transition-all duration-300 [transition-timing-function:var(--ease-out-soft)]",
          widths[size],
          open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-2 flex h-10 w-10 items-center justify-center text-ink transition-opacity hover:opacity-60"
          >
            <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Reveal on scroll                                                          */
/* -------------------------------------------------------------------------- */

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  as?: "div" | "section" | "article" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      data-reveal-delay={delay || undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}
