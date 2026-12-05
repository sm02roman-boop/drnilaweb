"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { getDictionary } from "@/data/dictionary";
import { doctor } from "@/data/doctor";
import { localePath } from "@/lib/i18n";
import { CallButton } from "@/components/schedule/ScheduleParts";
import type { Locale } from "@/types";

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(open);

  const links = [
    { href: "", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/appointments", label: t.nav.appointments },
    { href: "/blog", label: t.nav.blog },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/videos", label: t.nav.videos },
    { href: "/publications", label: t.nav.publications },
    { href: "/contact", label: t.nav.contact },
  ];

  const hrefFor = (target: Locale) => pathname.replace(/^\/(en|bn)/, `/${target}`);

  const isActive = (href: string) => {
    const full = localePath(locale, href);
    return href === "" ? pathname === full : pathname === full || pathname.startsWith(`${full}/`);
  };

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const trigger = menuButton.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const languageLink = (
    <div role="group" aria-label={t.nav.languageLabel} className="flex shrink-0 rounded-full bg-surface p-0.5 text-xs font-bold">
      {(["bn", "en"] as const).map((target) => (
        <Link
          key={target}
          href={hrefFor(target)}
          hrefLang={target}
          lang={target}
          aria-current={target === locale ? "true" : undefined}
          aria-label={target === "bn" ? "বাংলা" : "English"}
          className={`inline-flex size-11 items-center justify-center rounded-full transition-colors duration-150 ${
            target === locale ? "bg-accent text-on-accent shadow-soft" : "text-ink hover:text-accent"
          }`}
        >
          {target === "bn" ? "BN" : "EN"}
        </Link>
      ))}
    </div>
  );

  const barLinks = links.filter((link) => ["/about", "/services", "/appointments", "/blog", "/videos", "/contact"].includes(link.href));

  return (
    <header className="sticky top-3 z-40 px-3 pt-3 md:px-4">
      <div className="glass mx-auto flex h-16 max-w-[74rem] items-center justify-between gap-4 rounded-full px-4 md:px-5">
        <Link href={localePath(locale)} aria-label={doctor.name[locale]} className="shrink-0">
          <Image src="/images/logo.png" alt="" width={479} height={216} priority className="h-9 w-auto sm:h-11" />
        </Link>

        <nav aria-label={t.nav.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {barLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={localePath(locale, link.href)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors duration-150 hover:bg-accent-soft hover:text-accent ${
                    isActive(link.href) ? "bg-accent-soft text-accent" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          {languageLink}
          <div className="ml-1 hidden lg:block">
            <LinkButton href={localePath(locale, "/appointments")} className="!min-h-10 whitespace-nowrap !px-5">
              {t.actions.book}
            </LinkButton>
          </div>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-accent-soft lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t.nav.main} className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-dvh w-full bg-ink/40"
          />
          <div className="fade-in absolute inset-y-0 right-0 flex h-dvh w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white p-5 shadow-float">
            <div className="flex justify-end">
              <button
                ref={closeButton}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.close}
                className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-accent-soft"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label={t.nav.main} className="mt-2 flex-1">
              <ul>
                {links.map((link) => (
                  <li key={link.href} className="border-b border-hairline">
                    <Link
                      href={localePath(locale, link.href)}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`flex min-h-13 items-center text-lg font-medium ${
                        isActive(link.href) ? "text-accent" : "text-ink"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 grid gap-3">
              <LinkButton href={localePath(locale, "/appointments")} onClick={() => setOpen(false)}>
                {t.actions.book}
              </LinkButton>
              <CallButton locale={locale} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
