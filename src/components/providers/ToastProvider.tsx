"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type Tone = "default" | "success" | "error";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone: Tone;
}

interface ToastOptions {
  description?: string;
  tone?: Tone;
}

interface ToastContextValue {
  toast: (title: string, options?: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let counter = 0;

function ToastIcon({ tone }: { tone: Tone }) {
  if (tone === "success") {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M4 10.5l4 4L16 6" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (tone === "error") {
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M10 5v6m0 3v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toast = useCallback((title: string, options?: ToastOptions) => {
    counter += 1;
    const id = counter;
    const item: ToastItem = {
      id,
      title,
      description: options?.description,
      tone: options?.tone ?? "default",
    };
    setItems((current) => [...current.slice(-2), item]);
    window.setTimeout(() => {
      setItems((current) => current.filter((entry) => entry.id !== id));
    }, 4200);
  }, []);

  const dismiss = (id: number) => {
    setItems((current) => current.filter((entry) => entry.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {mounted &&
        createPortal(
          <div
            className="pointer-events-none fixed inset-x-0 bottom-5 z-[130] flex flex-col items-center gap-2 px-4 sm:bottom-7"
            aria-live="polite"
            aria-atomic="false"
          >
            {items.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "pointer-events-auto flex w-full max-w-md items-start gap-3 border bg-ink px-4 py-3.5 text-paper shadow-[0_18px_50px_-20px_rgba(20,19,15,0.55)] animate-fade-in",
                  item.tone === "error" && "bg-[#3a1d18]",
                  item.tone === "success" && "bg-[#1e2e26]",
                )}
                role={item.tone === "error" ? "alert" : "status"}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-paper/30 text-paper">
                  <ToastIcon tone={item.tone} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] leading-relaxed text-paper">{item.title}</p>
                  {item.description && (
                    <p className="mt-0.5 text-xs leading-relaxed text-paper/60">
                      {item.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-paper/60 transition-colors hover:text-paper"
                  aria-label="Dismiss notification"
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
