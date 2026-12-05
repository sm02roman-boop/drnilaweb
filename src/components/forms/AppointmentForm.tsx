"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Lock, Mail, Phone } from "lucide-react";
import { buttonClass, LinkButton } from "@/components/ui/Button";
import { ErrorSummary, FormField } from "@/components/forms/FormField";
import { getDictionary } from "@/data/dictionary";
import { chambers } from "@/data/doctor";
import { mailWith, telOf } from "@/lib/contact";
import { chamberSitsOn } from "@/lib/schedule";
import { isTodayOrLater, isValidBdMobile, isValidName, todayIso } from "@/lib/validation";
import type { Locale } from "@/types";

type Values = { name: string; phone: string; location: string; date: string; consent: boolean };
type Errors = Partial<Record<keyof Values, string>>;

const fieldOrder: (keyof Values)[] = ["name", "phone", "location", "date", "consent"];

export function AppointmentForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).form;
  const actions = getDictionary(locale).actions;
  const initial: Values = { name: "", phone: "", location: "", date: "", consent: false };
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);
  const [minDate, setMinDate] = useState<string>();
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLDivElement>(null);

  // Set after mount so the server-rendered date cannot disagree with the visitor's clock.
  useEffect(() => setMinDate(todayIso()), []);

  useEffect(() => {
    if (ready) success.current?.focus();
  }, [ready]);

  const validate = (v: Values): Errors => {
    const next: Errors = {};
    if (!isValidName(v.name)) next.name = t.errors.name;
    if (!isValidBdMobile(v.phone)) next.phone = t.errors.phone;
    if (!v.location) next.location = t.errors.location;
    const chosen = chambers.find((c) => c.id === v.location);
    if (!isTodayOrLater(v.date)) next.date = t.errors.date;
    else if (chosen && !chamberSitsOn(chosen, new Date(`${v.date}T00:00:00`).getDay())) next.date = t.errors.dateDay;
    if (!v.consent) next.consent = t.errors.consent;
    return next;
  };

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const blurCheck = (key: keyof Values) => {
    const found = validate(values)[key];
    setErrors((current) => ({ ...current, [key]: found }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setReady(true);
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setReady(false);
  };

  if (ready) {
    const chamber = chambers.find((c) => c.id === values.location) ?? chambers[0];
    const message = [
      t.messageIntro,
      `${t.messageName}: ${values.name.trim()}`,
      `${t.messagePhone}: ${values.phone.trim()}`,
      `${t.messageLocation}: ${chamber.name[locale]}`,
      `${t.messageDate}: ${values.date}`,
    ].join("\n");
    return (
      <div ref={success} tabIndex={-1} role="status" className="panel rounded-2xl p-6 md:p-8">
        <h3 className="text-2xl">{t.successTitle}</h3>
        <p className="mt-2">{t.successBody}</p>
        <dl className="mt-5 space-y-1 rounded-xl bg-surface p-4 text-sm">
          <div>
            <dt className="inline font-semibold text-ink">{t.messageName}: </dt>
            <dd className="inline">{values.name.trim()}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">{t.messageLocation}: </dt>
            <dd className="inline">{chamber.name[locale]}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-ink">{t.messageDate}: </dt>
            <dd className="inline">{values.date}</dd>
          </div>
        </dl>
        <a dir="ltr" href={telOf(chamber.phone)} className="mt-5 block text-2xl font-semibold text-accent underline-offset-4 hover:underline">
          {chamber.phoneDisplay}
        </a>
        <div className="mt-4 flex flex-wrap gap-3">
          <LinkButton href={telOf(chamber.phone)}>
            <Phone className="size-4" aria-hidden="true" />
            {actions.callNow}
          </LinkButton>
          <LinkButton href={mailWith(t.emailSubject, message)} variant="secondary">
            <Mail className="size-4" aria-hidden="true" />
            {t.emailRequest}
          </LinkButton>
        </div>
        <button type="button" onClick={reset} className="mt-4 min-h-11 text-sm font-semibold text-accent underline underline-offset-4">
          {t.another}
        </button>
      </div>
    );
  }

  const selected = chambers.find((c) => c.id === values.location);

  const describedBy = (id: string, hasHint = false) =>
    [hasHint ? `${id}-hint` : "", errors[id.replace("appt-", "") as keyof Values] ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  const summaryErrors = fieldOrder.flatMap((key) => {
    const message = errors[key];
    return message ? [{ id: `appt-${key}`, message }] : [];
  });

  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-5 rounded-2xl p-5 md:p-8">
      <h3 className="text-2xl">{t.title}</h3>
      <ErrorSummary title={t.errors.summary} errors={summaryErrors} summaryRef={summary} />

      <FormField id="appt-name" label={t.name} error={errors.name}>
        <input
          id="appt-name"
          className="field"
          autoComplete="name"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          onBlur={() => blurCheck("name")}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("appt-name")}
        />
      </FormField>

      <FormField id="appt-phone" label={t.phone} hint={t.phoneHint} error={errors.phone}>
        <input
          id="appt-phone"
          type="tel"
          inputMode="tel"
          className="field"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          onBlur={() => blurCheck("phone")}
          aria-required="true"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy("appt-phone", true)}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="appt-location" label={t.location} error={errors.location}>
          <select
            id="appt-location"
            className="field"
            value={values.location}
            onChange={(e) => update("location", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={describedBy("appt-location")}
          >
            <option value="">{t.locationPrompt}</option>
            {chambers.map((chamber) => (
              <option key={chamber.id} value={chamber.id}>
                {chamber.name[locale]}
              </option>
            ))}
          </select>
          {selected && <span className="mt-2 block text-sm text-muted">{selected.scheduleText[locale]}</span>}
        </FormField>

        <FormField id="appt-date" label={t.date} error={errors.date}>
          <input
            id="appt-date"
            type="date"
            className="field"
            min={minDate}
            value={values.date}
            onChange={(e) => update("date", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={describedBy("appt-date")}
          />
        </FormField>
      </div>

      <div>
        <label htmlFor="appt-consent" className="flex min-h-11 items-start gap-3 text-sm text-ink">
          <input
            id="appt-consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "appt-consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-accent"
          />
          {t.consent}
        </label>
        {errors.consent && (
          <p id="appt-consent-error" className="mt-1 text-sm font-medium text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      <button type="submit" className={buttonClass("primary", "w-full sm:w-auto")}>
        {t.submit}
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>

      <p className="flex gap-2 text-sm text-muted">
        <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {t.privacy}
      </p>
    </form>
  );
}
