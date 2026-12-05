import { contact } from "@/data/doctor";

export function telOf(phone: string): string {
  return `tel:${phone}`;
}

export const mailHref = `mailto:${contact.email}`;

export function mailWith(subject: string, body: string): string {
  return `${mailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function mapEmbedSrc(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapDirectionsHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
