import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, Lock, MessagesSquare, UserCheck } from "lucide-react";
import { CallButton, NextChamberCard, WeekSchedule } from "@/components/schedule/ScheduleParts";
import { LinkButton } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { articles } from "@/data/articles";
import { getDictionary } from "@/data/dictionary";
import { award, doctor, qualifications } from "@/data/doctor";
import { awardPhoto, galleryItems, portraitCutout } from "@/data/gallery";
import { services } from "@/data/services";
import { videos } from "@/data/videos";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { ArticleCard, BookingCta, ChamberCards, EmergencyNotice, FaqList, SectionHeading, ServiceCard, Testimonials } from "@/sections/shared";
import type { LocaleParams } from "@/types";

const whyIcons = [Lock, MessagesSquare, UserCheck];

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).home;
  return pageMetadata(locale, "", t.metaTitle, t.metaDescription);
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  const portrait = galleryItems[0];

  return (
    <>
      {/* Hero */}
      <section className="wrap grid items-center gap-10 pb-8 pt-8 md:pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-14">
        <div>
          <p className="badge">{t.home.eyebrow}</p>
          <Rich as="h1" text={t.home.headline} className="display-xl mt-4" />
          <p className="mt-5 max-w-xl text-lg">{t.home.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href={localePath(locale, "/appointments")}>
              {t.actions.book}
              <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
            <CallButton locale={locale} />
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink">
            <li className="flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-accent" aria-hidden="true" />
              {doctor.position[locale]}
            </li>
            <li className="flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-accent" aria-hidden="true" />
              {doctor.degrees}
            </li>
            <li className="flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-accent" aria-hidden="true" />
              {t.footer.bmdc} {doctor.bmdc}
            </li>
            <li className="flex items-center gap-1.5">
              <Award className="size-4 text-accent" aria-hidden="true" />
              AOFOG {t.home.awardBadge} {award.year}
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[1/1] overflow-hidden rounded-3xl bg-gradient-to-br from-[#f9dfeb] via-[#f3e9f6] to-[#d9efeb]">
            <Image src={portraitCutout} alt={portrait.alt[locale]} fill priority sizes="(min-width: 1024px) 46vw, 90vw" className="object-contain object-bottom" />
          </div>
          <NextChamberCard locale={locale} className="relative z-10 mx-3 -mt-20 sm:absolute sm:bottom-4 sm:left-4 sm:mx-0 sm:mt-0 sm:w-72" />
        </div>
      </section>

      {/* Qualifications */}
      <section aria-label={t.home.ledgerTitle} className="wrap pb-6">
        <ul className="panel grid grid-cols-2 gap-y-5 rounded-2xl p-5 lg:grid-cols-4">
          {qualifications.map((q) => (
            <li key={q.degree} className="px-2">
              <p className="text-2xl font-bold text-ink">{q.degree}</p>
              <p className="mt-0.5 text-sm leading-snug text-muted">
                {q.year} · {q.institute[locale]}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="section">
        <div className="wrap">
          <SectionHeading eyebrow={t.home.servicesEyebrow} title={t.home.servicesTitle} center />
          <div className="reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} locale={locale} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <LinkButton href={localePath(locale, "/services")} variant="secondary">
              {t.actions.allServices}
              <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Chambers */}
      <section className="section !pt-0">
        <div className="wrap">
          <SectionHeading eyebrow={t.appointments.eyebrow} title={t.home.chamberHeadline} body={t.schedule.scheduleNote} center />
          <div className="reveal mt-10">
            <WeekSchedule locale={locale} />
          </div>
          <div className="mt-5">
            <ChamberCards locale={locale} />
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section !pt-0">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading eyebrow={t.home.philosophyEyebrow} title={t.home.philosophy} body={t.home.philosophyBody} />
            <ul className="mt-7 space-y-4">
              {t.home.why.map((item, index) => {
                const Icon = whyIcons[index];
                return (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{item.title}</span>
                      <span className="block">{item.body}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <Link href={localePath(locale, "/about")} className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline">
              {t.actions.aboutDoctor}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Link href={localePath(locale, "/publications#certificate")} className="panel card-link reveal block rounded-2xl p-4">
            <Image
              src={awardPhoto.src}
              alt={awardPhoto.alt[locale]}
              width={awardPhoto.width}
              height={awardPhoto.height}
              loading="lazy"
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="w-full rounded-xl"
            />
            <span className="mt-4 block px-2 pb-2">
              <span className="badge">
                {t.home.awardEyebrow} · {award.year}
              </span>
              <span className="mt-2 block text-lg font-semibold leading-snug text-ink">{award.title}</span>
              <span className="mt-1 block">{awardPhoto.caption[locale]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Articles */}
      <section className="section !pt-0">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t.home.blogEyebrow} title={t.home.blogTitle} />
            <LinkButton href={localePath(locale, "/blog")} variant="secondary">
              {t.actions.allArticles}
            </LinkButton>
          </div>
          <div className="reveal mt-8 grid gap-5 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="section !pt-0">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t.videos.eyebrow} title={t.videos.sectionTitle} />
            <LinkButton href={localePath(locale, "/videos")} variant="secondary">
              {t.videos.viewAll}
            </LinkButton>
          </div>
          <div className="reveal mt-8">
            <VideoGrid videos={videos.slice(0, 3)} locale={locale} />
          </div>
        </div>
      </section>

      <Testimonials locale={locale} />

      {/* Questions */}
      <section className="section !pt-0">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <SectionHeading eyebrow={t.home.faqEyebrow} title={t.home.faqTitle} />
          <div className="space-y-5">
            <FaqList locale={locale} />
            <EmergencyNotice locale={locale} />
          </div>
        </div>
      </section>

      <BookingCta locale={locale} title={t.home.ctaTitle} body={t.home.ctaBody} />
    </>
  );
}
