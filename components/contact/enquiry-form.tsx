"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/button-link";
import { Alert, ArrowRight, Check, Spinner } from "@/components/ui/icons";
import { enquiryForm as copy } from "@/content/contact";
import {
  MESSAGE_MAX,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/send-enquiry";
import { SuccessDialog } from "./success-dialog";

type Status = "idle" | "sending" | "sent" | "failed";

const EMPTY: Enquiry = { name: "", email: "", company: "", services: [], message: "", website: "" };
/** Visual order, used to focus the first field that needs attention. */
const FIELD_ORDER: EnquiryField[] = ["name", "email", "message"];
/** How long the confirmation stays up before the form comes back, empty. */
const SUCCESS_DISMISS_MS = 2000;

// Focus shows as a heavier border instead of an outline ring: the extra 1px
// is an inset shadow, so the field never shifts. `outline-hidden` keeps a
// transparent outline for Windows high-contrast mode.
const fieldClass =
  "mt-2 block w-full rounded-sm border border-field bg-white px-4 py-3.5 text-base text-fg placeholder:text-fg-muted outline-hidden " +
  "transition-[border-color,box-shadow] duration-(--duration-base) ease-out-expo " +
  "hover:border-fg focus:border-fg focus:shadow-[inset_0_0_0_1px_var(--fg)] " +
  "aria-invalid:border-danger aria-invalid:focus:shadow-[inset_0_0_0_1px_var(--danger)]";

/**
 * Contact form. Validation runs on submit, then live as the visitor fixes
 * fields. Sending goes through `sendEnquiry`, the single integration point.
 */
export function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const fields = useRef<Partial<Record<EnquiryField, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  function update<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) setErrors(validateEnquiry(next, copy.errors));
  }

  function toggleService(name: string) {
    const chosen = values.services;
    update("services", chosen.includes(name) ? chosen.filter((s) => s !== name) : [...chosen, name]);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (values.website) return setStatus("sent"); // honeypot filled: quietly drop

    const found = validateEnquiry(values, copy.errors);
    setAttempted(true);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) return fields.current[firstInvalid]?.focus();

    setStatus("sending");
    try {
      await sendEnquiry(values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  function startOver() {
    setValues(EMPTY);
    setErrors({});
    setAttempted(false);
    setStatus("idle");
    requestAnimationFrame(() => fields.current.name?.focus());
  }

  const sending = status === "sending";
  const firstName = values.name.trim().split(/\s+/)[0] || "there";

  return (
    <>
      <form noValidate onSubmit={onSubmit} aria-busy={sending} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <Field id="name" label={copy.fields.name.label} error={errors.name}>
          {(describedBy) => (
            <input
              id="name"
              ref={(el) => {
                fields.current.name = el;
              }}
              type="text"
              required
              autoComplete={copy.fields.name.autoComplete}
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy}
              className={fieldClass}
            />
          )}
        </Field>

        <Field id="email" label={copy.fields.email.label} error={errors.email}>
          {(describedBy) => (
            <input
              id="email"
              ref={(el) => {
                fields.current.email = el;
              }}
              type="email"
              inputMode="email"
              required
              autoComplete={copy.fields.email.autoComplete}
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy}
              className={fieldClass}
            />
          )}
        </Field>

        <Field id="company" label={copy.fields.company.label} hint={copy.fields.company.hint} className="sm:col-span-2">
          {(describedBy) => (
            <input
              id="company"
              type="text"
              autoComplete={copy.fields.company.autoComplete}
              value={values.company}
              onChange={(e) => update("company", e.target.value)}
              aria-describedby={describedBy}
              className={fieldClass}
            />
          )}
        </Field>

        <fieldset className="sm:col-span-2" aria-describedby="services-hint">
          <legend className="text-[0.9375rem] font-medium">{copy.fields.services.label}</legend>
          <p id="services-hint" className="mt-1 text-sm text-fg-muted">
            {copy.fields.services.hint}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {copy.serviceOptions.map((option) => (
              <label
                key={option}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-field bg-white px-4 py-2 text-[0.9375rem] transition-[background-color,border-color,color,box-shadow] duration-(--duration-base) ease-out-expo select-none hover:border-fg has-checked:border-ink has-checked:bg-ink has-checked:text-ivory has-focus-visible:border-fg has-focus-visible:shadow-[inset_0_0_0_1px_var(--fg)] has-checked:has-focus-visible:shadow-[inset_0_0_0_2px_var(--color-citron)]"
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={values.services.includes(option)}
                  onChange={() => toggleService(option)}
                />
                <Check className="hidden size-3.5 text-citron group-has-checked:block" />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <Field
          id="message"
          label={copy.fields.message.label}
          error={errors.message}
          className="sm:col-span-2"
          aside={
            <span
              aria-hidden="true"
              className={`font-mono text-xs ${values.message.length > MESSAGE_MAX ? "text-danger" : "text-fg-muted"}`}
            >
              {values.message.length.toLocaleString("en")} / {MESSAGE_MAX.toLocaleString("en")}
            </span>
          }
        >
          {(describedBy) => (
            <textarea
              id="message"
              ref={(el) => {
                fields.current.message = el;
              }}
              required
              rows={6}
              placeholder={copy.fields.message.placeholder}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={describedBy}
              className={`${fieldClass} min-h-40 resize-y leading-relaxed`}
            />
          )}
        </Field>

        {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>

        {status === "failed" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-sm border border-danger/40 bg-danger/5 px-4 py-3 text-[0.9375rem] text-danger sm:col-span-2"
          >
            <Alert className="mt-0.5 size-4" />
            <p>{copy.failed}</p>
          </div>
        )}

        <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" disabled={sending} aria-describedby="privacy-note" className={buttonClass("primary")}>
            <span>{sending ? copy.submitting : copy.submit}</span>
            {sending ? (
              <Spinner className="size-4" />
            ) : (
              <ArrowRight className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-1" />
            )}
          </button>
          <p id="privacy-note" className="text-sm text-fg-muted">
            {copy.privacyNote}{" "}
            <Link href={copy.privacyLink.href} className="text-fg underline underline-offset-2 hover:no-underline">
              {copy.privacyLink.label}
            </Link>
          </p>
        </div>

        {/* Announces progress to screen readers; present from the start so changes are read. */}
        <p role="status" className="sr-only">
          {sending ? copy.submitting : ""}
        </p>
      </form>

      {/* Confirmation over the page; when it closes, the form is reset for a new message. */}
      <SuccessDialog
        open={status === "sent"}
        title={copy.success.title(firstName)}
        body={copy.success.body(values.email.trim() || "your email")}
        closeLabel={copy.success.close}
        dismissAfterMs={SUCCESS_DISMISS_MS}
        onClose={startOver}
      />
    </>
  );
}

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  /** Extra content on the label row, e.g. a character counter. */
  aside?: ReactNode;
  className?: string;
  /** Receives the ids the control should list in aria-describedby. */
  children: (describedBy: string | undefined) => ReactNode;
};

function Field({ id, label, hint, error, aside, className = "", children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[0.9375rem] font-medium">
          {label}
        </label>
        {hint && (
          <span id={hintId} className="text-sm text-fg-muted">
            {hint}
          </span>
        )}
        {aside}
      </div>
      {children(describedBy)}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-2 text-sm text-danger">
          <Alert className="mt-0.5 size-4" />
          {error}
        </p>
      )}
    </div>
  );
}
