import { notFound } from "next/navigation";
import { locales, type Locale, type Localized } from "@/types";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function resolveLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
