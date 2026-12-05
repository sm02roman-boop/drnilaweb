import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { TodayChamber } from "@/components/schedule/ScheduleParts";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { getDictionary } from "@/data/dictionary";
import { chambers, contact, socialLinks } from "@/data/doctor";
import { mailHref, telOf } from "@/lib/contact";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { ChamberCards, EmergencyNotice, Testimonials } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).contact;
  return pageMetadata(locale, "/contact", t.metaTitle, t.metaDescription);
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  const channels = [
    ...chambers.map((chamber) => ({ icon: <Phone className="size-5" aria-hidden="true" />, title: chamber.shortName[locale], value: chamber.phoneDisplay, href: telOf(chamber.phone), external: false, ltr: true })),
    { icon: <Mail className="size-5" aria-hidden="true" />, title: t.contact.emailTitle, value: contact.email, href: mailHref, external: false, ltr: true },
  ];
  return (
    <>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        body={t.contact.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.contact }]} />}
      >
        <TodayChamber locale={locale} className="mt-4 text-lg" />
      </PageHero>
      <section className="wrap py-4">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel) => (
            <li key={channel.title}>
              <a
                href={channel.href}
                {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="panel card-link flex h-full flex-col rounded-2xl p-5"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">{channel.icon}</span>
                <span className="mt-4 text-sm font-medium text-muted">{channel.title}</span>
                <span dir={channel.ltr ? "ltr" : undefined} className="mt-0.5 break-all font-semibold text-ink">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {socialLinks.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5">
          <EmergencyNotice locale={locale} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ChamberCards locale={locale} />
        </div>
      </section>
      <section className="section !pt-0">
        <div className="wrap max-w-3xl">
          <EnquiryForm locale={locale} />
        </div>
      </section>
      <Testimonials locale={locale} />
    </>
  );
}
