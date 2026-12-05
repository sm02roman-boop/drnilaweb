import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { VideoGrid } from "@/components/ui/VideoGrid";
import { getDictionary } from "@/data/dictionary";
import { videos } from "@/data/videos";
import { localePath, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { FaqList, SectionHeading } from "@/sections/shared";
import type { LocaleParams } from "@/types";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale).blog;
  return pageMetadata(locale, "/blog", t.metaTitle, t.metaDescription);
}

export default async function BlogPage({ params }: LocaleParams) {
  const locale = resolveLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageHero
        eyebrow={t.blog.eyebrow}
        title={t.blog.title}
        body={t.blog.body}
        breadcrumbs={<Breadcrumbs label={t.system.breadcrumb} items={[{ name: t.nav.home, href: localePath(locale) }, { name: t.nav.blog }]} />}
      />
      <section className="wrap py-4">
        <BlogExplorer locale={locale} />
        <p className="mt-8 text-sm text-muted">{t.blog.disclaimer}</p>
      </section>
      {videos.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title={t.blog.videosTitle} />
              <LinkButton href={localePath(locale, "/videos")} variant="secondary">
                {t.videos.viewAll}
              </LinkButton>
            </div>
            <div className="mt-8">
              <VideoGrid videos={videos.slice(0, 3)} locale={locale} />
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <SectionHeading title={t.home.faqTitle} />
          <FaqList locale={locale} />
        </div>
      </section>
    </>
  );
}
