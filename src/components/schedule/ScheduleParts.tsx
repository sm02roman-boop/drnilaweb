"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { getDictionary } from "@/data/dictionary";
import { chambers } from "@/data/doctor";
import { useUpcomingChamber } from "@/hooks/useUpcomingChamber";
import { telOf } from "@/lib/contact";
import { dhakaNow, sessionOn, type Upcoming } from "@/lib/schedule";
import type { Locale } from "@/types";

function statusLabel(upcoming: Upcoming, locale: Locale): string {
  const t = getDictionary(locale).schedule;
  return upcoming.when === "today" ? t.todayChamber : t.tomorrowChamber;
}

/** A tel: link to whichever chamber is next. Falls back to the first chamber until the date is known. */
export function CallLink({ className, children }: { className?: string; children: ReactNode }) {
  const upcoming = useUpcomingChamber();
  return (
    <a href={telOf((upcoming?.chamber ?? chambers[0]).phone)} className={className}>
      {children}
    </a>
  );
}

export function CallButton({ locale, variant = "secondary", className = "" }: { locale: Locale; variant?: "primary" | "secondary"; className?: string }) {
  return (
    <CallLink className={buttonClass(variant, className)}>
      <Phone className="size-4" aria-hidden="true" />
      {getDictionary(locale).actions.callNow}
    </CallLink>
  );
}

/** One-line status. Holds its height so nothing jumps when the date becomes known. */
export function TodayChamber({ locale, className = "" }: { locale: Locale; className?: string }) {
  const upcoming = useUpcomingChamber();
  return (
    <p className={`min-h-7 ${className}`}>
      {upcoming && (
        <>
          <span className="font-semibold text-accent">{statusLabel(upcoming, locale)}:</span> <span className="font-medium text-ink">{upcoming.chamber.name[locale]}</span>
          <span>, {upcoming.label[locale]}</span>
        </>
      )}
    </p>
  );
}

/** The hero's glass widget: which chamber is next, when, and a button to call it. */
export function NextChamberCard({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = getDictionary(locale);
  const upcoming = useUpcomingChamber();
  const chamber = upcoming?.chamber ?? null;
  return (
    <div className={`glass rounded-2xl p-4 ${className}`}>
      <p className="flex min-h-6 items-center gap-2 text-sm font-semibold text-accent">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
        {upcoming ? statusLabel(upcoming, locale) : t.schedule.nextChamber}
      </p>
      <p className="mt-1 min-h-7 font-semibold leading-snug text-ink">{chamber ? chamber.name[locale] : " "}</p>
      <p className="mt-1 flex min-h-6 items-center gap-1.5 text-sm text-body">
        {upcoming && <Clock className="size-3.5 shrink-0" aria-hidden="true" />}
        {upcoming ? upcoming.label[locale] : " "}
      </p>
      {chamber && (
        <p className="mt-0.5 flex items-start gap-1.5 text-sm text-body">
          <MapPin className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
          {chamber.address[locale]}
        </p>
      )}
      <CallLink className={buttonClass("primary", "mt-3 w-full !min-h-11")}>
        <Phone className="size-4" aria-hidden="true" />
        {t.actions.callNow}
      </CallLink>
    </div>
  );
}

/** Seven days from Saturday, the start of the Bangladeshi week, with today marked once the date is known. */
export function WeekSchedule({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).schedule;
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => setToday(dhakaNow().day), []);

  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
      {[6, 0, 1, 2, 3, 4, 5].map((day) => {
        const entry = sessionOn(day);
        const isToday = day === today;
        return (
          <li
            key={day}
            aria-current={isToday ? "date" : undefined}
            className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 sm:block sm:py-4 ${isToday ? "border-accent bg-accent text-on-accent shadow-soft" : "panel text-body"}`}
          >
            <p className={`text-sm font-semibold ${isToday ? "" : "text-ink"}`}>
              {t.days[day]}
              {isToday && <span className="ml-1.5 font-normal">· {t.today}</span>}
            </p>
            {entry && (
              <div className="text-right sm:mt-2 sm:text-left">
                <p className={`font-medium leading-snug ${isToday ? "" : "text-ink"}`}>{entry.chamber.shortName[locale]}</p>
                <p className="mt-0.5 text-sm">{entry.session.label[locale]}</p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
