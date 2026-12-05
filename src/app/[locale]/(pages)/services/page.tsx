import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/data/dictionary";
import { services } from "@/data/services";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { BookingCta, ServiceCard } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).services;
  return pageMetadata(locale, "/services", t.metaTitle, t.metaDescription);
}

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageHero
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        body={t.services.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.services }]} />}
      />
      <section className="wrap py-6 md:py-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} locale={locale} headingLevel="h2" />
          ))}
        </div>
      </section>
      <BookingCta locale={locale} title={t.home.ctaTitle} body={t.home.ctaBody} />
    </>
  );
}
