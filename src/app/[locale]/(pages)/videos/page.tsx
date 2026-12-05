import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { getDictionary } from "@/data/dictionary";
import { videos } from "@/data/videos";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { BookingCta } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).videos;
  return {
    ...pageMetadata(locale, "/videos", t.metaTitle, t.metaDescription),
    // Keep the page out of search results until it has videos in it.
    ...(videos.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function VideosPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageHero
        eyebrow={t.videos.eyebrow}
        title={t.videos.title}
        body={t.videos.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.videos }]} />}
      />
      <section className="wrap py-4">
        {videos.length > 0 ? (
          <VideoGrid videos={videos} locale={locale} />
        ) : (
          <div className="panel rounded-2xl px-6 py-14 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <PlayCircle className="size-7" aria-hidden="true" />
            </span>
            <h2 className="display-md mt-4">{t.videos.emptyTitle}</h2>
            <p className="mx-auto mt-2 max-w-md">{t.videos.emptyBody}</p>
            <Link href={localePath(locale, "/blog")} className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline">
              {t.actions.allArticles}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
      <BookingCta locale={locale} title={t.home.ctaTitle} body={t.home.ctaBody} />
    </>
  );
}
