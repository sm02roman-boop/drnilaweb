"use client";

import { useParams } from "next/navigation";
import { LinkButton } from "@/components/ui/Button";
import { getDictionary } from "@/data/dictionary";
import { localePath } from "@/lib/i18n";

export default function NotFound() {
  const { locale: raw } = useParams<{ locale: string }>();
  const locale = raw === "bn" ? "bn" : "en";
  const t = getDictionary(locale);
  return (
    <div className="wrap py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-md mt-3">{t.system.notFoundTitle}</h1>
      <p className="mx-auto mt-4 max-w-md">{t.system.notFoundBody}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <LinkButton href={localePath(locale)} variant="secondary">
          {t.actions.home}
        </LinkButton>
        <LinkButton href={localePath(locale, "/appointments")}>{t.actions.book}</LinkButton>
      </div>
    </div>
  );
}
