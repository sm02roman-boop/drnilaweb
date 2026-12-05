import Link from "next/link";
import { ArrowRight, ChevronDown, Navigation, Phone, TriangleAlert } from "lucide-react";
import { CallButton } from "@/components/schedule/ScheduleParts";
import { LinkButton } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/icons";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Rich } from "@/components/ui/Rich";
import { getDictionary } from "@/data/dictionary";
import { award, chambers, testimonials } from "@/data/doctor";
import { faqs } from "@/data/faqs";
import { mapDirectionsHref, telOf } from "@/lib/contact";
import { localePath } from "@/lib/i18n";
import type { Locale, Service } from "@/types";

export { ArticleCard } from "@/sections/ArticleCard";

/** Centred section heading used across pages. */
export function SectionHeading({ eyebrow, title, body, center = false }: { eyebrow?: string; title: string; body?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="badge">{eyebrow}</p>}
      <Rich as="h2" text={title} className="display-lg mt-3" />
      {body && <p className="mt-3 text-lg">{body}</p>}
    </div>
  );
}

export function ServiceCard({ service, locale, headingLevel = "h3" }: { service: Service; locale: Locale; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link href={localePath(locale, `/services/${service.slug}`)} className="panel card-link group flex h-full flex-col rounded-2xl p-6">
      <ServiceIcon name={service.icon} />
      <Heading className="mt-4 text-lg">{service.title[locale]}</Heading>
      <p className="mt-1.5 flex-1">{service.summary[locale]}</p>
      <ArrowRight className="mt-4 size-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

export function FaqList({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-2">
      {faqs.map((faq) => (
        <details key={faq.question.en} className="panel group rounded-2xl px-5">
          <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3.5 font-medium text-ink [&::-webkit-details-marker]:hidden">
            {faq.question[locale]}
            <ChevronDown className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="pb-5">{faq.answer[locale]}</p>
        </details>
      ))}
    </div>
  );
}

export function EmergencyNotice({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).emergency;
  return (
    <aside className="flex flex-col gap-4 rounded-2xl border border-danger/30 bg-danger-soft p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <TriangleAlert className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
        <div>
          <h2 className="text-base font-semibold tracking-normal text-danger">{t.title}</h2>
          <p className="mt-1 text-ink">{t.body}</p>
        </div>
      </div>
      <a href="tel:999" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-danger px-6 font-semibold text-white hover:opacity-90">
        <Phone className="size-4" aria-hidden="true" />
        {t.cta}
      </a>
    </aside>
  );
}

/** Chamber cards, each with its hours, serial line and map. Maps load only when scrolled near. */
export function ChamberCards({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {chambers.map((chamber) => (
        <article key={chamber.id} className="panel flex flex-col rounded-2xl p-6">
          <h3 className="text-xl">{chamber.name[locale]}</h3>
          <p className="mt-1">{chamber.address[locale]}</p>
          <dl className="mt-5 space-y-3">
            <div>
              <dt className="text-sm font-semibold text-muted">{t.appointments.hours}</dt>
              <dd className="font-medium text-ink">{chamber.scheduleText[locale]}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">{t.schedule.serial}</dt>
              <dd>
                <a dir="ltr" href={telOf(chamber.phone)} className="inline-flex min-h-9 items-center text-xl font-semibold text-accent underline-offset-4 hover:underline">
                  {chamber.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-3">
            <LinkButton href={telOf(chamber.phone)}>
              <Phone className="size-4" aria-hidden="true" />
              {t.actions.call}
            </LinkButton>
            <LinkButton href={mapDirectionsHref(chamber.mapQuery)} external variant="secondary">
              <Navigation className="size-4" aria-hidden="true" />
              {t.actions.directions}
            </LinkButton>
          </div>
          <div className="mt-5">
            <MapEmbed query={chamber.mapQuery} title={`${t.appointments.mapTitle}: ${chamber.name[locale]}`} loadingLabel={t.appointments.mapLoading} />
          </div>
        </article>
      ))}
    </div>
  );
}

export function AwardCard({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="panel rounded-2xl p-6">
      <p className="badge">{award.year}</p>
      <h3 className="mt-3 text-xl">{award.title}</h3>
      <p className="mt-2">
        {t.publications.awardedBy}: {award.body}
      </p>
      <p className="mt-2 text-sm text-muted">
        {award.congress[locale]}, {award.place[locale]}, {award.dates[locale]}
      </p>
      <p className="mt-2 text-sm text-muted">{t.publications.awardNote}</p>
    </div>
  );
}

export function BookingCta({ locale, title, body }: { locale: Locale; title: string; body: string }) {
  const t = getDictionary(locale);
  return (
    <section className="wrap py-10 md:py-14">
      <div className="reveal rounded-3xl bg-gradient-to-br from-accent to-[#6d1d6e] px-6 py-12 text-center shadow-float md:px-12 md:py-16">
        <h2 className="display-lg text-white">{title.replaceAll("*", "")}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-white/90">{body}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href={localePath(locale, "/appointments")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-semibold text-accent transition-colors duration-200 hover:bg-accent-soft">
            {t.actions.book}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <CallButton locale={locale} />
        </div>
      </div>
    </section>
  );
}

/** Renders nothing until consented testimonials are added to the data file. */
export function Testimonials({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;
  if (testimonials.length === 0) return null;
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading title={t.testimonialsTitle} body={t.testimonialsNote} />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.id} className="panel rounded-2xl p-6">
              <blockquote className="text-lg text-ink">{item.quote[locale]}</blockquote>
              <p className="mt-3 text-sm text-muted">{item.attribution[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
