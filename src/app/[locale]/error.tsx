"use client";

import { useParams } from "next/navigation";
import { Phone } from "lucide-react";
import { buttonClass, LinkButton } from "@/components/ui/Button";
import { getDictionary } from "@/data/dictionary";
import { chambers } from "@/data/doctor";
import { telOf } from "@/lib/contact";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { locale } = useParams<{ locale: string }>();
  const t = getDictionary(locale === "bn" ? "bn" : "en");
  return (
    <div className="wrap py-24 text-center">
      <h1 className="display-md">{t.system.errorTitle}</h1>
      <p className="mx-auto mt-4 max-w-md">{t.system.errorBody}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonClass("primary")}>
          {t.actions.retry}
        </button>
        <LinkButton href={telOf(chambers[0].phone)} variant="secondary">
          <Phone className="size-4" aria-hidden="true" />
          {t.actions.callNow}
        </LinkButton>
      </div>
    </div>
  );
}
