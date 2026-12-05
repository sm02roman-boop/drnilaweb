import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { CallLink } from "@/components/schedule/ScheduleParts";
import { getDictionary } from "@/data/dictionary";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types";

/** Always-visible contact actions on phones, where most patients will arrive. */
export function MobileActionBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const item = "flex min-h-14 flex-1 items-center justify-center gap-2 font-semibold";
  return (
    <div className="glass fixed inset-x-0 bottom-0 z-30 flex overflow-hidden rounded-t-2xl pb-[env(safe-area-inset-bottom)] md:hidden">
      <CallLink className={`${item} text-ink`}>
        <Phone className="size-5" aria-hidden="true" />
        {t.actions.call}
      </CallLink>
      <Link href={localePath(locale, "/appointments")} className={`${item} bg-accent text-on-accent`}>
        <CalendarCheck className="size-5" aria-hidden="true" />
        {t.actions.bookShort}
      </Link>
    </div>
  );
}
