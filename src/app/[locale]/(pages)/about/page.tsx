import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, GraduationCap } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Rich } from "@/components/ui/Rich";
import { getDictionary } from "@/data/dictionary";
import { affiliations, doctor, qualifications, trainings } from "@/data/doctor";
import { galleryItems, portraitCutout } from "@/data/gallery";
import { services } from "@/data/services";
import { localePath, resolveLocale } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { AwardCard, BookingCta, SectionHeading, ServiceCard } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).about;
  return pageMetadata(locale, "/about", t.metaTitle, t.metaDescription);
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  const portrait = galleryItems[0];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: t.nav.home, path: localePath(locale) }, { name: t.nav.about, path: localePath(locale, "/about") }])} />
      <section className="wrap grid items-center gap-10 pb-8 pt-8 md:pt-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.about }]} />
          <p className="badge mt-4">{t.about.eyebrow}</p>
          <Rich as="h1" text={t.about.title} className="display-xl mt-4" />
          <p className="mt-5 text-lg">{t.about.body}</p>
          <p className="mt-5 text-xl font-semibold text-ink">{doctor.name[locale]}</p>
          <p className="font-medium text-accent">{doctor.degrees}</p>
          <p className="font-medium text-ink">{doctor.position[locale]}</p>
          <p className="text-sm text-muted">{doctor.designation[locale]}</p>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-[#f9dfeb] via-[#f3e9f6] to-[#d9efeb] lg:max-w-none">
          <Image src={portraitCutout} alt={portrait.alt[locale]} fill priority sizes="(min-width: 1024px) 42vw, 90vw" className="object-contain object-bottom" />
        </div>
      </section>

      <section className="wrap py-6">
        <div className="panel rounded-2xl p-6 md:p-8">
          <h2 className="badge">{t.about.missionTitle}</h2>
          <p className="display-md mt-3 font-medium leading-snug text-ink">{t.about.mission}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="panel rounded-2xl p-6 md:p-8">
            <h2 className="display-md">{t.about.educationTitle}</h2>
            <ol className="mt-6 border-l-2 border-hairline">
              {qualifications.map((q) => (
                <li key={q.degree} className="relative pb-6 pl-6 last:pb-0">
                  <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent" aria-hidden="true" />
                  <p className="text-sm font-semibold text-accent">{q.year}</p>
                  <h3 className="mt-0.5 text-lg">{q.degree}</h3>
                  <p className="font-medium text-ink">{q.title[locale]}</p>
                  <p className="text-sm text-muted">{q.institute[locale]}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-5">
            <AwardCard locale={locale} />
            <div className="panel rounded-2xl p-6">
              <h2 className="text-xl">{t.about.trainingTitle}</h2>
              <ul className="mt-4 space-y-3">
                {trainings.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <GraduationCap className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {item[locale]}
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel rounded-2xl p-6">
              <h2 className="text-xl">{t.about.affiliationsTitle}</h2>
              <ul className="mt-4 space-y-3">
                {affiliations.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <BadgeCheck className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {item[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <SectionHeading title={t.about.expertiseTitle} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <BookingCta locale={locale} title={t.home.ctaTitle} body={t.home.ctaBody} />
    </>
  );
}
