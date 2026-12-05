import { award, chambers, contact, doctor, qualifications, socialLinks } from "@/data/doctor";
import type { Article, Locale, Service } from "@/types";
import { localePath } from "./i18n";
import { siteUrl } from "./site";

const physicianId = `${siteUrl}/#physician`;

export function physicianSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": physicianId,
    name: doctor.name[locale],
    url: `${siteUrl}${localePath(locale)}`,
    image: `${siteUrl}/images/dr-nila-portrait.webp`,
    telephone: chambers[0].phone,
    email: contact.email,
    medicalSpecialty: ["Gynecologic", "Obstetric"],
    description: doctor.designation[locale],
    address: { "@type": "PostalAddress", addressLocality: "Pabna", addressCountry: "BD" },
    location: chambers.map((c) => ({
      "@type": "MedicalClinic",
      name: c.name.en,
      telephone: c.phone,
      address: { "@type": "PostalAddress", streetAddress: c.address.en, addressLocality: "Pabna", addressCountry: "BD" },
      openingHoursSpecification: c.sessions.map((session) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: session.days.map((day) => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][day]),
        opens: session.open,
        closes: session.close,
      })),
    })),
    areaServed: { "@type": "City", name: "Pabna" },
    award: `${award.title} (${award.year})`,
    hasCredential: qualifications.map((q) => ({
      "@type": "EducationalOccupationalCredential",
      name: q.degree,
      recognizedBy: { "@type": "Organization", name: q.institute.en },
    })),
    jobTitle: doctor.position.en,
    worksFor: { "@type": "CollegeOrUniversity", name: "Pabna Medical College" },
    hospitalAffiliation: chambers.map((c) => ({ "@type": "Hospital", name: c.name.en })),
    ...(socialLinks.length > 0 ? { sameAs: socialLinks.map((s) => s.href) } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function serviceSchema(service: Service, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: service.title[locale],
    description: service.summary[locale],
    url: `${siteUrl}${localePath(locale, `/services/${service.slug}`)}`,
    inLanguage: locale,
    about: { "@type": "MedicalSpecialty", name: "Gynecologic" },
    provider: { "@id": physicianId },
  };
}

export function articleSchema(article: Article, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.excerpt[locale],
    datePublished: article.publishedAt,
    inLanguage: locale,
    url: `${siteUrl}${localePath(locale, `/blog/${article.slug}`)}`,
    publisher: { "@id": physicianId },
    image: `${siteUrl}/images/og-dr-nila.jpg`,
  };
}

