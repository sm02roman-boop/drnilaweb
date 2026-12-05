import { notFound } from "next/navigation";
import { locales } from "@/types";

/* The not-found path gives static hosting a real page to serve as its 404 screen, in each language. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale, rest: ["not-found"] }));
}

/** Sends unknown paths under a locale to the localised 404 page. */
export default function CatchAll() {
  notFound();
}
