import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/data/dictionary";
import { award, publications, trainings } from "@/data/doctor";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).gallery;
  return pageMetadata(locale, "/gallery", t.metaTitle, t.metaDescription);
}

export default async function GalleryPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  const activities = [
    `${award.title}, ${award.year}`,
    ...publications.map((p) => `${p.role[locale]}: ${p.journal}, ${p.year}`),
    ...trainings.map((item) => item[locale]),
  ];
  return (
    <>
      <PageHero
        eyebrow={t.gallery.eyebrow}
        title={t.gallery.title}
        body={t.gallery.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.gallery }]} />}
      />
      <section className="wrap grid items-start gap-8 py-4 lg:grid-cols-[1.4fr_1fr]">
        <GalleryGrid locale={locale} />
        <div className="panel rounded-2xl p-6">
          <h2 className="text-xl">{t.gallery.activitiesTitle}</h2>
          <ul className="mt-4 space-y-3">
            {activities.map((text) => (
              <li key={text} className="flex gap-2.5 text-ink">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap pt-8">
        <Link href={localePath(locale, "/videos")} className="panel card-link flex items-center justify-between gap-4 rounded-2xl p-5">
          <span className="flex items-center gap-3 font-semibold text-ink">
            <PlayCircle className="size-6 text-accent" aria-hidden="true" />
            {t.videos.metaTitle}
          </span>
          <ArrowRight className="size-5 text-accent" aria-hidden="true" />
        </Link>
      </section>
      <div className="h-10 md:h-16" />
    </>
  );
}
