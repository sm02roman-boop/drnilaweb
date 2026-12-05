import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { NextChamberCard } from "@/components/schedule/ScheduleParts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/data/dictionary";
import { getService, services } from "@/data/services";
import { localePath, resolveLocale } from "@/lib/i18n";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { EmergencyNotice, SectionHeading, ServiceCard } from "@/sections/shared";
import { locales } from "@/types";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(locale, `/services/${slug}`, service.title[locale], service.summary[locale]);
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const service = getService(slug);
  if (!service) notFound();
  const t = getDictionary(locale);
  const index = services.indexOf(service);
  const related = [1, 2, 3].map((step) => services[(index + step) % services.length]);

  return (
    <>
      <JsonLd data={serviceSchema(service, locale)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: t.nav.home, path: localePath(locale) },
          { name: t.nav.services, path: localePath(locale, "/services") },
          { name: service.title[locale], path: localePath(locale, `/services/${slug}`) },
        ])}
      />
      <PageHero
        eyebrow={t.services.eyebrow}
        title={service.title[locale]}
        body={service.summary[locale]}
        breadcrumbs={
          <Breadcrumbs
            label={t.system.breadcrumb}
            items={[
              { name: t.nav.home, href: localePath(locale) },
              { name: t.nav.services, href: localePath(locale, "/services") },
              { name: service.title[locale] },
            ]}
          />
        }
      />

      <section className="wrap grid gap-6 py-4 lg:grid-cols-[1.7fr_1fr] lg:gap-8">
        <div className="space-y-5">
          <div className="panel rounded-2xl p-6">
            <p className="text-lg leading-relaxed text-ink">{service.about[locale]}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="panel rounded-2xl p-6">
              <h2 className="text-xl">{t.services.whenToSeek}</h2>
              <ul className="mt-4 space-y-3">
                {service.whenToSeek[locale].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CircleAlert className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel rounded-2xl p-6">
              <h2 className="text-xl">{t.services.whatToExpect}</h2>
              <ul className="mt-4 space-y-3">
                {service.whatToExpect[locale].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-sm text-muted">{t.services.infoNote}</p>
          <EmergencyNotice locale={locale} />
        </div>
        <aside className="h-fit space-y-4 lg:sticky lg:top-28">
          <NextChamberCard locale={locale} />
          <div className="panel rounded-2xl p-5">
            <h2 className="text-lg">{t.services.ctaTitle.replaceAll("*", "")}</h2>
            <p className="mt-1.5 text-sm">{t.services.ctaBody}</p>
            <LinkButton href={localePath(locale, "/appointments")} variant="secondary" className="mt-3 w-full">
              {t.actions.book}
            </LinkButton>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading title={t.services.related} />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
