import type { GalleryItem } from "@/types";

/** Same portrait with the white background removed, for use over the glass layouts. */
export const portraitCutout = "/images/dr-nila-hero.webp";

/* Add conference, hospital and media photographs here. Filters appear automatically once a second category exists. */
export const awardCertificate: GalleryItem = {
  id: "aofog-certificate",
  src: "/images/aofog-certificate.webp",
  width: 1600,
  height: 1142,
  category: "award",
  alt: {
    en: "Asia & Oceania Federation of Obstetrics & Gynaecology certificate awarding Dr. Tahmina Sultana Nila the AOFOG Mizuno-Ratnam Young Gynaecologist Award at the XXVIII AOFOG Congress, Busan, Korea, 16-20 May 2024",
    bn: "২০২৪ সালের ১৬-২০ মে কোরিয়ার বুসানে ২৮তম AOFOG কংগ্রেসে ডা. তাহমিনা সুলতানা নীলাকে দেওয়া AOFOG Mizuno-Ratnam Young Gynaecologist Award-এর সনদ",
  },
  caption: { en: "AOFOG Young Gynaecologist Award certificate, 2024", bn: "AOFOG ইয়াং গাইনোকোলজিস্ট অ্যাওয়ার্ডের সনদ, ২০২৪" },
};

export const awardPhoto: GalleryItem = {
  id: "aofog-stage",
  src: "/images/aofog-award-stage.webp",
  width: 1600,
  height: 1016,
  category: "conference",
  alt: {
    en: "Dr. Tahmina Sultana Nila holding her AOFOG award certificate on stage with two officials at the AOFOG 2024 congress, BEXCO, Busan, Korea",
    bn: "AOFOG ২০২৪ কংগ্রেসে কোরিয়ার বুসানের মঞ্চে দুজন কর্মকর্তার সঙ্গে পুরস্কারের সনদ হাতে ডা. তাহমিনা সুলতানা নীলা",
  },
  caption: {
    en: "Receiving the Young Gynaecologist Award certificate from AOFOG President Prof. Pisake Lumbiganon",
    bn: "AOFOG-এর সভাপতি অধ্যাপক পিসাকে লুম্বিগাননের হাত থেকে ইয়াং গাইনোকোলজিস্ট অ্যাওয়ার্ডের সনদ গ্রহণ",
  },
};

export const galleryItems: GalleryItem[] = [
  {
    id: "portrait-1",
    src: "/images/dr-nila-portrait.webp",
    width: 1254,
    height: 1254,
    category: "portrait",
    alt: {
      en: "Dr. Tahmina Sultana Nila in a white coat and magenta hijab, a stethoscope around her neck, arms folded",
      bn: "সাদা অ্যাপ্রোন ও ম্যাজেন্টা হিজাব পরিহিত ডা. তাহমিনা সুলতানা নীলা, গলায় স্টেথোস্কোপ, হাত ভাঁজ করা",
    },
    caption: { en: "Professional portrait", bn: "পেশাগত প্রতিকৃতি" },
  },
  awardPhoto,
  awardCertificate,
];
