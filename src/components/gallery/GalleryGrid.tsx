"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { galleryItems } from "@/data/gallery";
import type { GalleryCategory, GalleryItem, Locale } from "@/types";

export function GalleryGrid({ locale, items: source = galleryItems }: { locale: Locale; items?: GalleryItem[] }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.gallery;
  const [category, setCategory] = useState<GalleryCategory | "all">("all");
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const categories = useMemo(() => [...new Set(source.map((item) => item.category))], [source]);
  const items = category === "all" ? source : source.filter((item) => item.category === category);
  const current = active === null ? null : items[active];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (active !== null && !element.open) element.showModal();
    if (active === null && element.open) element.close();
  }, [active]);

  const step = (delta: number) => setActive((value) => (value === null ? value : (value + delta + items.length) % items.length));

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (items.length < 2) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const control = "flex size-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30";

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label={t.filterLabel} className="mb-6 flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium ${
                category === item ? "border-accent bg-accent text-on-accent" : "border-hairline bg-white text-ink hover:border-accent"
              }`}
            >
              {item === "all" ? t.all : dictionary.galleryCategories[item]}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.id} className="">
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${t.open}: ${item.caption[locale]}`}
              className={`group relative block w-full overflow-hidden rounded-2xl ${item.category === "portrait" ? "aspect-square bg-white" : "aspect-[7/5] bg-white"}`}
            >
              <Image
                src={item.src}
                alt={item.alt[locale]}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`transition-transform duration-300 group-hover:scale-[1.02] ${item.category === "portrait" ? "object-cover object-top" : item.category === "award" ? "object-contain" : "object-cover"}`}
              />
              <span className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white text-ink shadow-soft">
                <Expand className="size-4" aria-hidden="true" />
              </span>
            </button>
            <p className="mt-2 text-sm text-muted">{item.caption[locale]}</p>
          </li>
        ))}
      </ul>

      <dialog
                ref={dialog}
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === dialog.current && setActive(null)}
        aria-label={current?.caption[locale]}
        className="m-auto max-h-none max-w-none bg-transparent p-4 backdrop:bg-ink/80"
      >
        {current && (
          <figure className="relative flex flex-col items-center">
            <form method="dialog" className="mb-3 self-end">
              <button type="submit" aria-label={t.closeViewer} className={control}>
                <X className="size-6" aria-hidden="true" />
              </button>
            </form>
            <Image
              src={current.src}
              alt={current.alt[locale]}
              width={current.width}
              height={current.height}
              sizes="90vw"
              className="max-h-[75vh] w-auto rounded-2xl bg-white object-contain"
            />
            <figcaption className="mt-3 text-center text-ink">{current.caption[locale]}</figcaption>
            {items.length > 1 && (
              <div className="mt-3 flex gap-3">
                <button type="button" onClick={() => step(-1)} aria-label={t.previous} className={control}>
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={t.next} className={control}>
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </div>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
