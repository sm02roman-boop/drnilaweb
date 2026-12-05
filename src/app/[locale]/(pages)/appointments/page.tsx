import type { Metadata } from "next";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { TodayChamber, WeekSchedule } from "@/components/schedule/ScheduleParts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/data/dictionary";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { ChamberCards, EmergencyNotice, SectionHeading } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).appointments;
  return pageMetadata(locale, "/appointments", t.metaTitle, t.metaDescription);
}

export default async function AppointmentsPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageHero
        eyebrow={t.appointments.eyebrow}
        title={t.appointments.title}
        body={t.appointments.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.appointments }]} />}
      >
        <TodayChamber locale={locale} className="mt-4 text-lg" />
      </PageHero>

      <section className="wrap py-4">
        <h2 className="mb-4 text-xl">{t.schedule.weekTitle}</h2>
        <WeekSchedule locale={locale} />
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading title={t.home.chamberHeadline} body={t.schedule.scheduleNote} />
          <div className="mt-8">
            <ChamberCards locale={locale} />
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div className="space-y-6">
            <div>
              <h2 className="display-md">{t.appointments.howTitle}</h2>
              <ol className="mt-5 space-y-4">
                {t.appointments.how.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-ink">
                    <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                      {(index + 1).toLocaleString(locale === "bn" ? "bn-BD" : "en-GB")}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <EmergencyNotice locale={locale} />
          </div>
          <div id="request" className="scroll-mt-28">
            <AppointmentForm locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
