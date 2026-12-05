export const locales = ["en", "bn"] as const;
export type Locale = (typeof locales)[number];

export type Localized<T = string> = Record<Locale, T>;

export type LocaleParams = { params: Promise<{ locale: string }> };

export type IconName =
  | "baby"
  | "heartPulse"
  | "heartHandshake"
  | "flask"
  | "droplets"
  | "scan"
  | "hospital"
  | "thermometerSun"
  | "venus"
  | "handHeart";

export type Service = {
  slug: string;
  icon: IconName;
  title: Localized;
  summary: Localized;
  about: Localized;
  whenToSeek: Localized<string[]>;
  whatToExpect: Localized<string[]>;
};

export type ArticleCategory = "pregnancy" | "fertility" | "hormones" | "gynaecology" | "menopause";

export type Article = {
  slug: string;
  category: ArticleCategory;
  publishedAt: string;
  title: Localized;
  excerpt: Localized;
  sections: { heading: Localized; body: Localized; points?: Localized<string[]> }[];
};

export type Faq = { question: Localized; answer: Localized };

export type ChamberSession = {
  /** Weekdays with 0 = Sunday. */
  days: number[];
  /** 24-hour local Bangladesh time, used to work out which chamber is next. */
  open: string;
  close: string;
  label: Localized;
};

export type Chamber = {
  id: string;
  name: Localized;
  shortName: Localized;
  address: Localized;
  mapQuery: string;
  phone: string;
  phoneDisplay: string;
  sessions: ChamberSession[];
  scheduleText: Localized;
};

export type GalleryCategory = "portrait" | "award" | "conference" | "hospital" | "media";

export type GalleryItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  category: GalleryCategory;
  alt: Localized;
  caption: Localized;
};

/** One of youtubeId or facebookId is set. */
export type Video = { id: string; youtubeId?: string; facebookId?: string; thumbnail?: string; ratio?: number; title: Localized };

export type Testimonial = {
  id: string;
  /** Only add a testimonial when the patient has given written consent for publication. */
  consentRecorded: true;
  attribution: Localized;
  quote: Localized;
};

export type SocialLink = { id: string; label: string; href: string };
