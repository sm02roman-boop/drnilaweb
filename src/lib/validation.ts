const BD_MOBILE = /^(?:\+?88)?01[3-9]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidBdMobile(value: string): boolean {
  return BD_MOBILE.test(value.replace(/[\s-]/g, ""));
}

export function isValidEmail(value: string): boolean {
  return EMAIL.test(value.trim());
}

export function isValidName(value: string): boolean {
  return value.trim().length >= 2;
}

/** Local calendar date as yyyy-mm-dd, matching the format of a date input. */
export function todayIso(now = new Date()): string {
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function isTodayOrLater(value: string): boolean {
  return Boolean(value) && value >= todayIso();
}
