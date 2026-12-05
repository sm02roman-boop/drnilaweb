import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { chambers, contact, doctor, socialLinks } from "@/data/doctor";
import { services } from "@/data/services";
import { mailHref, telOf } from "@/lib/contact";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const linkClass = "inline-flex min-h-9 items-center underline-offset-4 hover:text-accent hover:underline";
  const explore = [
    { href: "/about", label: t.nav.about },
    { href: "/appointments", label: t.nav.appointments },
    { href: "/blog", label: t.nav.blog },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/videos", label: t.nav.videos },
    { href: "/publications", label: t.nav.publications },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="mt-6 border-t border-hairline bg-white/70 pb-20 md:pb-0">
      <div className="wrap grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1fr_1.4fr]">
        <div>
          <Image src="/images/logo.png" alt={doctor.name[locale]} width={479} height={216} loading="lazy" className="h-16 w-auto" />
          <p className="mt-4 max-w-xs">{t.footer.tagline}</p>
          <p className="mt-3 text-sm text-muted">
            {doctor.degrees}
            <br />
            {doctor.position[locale]}
            <br />
            {t.footer.bmdc} {doctor.bmdc}
          </p>
        </div>

        <nav aria-label={t.footer.explore}>
          <h2 className="text-sm font-semibold tracking-normal">{t.footer.explore}</h2>
          <ul className="mt-2">
            {explore.map((link) => (
              <li key={link.href}>
                <Link href={localePath(locale, link.href)} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.services}>
          <h2 className="text-sm font-semibold tracking-normal">{t.footer.services}</h2>
          <ul className="mt-2">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={localePath(locale, `/services/${service.slug}`)} className={`${linkClass} py-1 leading-snug`}>
                  {service.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-normal">{t.footer.reach}</h2>
          <ul className="mt-3 space-y-3">
            {chambers.map((chamber) => (
              <li key={chamber.id}>
                <span className="block font-medium text-ink">{chamber.name[locale]}</span>
                <span className="block text-sm">{chamber.address[locale]}</span>
                <a dir="ltr" href={telOf(chamber.phone)} className={`${linkClass} gap-2`}>
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  {chamber.phoneDisplay}
                </a>
              </li>
            ))}
            <li>
              <a href={mailHref} className={`${linkClass} gap-2 break-all`}>
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
          </ul>
          {socialLinks.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-4">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="wrap space-y-2 py-6 text-sm text-muted">
          <p>
            <strong className="font-semibold text-ink">{t.footer.disclaimerTitle}: </strong>
            {t.footer.disclaimer}
          </p>
          <p>
            <strong className="font-semibold text-ink">{t.emergency.title}: </strong>
            {t.emergency.body}
          </p>
          <p className="pt-2">
            © {new Date().getFullYear()} {doctor.name[locale]}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
