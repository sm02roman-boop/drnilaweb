export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { videos } from "@/data/videos";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/site";
import { locales } from "@/types";

/* Static hosting serves every page from a folder, so its address ends in a slash. */
const ending = process.env.STATIC_EXPORT === "1" ? "/" : "";
const address = (locale: string, path: string) => `${siteUrl}/${locale}${path}${ending}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    "/appointments",
    "/blog",
    "/gallery",
    ...(videos.length > 0 ? ["/videos"] : []),
    "/publications",
    "/contact",
    ...services.map((s) => `/services/${s.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: address(locale, path),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, address(l, path)])) },
    })),
  );
}
