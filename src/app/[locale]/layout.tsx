import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Figtree, Hind_Siliguri } from "next/font/google";
import { DevTools } from "@/components/layout/DevTools";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDictionary } from "@/data/dictionary";
import { doctor } from "@/data/doctor";
import { resolveLocale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { physicianSchema } from "@/lib/schema";
import { locales, type LocaleParams } from "@/types";
import "@/styles/globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const hindSiliguri = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600"], variable: "--font-hind-siliguri", display: "swap", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#fbfafc" };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return {
    metadataBase: new URL(siteUrl),
    icons: { icon: { url: "/icon.svg", type: "image/svg+xml" } },
    title: { default: doctor.name[locale], template: `%s | ${doctor.name[locale]}` },
    description: getDictionary(locale).home.metaDescription,
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <html
      lang={locale}
      className={`${figtree.variable} ${hindSiliguri.variable}`}
    >
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:text-ink">
          {t.skip}
        </a>
        <JsonLd data={physicianSchema(locale)} />
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <MobileActionBar locale={locale} />
        <DevTools />
      </body>
    </html>
  );
}
