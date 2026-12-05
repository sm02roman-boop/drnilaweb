import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { CallButton } from "@/components/schedule/ScheduleParts";
import { Rich } from "@/components/ui/Rich";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { articles, getArticle } from "@/data/articles";
import { getDictionary } from "@/data/dictionary";
import { formatDate, localePath, resolveLocale } from "@/lib/i18n";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import { ArticleCard } from "@/sections/shared";
import { locales } from "@/types";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((article) => ({ locale, slug: article.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata(locale, `/blog/${slug}`, article.title[locale], article.excerpt[locale]);
}

export default async function ArticlePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const article = getArticle(slug);
  if (!article) notFound();
  const t = getDictionary(locale);
  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(article, locale)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: t.nav.home, path: localePath(locale) },
          { name: t.nav.blog, path: localePath(locale, "/blog") },
          { name: article.title[locale], path: localePath(locale, `/blog/${slug}`) },
        ])}
      />
      <article>
        <header className="wrap max-w-3xl pt-8 md:pt-12">
          <div className="pb-2">
            <Breadcrumbs
              label={t.system.breadcrumb}
              items={[
                { name: t.nav.home, href: localePath(locale) },
                { name: t.nav.blog, href: localePath(locale, "/blog") },
                { name: t.categories[article.category] },
              ]}
            />
            <Rich as="h1" text={article.title[locale]} className="display-xl mt-5" />
            <p className="mt-5 text-lg">{article.excerpt[locale]}</p>
            <p className="mt-5 flex items-center gap-1.5 text-sm text-muted">
              <CalendarDays className="size-4" aria-hidden="true" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
            </p>
          </div>
        </header>

        <div className="wrap max-w-3xl py-8 md:py-10">
          {article.sections.map((section) => (
            <section key={section.heading.en} className="mt-10 first:mt-0">
              <h2 className="display-md">{section.heading[locale]}</h2>
              <p className="mt-3 text-lg leading-relaxed">{section.body[locale]}</p>
              {section.points && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-lg marker:text-accent">
                  {section.points[locale].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside className="panel mt-10 rounded-2xl p-6">
            <h2 className="text-2xl">{t.blog.urgentTitle}</h2>
            <p className="mt-2 text-ink">{t.blog.urgentBody}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <LinkButton href={localePath(locale, "/appointments")}>{t.actions.book}</LinkButton>
              <CallButton locale={locale} />
            </div>
          </aside>

          <p className="mt-8 text-sm text-muted">{t.blog.disclaimer}</p>
          <Link href={localePath(locale, "/blog")} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.actions.backToBlog}
          </Link>
        </div>
      </article>

      <section className="section !pt-4">
        <div className="wrap grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.slug} article={item} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}
