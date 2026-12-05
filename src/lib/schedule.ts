import { chambers } from "@/data/doctor";
import type { Chamber } from "@/types";

export type Upcoming = { chamber: Chamber; label: Chamber["sessions"][number]["label"]; when: "today" | "tomorrow"; openNow: boolean };

/** Current weekday (0 = Sunday) and minutes past midnight in Bangladesh, whatever the visitor's own time zone. */
export function dhakaNow(now = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function sessionOn(day: number): { chamber: Chamber; session: Chamber["sessions"][number] } | null {
  for (const chamber of chambers) {
    const session = chamber.sessions.find((item) => item.days.includes(day));
    if (session) return { chamber, session };
  }
  return null;
}

export function chamberSitsOn(chamber: Chamber, day: number): boolean {
  return chamber.sessions.some((session) => session.days.includes(day));
}

/** The chamber a patient should contact next: today's until it closes, then tomorrow's. */
export function upcomingChamber(now = new Date()): Upcoming | null {
  const { day, minutes } = dhakaNow(now);
  const today = sessionOn(day);
  if (today && minutes < toMinutes(today.session.close)) {
    return {
      chamber: today.chamber,
      label: today.session.label,
      when: "today",
      openNow: minutes >= toMinutes(today.session.open),
    };
  }
  const tomorrow = sessionOn((day + 1) % 7);
  return tomorrow ? { chamber: tomorrow.chamber, label: tomorrow.session.label, when: "tomorrow", openNow: false } : null;
}
