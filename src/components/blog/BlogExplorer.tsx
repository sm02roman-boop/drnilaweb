"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { articles } from "@/data/articles";
import { getDictionary } from "@/data/dictionary";
import { ArticleCard } from "@/sections/ArticleCard";
import type { ArticleCategory, Locale } from "@/types";

export function BlogExplorer({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.blog;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ArticleCategory | "all">("all");
  const deferredQuery = useDeferredValue(query);

  const categories = useMemo(() => [...new Set(articles.map((a) => a.category))], []);

  const results = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return articles.filter((article) => {
      if (category !== "all" && article.category !== category) return false;
      if (!term) return true;
      const text = [
        article.title[locale],
        article.excerpt[locale],
        ...article.sections.flatMap((s) => [s.heading[locale], s.body[locale], ...(s.points?.[locale] ?? [])]),
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(term);
    });
  }, [deferredQuery, category, locale]);

  const clear = () => {
    setQuery("");
    setCategory("all");
  };

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-5 text-sm font-medium transition-colors duration-150 ${
      active ? "border-accent bg-accent text-on-accent" : "border-hairline bg-white text-ink hover:border-accent"
    }`;

  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="relative max-w-xl">
          <label htmlFor="blog-search" className="mb-1.5 block text-sm font-semibold text-ink">
            {t.searchLabel}
          </label>
          <Search className="pointer-events-none absolute bottom-3.5 left-3.5 size-5 text-muted" aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="field !pl-10"
          />
        </div>
        <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={chip(category === "all")}>
            {t.all}
          </button>
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={chip(category === item)}>
              {dictionary.categories[item]}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm text-muted">
          {results.length.toLocaleString(locale === "bn" ? "bn-BD" : "en-GB")} {results.length === 1 ? t.resultOne : t.results}
        </p>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => (
            <ArticleCard key={article.slug} article={article} locale={locale} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="panel mt-8 rounded-2xl p-10 text-center">
          <SearchX className="mx-auto size-8 text-body" aria-hidden="true" />
          <h2 className="mt-3 text-2xl">{t.noResultsTitle}</h2>
          <p className="mt-2">{t.noResultsBody}</p>
          <button type="button" onClick={clear} className={buttonClass("secondary", "mt-5")}>
            {t.clear}
          </button>
        </div>
      )}
    </>
  );
}
