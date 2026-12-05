import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { formatDate, localePath } from "@/lib/i18n";
import type { Article, Locale } from "@/types";

export function ArticleCard({ article, locale, headingLevel = "h3" }: { article: Article; locale: Locale; headingLevel?: "h2" | "h3" }) {
  const t = getDictionary(locale);
  const Heading = headingLevel;
  return (
    <article className="h-full">
      <Link href={localePath(locale, `/blog/${article.slug}`)} className="panel card-link group flex h-full flex-col rounded-2xl p-6">
        <span className="badge self-start">{t.categories[article.category]}</span>
        <Heading className="mt-4 text-xl">{article.title[locale]}</Heading>
        <span className="mt-2 flex-1">{article.excerpt[locale]}</span>
        <span className="mt-5 flex items-center justify-between text-sm text-muted">
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time>
          <ArrowRight className="size-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
