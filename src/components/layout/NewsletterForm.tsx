"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Spinner } from "@/components/ui/Icons";
import { STATIC_DEMO } from "@/lib/demo";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({
  variant = "light",
  compact = false,
  className,
}: {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const dark = variant === "dark";

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    if (STATIC_DEMO) {
      setStatus("success");
      setMessage(
        "This is a static demo — your email wasn't stored or sent anywhere.",
      );
      setEmail("");
      return;
    }
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setMessage(data.message ?? "You're on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-start gap-3 border px-4 py-3.5",
          dark ? "border-paper/25" : "border-line-strong",
          className,
        )}
        role="status"
      >
        <span
          className={cn(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
            dark ? "bg-paper text-ink" : "bg-ink text-paper",
          )}
        >
          <Check className="h-3 w-3" />
        </span>
        <div>
          <p className={cn("text-xs font-medium", dark ? "text-paper" : "text-ink")}>
            {STATIC_DEMO ? "Demo signup" : "You're on the list."}
          </p>
          <p className={cn("mt-0.5 text-[11px] leading-relaxed", dark ? "text-paper/55" : "text-muted")}>
            {message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={cn("w-full", className)}>
      <div
        className={cn(
          "flex items-stretch border-b",
          dark ? "border-paper/30" : "border-ink",
          status === "error" && "border-error",
        )}
      >
        <label htmlFor={`newsletter-${variant}-${compact ? "compact" : "full"}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-${variant}-${compact ? "compact" : "full"}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage("");
            }
          }}
          placeholder="Your email address"
          aria-invalid={status === "error"}
          aria-describedby={message ? "newsletter-message" : undefined}
          className={cn(
            "min-h-12 w-full bg-transparent py-3 text-sm outline-none",
            dark
              ? "text-paper placeholder:text-paper/40"
              : "text-ink placeholder:text-muted-light",
            compact ? "text-[13px]" : "sm:text-sm",
          )}
          disabled={status === "loading"}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={cn(
            "flex shrink-0 items-center gap-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-70 disabled:opacity-50",
            dark ? "text-paper" : "text-ink",
          )}
        >
          {status === "loading" ? (
            <Spinner className="h-4 w-4" />
          ) : (
            <>
              {compact ? "Join" : "Join the list"}
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
      <div aria-live="polite" className="min-h-[18px]">
        {status === "error" && message && (
          <p id="newsletter-message" className="mt-2 text-[11px] text-error" role="alert">
            {message}
          </p>
        )}
        {status !== "error" && !compact && (
          <p className={cn("mt-2 text-[10px]", dark ? "text-paper/40" : "text-muted")}>
            New drops, restocks and the occasional studio note. No noise.
          </p>
        )}
      </div>
    </form>
  );
}
