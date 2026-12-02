"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Interactive";
import { Check } from "@/components/ui/Icons";
import { contactTopics, type ContactTopic } from "@/lib/contact";
import { demoReference, STATIC_DEMO } from "@/lib/demo";

type Status = "idle" | "loading" | "success" | "error";

interface FormValues {
  name: string;
  email: string;
  topic: ContactTopic;
  orderNumber: string;
  message: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  topic: "Order support",
  orderNumber: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [reference, setReference] = useState("");

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (!emailPattern.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (values.orderNumber.trim().length > 40) {
      next.orderNumber = "That order number looks too long.";
    }
    if (values.message.trim().length < 10) {
      next.message = "Tell us a little more so we can help.";
    }
    if (values.message.trim().length > 2000) {
      next.message = "Please keep your message under 2,000 characters.";
    }
    return next;
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("error");
      setFeedback("Please check the highlighted fields.");
      return;
    }

    setStatus("loading");
    setFeedback("");
    if (STATIC_DEMO) {
      setReference(demoReference("KAI-MSG"));
      setFeedback(
        "This is a static demo, so your note wasn't sent to an inbox. Everything else on the site works as usual.",
      );
      setStatus("success");
      setValues(initialValues);
      return;
    }
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic,
          orderNumber: values.orderNumber.trim(),
          message: values.message.trim(),
        }),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
        reference?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok) {
        setStatus("error");
        setErrors(data.fields ?? {});
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setReference(data.reference ?? "");
      setFeedback(data.message ?? "Thanks — your note has been received.");
      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setFeedback("We couldn't reach the server. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className="flex h-full flex-col justify-center border border-line bg-paper px-6 py-12 text-center sm:px-10"
        role="status"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="mt-5 font-display text-3xl leading-tight">
          {STATIC_DEMO ? "Demo note logged." : "Message received."}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          {feedback}
        </p>
        {reference && (
          <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-muted">
            Reference {reference}
          </p>
        )}
        <div className="mt-7 flex justify-center">
          <Button
            variant="secondary"
            onClick={() => {
              setStatus("idle");
              setFeedback("");
              setReference("");
            }}
          >
            Send another note
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="border border-line bg-paper p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="contact-name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="field"
            placeholder="Aarav Mehta"
          />
        </Field>

        <Field label="Email" htmlFor="contact-email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="field"
            placeholder="you@example.com"
          />
        </Field>

        <Field label="What is it about?" htmlFor="contact-topic" error={errors.topic}>
          <select
            id="contact-topic"
            name="topic"
            value={values.topic}
            onChange={(event) => update("topic", event.target.value as ContactTopic)}
            className="field appearance-none bg-[length:14px] bg-[right_14px_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2314130f' stroke-width='1.4'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E\")",
            }}
          >
            {contactTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Order number"
          htmlFor="contact-order"
          optional
          error={errors.orderNumber}
        >
          <input
            id="contact-order"
            name="orderNumber"
            type="text"
            value={values.orderNumber}
            onChange={(event) => update("orderNumber", event.target.value)}
            aria-invalid={Boolean(errors.orderNumber)}
            aria-describedby={errors.orderNumber ? "contact-order-error" : undefined}
            className="field"
            placeholder="KAI-260112-ABC123"
          />
        </Field>
      </div>

      <Field
        label="Your message"
        htmlFor="contact-message"
        error={errors.message}
        hint={`${values.message.length}/2000`}
        className="mt-5"
      >
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="field min-h-[150px] resize-y"
          placeholder="Sizing advice, an order question, or just a hello…"
        />
      </Field>

      <div aria-live="polite" className="min-h-6">
        {status === "error" && feedback && (
          <p className="mt-3 text-[11px] leading-relaxed text-error" role="alert">
            {feedback}
          </p>
        )}
      </div>

      <div className="mt-2 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[10px] leading-relaxed text-muted">
          We reply within one business day, Monday to Saturday. Your details stay
          with the studio.
        </p>
        <Button type="submit" loading={status === "loading"} arrow>
          Send message
        </Button>
      </div>
    </form>
  );
}
