import type { Metadata } from "next";
import { BookOpen, GraduationCap } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/data/dictionary";
import { publications, qualifications, trainings } from "@/data/doctor";
import { awardCertificate, awardPhoto } from "@/data/gallery";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { AwardCard, BookingCta } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).publications;
  return pageMetadata(locale, "/publications", t.metaTitle, t.metaDescription);
}

export default async function PublicationsPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  const postgraduate = qualifications.filter((q) => q.degree !== "MBBS");
  return (
    <>
      <PageHero
        eyebrow={t.publications.eyebrow}
        title={t.publications.title}
        body={t.publications.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.publications }]} />}
      />
      <section className="wrap grid gap-6 py-4 lg:grid-cols-2">
        <div className="space-y-5">
          <h2 className="display-md">{t.publications.awardsTitle}</h2>
          <AwardCard locale={locale} />
          <h2 className="display-md pt-3">{t.publications.publicationsTitle}</h2>
          <ul className="space-y-3">
            {publications.map((publication) => (
              <li key={publication.id} className="panel flex gap-4 rounded-2xl p-6">
                <BookOpen className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">{publication.journal}</p>
                  <p className="mt-0.5">
                    {publication.year}, {publication.reference}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{publication.role[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div id="certificate" className="scroll-mt-28">
          <GalleryGrid locale={locale} items={[awardPhoto, awardCertificate]} />
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <div className="panel rounded-2xl p-6">
            <h2 className="text-xl">{t.publications.qualificationsTitle}</h2>
            <ul className="mt-4 space-y-4">
              {postgraduate.map((q) => (
                <li key={q.degree} className="flex items-baseline justify-between gap-4">
                  <span>
                    <span className="block font-semibold text-ink">{q.degree}</span>
                    <span className="block text-sm">{q.institute[locale]}</span>
                  </span>
                  <span className="font-semibold text-accent">{q.year}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel rounded-2xl p-6">
            <h2 className="text-xl">{t.publications.trainingTitle}</h2>
            <ul className="mt-4 space-y-3">
              {trainings.map((item) => (
                <li key={item.en} className="flex gap-2.5 text-ink">
                  <GraduationCap className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {item[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <BookingCta locale={locale} title={t.home.ctaTitle} body={t.home.ctaBody} />
    </>
  );
}
