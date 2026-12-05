import type { Metadata } from "next";
import { locales, type Locale } from "@/types";
import { doctor } from "@/data/doctor";
import { localePath } from "./i18n";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://drtahminasultananila.com").replace(/\/$/, "");

const OG_IMAGE = "/images/og-dr-nila.jpg";

/** Builds per-page metadata with canonical and hreflang links. `path` excludes the locale prefix. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l === "en" ? "en-BD" : "bn-BD", localePath(l, path)])),
        "x-default": localePath("en", path),
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: doctor.name[locale],
      locale: locale === "bn" ? "bn_BD" : "en_GB",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: doctor.name[locale] }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
