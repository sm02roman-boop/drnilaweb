"use client";

import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { ErrorSummary, FormField } from "@/components/forms/FormField";
import { getDictionary } from "@/data/dictionary";
import { contact } from "@/data/doctor";
import { isValidEmail, isValidName } from "@/lib/validation";
import type { Locale } from "@/types";

type Values = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

export function EnquiryForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const summary = useRef<HTMLDivElement>(null);

  const update = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setSent(false);
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found: Errors = {};
    if (!isValidName(values.name)) found.name = t.errors.name;
    if (!isValidEmail(values.email)) found.email = t.errors.email;
    if (values.message.trim().length < 5) found.message = t.errors.message;
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(t.enquirySubject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const summaryErrors = (["name", "email", "message"] as const).flatMap((key) => {
    const message = errors[key];
    return message ? [{ id: `enquiry-${key}`, message }] : [];
  });

  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-5 rounded-2xl p-5 md:p-8">
      <div>
        <h2 className="text-2xl">{t.enquiryTitle}</h2>
        <p className="mt-1 text-sm text-muted">{t.enquiryBody}</p>
      </div>
      <ErrorSummary title={t.errors.summary} errors={summaryErrors} summaryRef={summary} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="enquiry-name" label={t.enquiryName} error={errors.name}>
          <input
            id="enquiry-name"
            className="field"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
          />
        </FormField>
        <FormField id="enquiry-email" label={t.enquiryEmail} error={errors.email}>
          <input
            id="enquiry-email"
            type="email"
            className="field"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          />
        </FormField>
      </div>

      <FormField id="enquiry-message" label={t.enquiryMessage} error={errors.message}>
        <textarea
          id="enquiry-message"
          rows={5}
          className="field"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
        />
      </FormField>

      <button type="submit" className={buttonClass("primary", "w-full sm:w-auto")}>
        <Send className="size-4" aria-hidden="true" />
        {t.enquirySend}
      </button>
      {sent && (
        <p role="status" className="rounded-2xl bg-surface p-3 text-sm text-ink">
          {t.enquirySent}
        </p>
      )}
    </form>
  );
}
