"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, Send, TriangleAlert } from "lucide-react";
import { profile } from "@/data/profile";

type Field = "name" | "email" | "subject" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const initial: Values = { name: "", email: "", subject: "", message: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "That email address doesn't look valid.";
  if (values.subject.trim().length < 3) errors.subject = "Please add a short subject (at least 3 characters).";
  if (values.message.trim().length < 10) errors.message = "Your message should be at least 10 characters.";
  return errors;
}

const inputClass =
  "w-full rounded-xl border bg-canvas/60 px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-subtle focus:border-accent focus:bg-surface aria-[invalid=true]:border-red-600";

export function ContactForm() {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setSubmitted(false);
    // Re-validate a field only after it has shown an error, so users get live feedback while correcting.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: validate(next)[field] }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      setSubmitted(false);
      return;
    }

    // No backend is configured: hand the message over to the visitor's email app.
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const fields: { name: Field; label: string; type?: string; autoComplete?: string }[] = [
    { name: "name", label: "Name", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "subject", label: "Subject" },
  ];

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="sketch-frame p-6 sm:p-9"
    >
      <div className="space-y-5">
        {fields.map(({ name, label, type = "text", autoComplete }) => (
          <div key={name}>
            <label htmlFor={`field-${name}`} className="mb-2 block text-sm font-semibold">
              {label}
            </label>
            <input
              id={`field-${name}`}
              name={name}
              type={type}
              autoComplete={autoComplete}
              value={values[name]}
              onChange={(e) => update(name, e.target.value)}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `error-${name}` : undefined}
              className={`${inputClass} ${errors[name] ? "border-red-600" : "border-line"}`}
            />
            {errors[name] && (
              <p id={`error-${name}`} className="mt-2 text-sm text-red-700">
                {errors[name]}
              </p>
            )}
          </div>
        ))}

        <div>
          <label htmlFor="field-message" className="mb-2 block text-sm font-semibold">
            Message
          </label>
          <textarea
            id="field-message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
            className={`${inputClass} resize-y ${errors.message ? "border-red-600" : "border-line"}`}
          />
          {errors.message && (
            <p id="error-message" className="mt-2 text-sm text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink bg-accent px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-ink hover:shadow-outline active:translate-y-0 active:shadow-none sm:w-auto"
      >
        Send via email app
        <Send aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>

      <p className="mt-4 text-xs leading-5 text-subtle">
        This site has no mail server. Submitting opens your email app with the message
        pre-filled, and nothing is sent until you press send there.
      </p>

      <div aria-live="polite" role="status" className="mt-5 empty:mt-0">
        <AnimatePresence>
          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-3 rounded-xl bg-accent-soft p-4 text-sm leading-6 text-accent"
            >
              <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0" />
              Your email app should now be open with your message ready. If nothing
              opened, write to {profile.email} directly.
            </motion.p>
          )}
          {!submitted && hasErrors && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-800"
            >
              <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
              Please fix the highlighted fields and try again.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
