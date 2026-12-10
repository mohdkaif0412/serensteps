"use client";

import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Check, AlertCircle } from "lucide-react";
import Link from "next/link";
import {
  contactSchema,
  CONCERN_OPTIONS,
  type ContactInput,
} from "@/lib/validation";
import { submitContact } from "@/actions/contact";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";

// Inputs read as wells pressed into the paper: a slightly warmer fill than the
// cream sheet they sit on, lifting to cream on focus.
//
// `border-field` gives the control a 3.3:1 boundary against its own fill, and
// `text-hint` keeps placeholders at 4.6:1 — both were below AA before. The
// focus outline is left to the global `:focus-visible` rule rather than being
// swapped for a translucent ring, which never reached 3:1 on this fill.
const fieldStyles =
  "min-h-12 w-full rounded-[0.6rem] border border-field bg-paper px-4 py-3 text-[1.02rem] text-forest placeholder:text-hint shadow-[inset_0_1px_2px_rgba(60,40,20,0.05)] transition-colors duration-200 focus:border-forest focus:bg-cream aria-[invalid=true]:border-red-700";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactInput) {
    setServerError(null);
    try {
      const result = await submitContact(data);
      if (result.ok) {
        setSubmitted(true);
        reset();
      } else {
        setServerError(
          result.error ??
            "Something went wrong sending your message. Please try again.",
        );
      }
    } catch {
      setServerError(
        "Something went wrong sending your message. Please try again, or email us directly.",
      );
    }
  }

  if (submitted) {
    return (
      <div className="py-6" role="status">
        <Check className="size-9 text-ember" strokeWidth={1.6} aria-hidden="true" />
        <h3 className="mt-4 font-display text-[1.9rem] leading-tight text-forest">
          Thank you for reaching out.
        </h3>
        <p className="mt-3 max-w-[46ch] text-[1.05rem] leading-relaxed text-muted">
          Your message is on its way. We&rsquo;ll get back to you soon — usually
          within a couple of working days. Take a deep breath; you&rsquo;ve taken a
          good first step.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex min-h-11 items-center font-semibold text-ember underline decoration-ember/40 underline-offset-4 hover:decoration-ember"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            className={fieldStyles}
            autoComplete="name"
            placeholder="Jordan"
            {...invalid(errors.name, "name")}
            {...register("name")}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            className={fieldStyles}
            autoComplete="email"
            placeholder="you@example.com"
            {...invalid(errors.email, "email")}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Phone (optional)"
          htmlFor="phone"
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            className={fieldStyles}
            autoComplete="tel"
            placeholder="10-digit mobile number"
            {...invalid(errors.phone, "phone")}
            {...register("phone")}
          />
        </Field>
        <Field
          label="What's this about?"
          htmlFor="concern"
          error={errors.concern?.message}
        >
          <Controller
            name="concern"
            control={control}
            render={({ field }) => (
              <Select
                id="concern"
                options={CONCERN_OPTIONS}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder="Choose one…"
                invalid={Boolean(errors.concern)}
                describedBy={errors.concern ? "concern-error" : undefined}
                buttonClassName={fieldStyles}
              />
            )}
          />
        </Field>
      </div>

      <Field label="How can we help?" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          className={cn(fieldStyles, "min-h-[140px] resize-y")}
          placeholder="Share as much or as little as you feel comfortable with…"
          {...invalid(errors.message, "message")}
          {...register("message")}
        />
      </Field>

      {serverError && (
        <p className="flex items-center gap-2 text-[0.95rem] text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {serverError}
        </p>
      )}

      <div className="flex flex-col items-start gap-4 border-t border-forest/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember px-8 py-3 font-semibold text-paper shadow-paper transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ember-hover hover:shadow-lift active:translate-y-0 active:scale-[0.985] disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </button>
        <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-muted">
          We&rsquo;ll only use your details to reply. See our{" "}
          <Link href="/privacy" className="text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest">
            privacy note
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

/** Ties a field to its error message, so the message is read with the field. */
function invalid(error: unknown, id: string) {
  return error
    ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` }
    : {};
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-base font-semibold text-forest">
        {label}
      </label>
      {children}
      {error && (
        <span
          id={`${htmlFor}-error`}
          className="mt-1.5 block text-[0.95rem] text-red-700"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}
