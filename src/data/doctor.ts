import type { Chamber, Localized, SocialLink, Testimonial } from "@/types";

/* Qualifications and training come from the doctor's CV dated 02/06/2024. BCS, the current post and the chambers
   were supplied later by the site owner.
   Date of birth, family names and home address are deliberately left out of the public site. */

export const doctor = {
  name: { en: "Dr. Tahmina Sultana Nila", bn: "ডা. তাহমিনা সুলতানা নীলা" } as Localized,
  shortName: { en: "Dr. Nila", bn: "ডা. নীলা" } as Localized,
  degrees: "MBBS, BCS (Health), DGO, MCPS, FCPS",
  bmdc: "A-61995",
  designation: {
    en: "Gynaecologist & Women's Health Specialist",
    bn: "গাইনি ও নারী স্বাস্থ্য বিশেষজ্ঞ",
  } as Localized,
  position: {
    en: "Assistant Professor (Gynae & Obs), Pabna Medical College",
    bn: "সহকারী অধ্যাপক (গাইনি ও অবস), পাবনা মেডিকেল কলেজ",
  } as Localized,
};

export const contact = {
  email: "hello@drtahminasultananila.com",
};

export const qualifications: {
  degree: string;
  year: string;
  title: Localized;
  institute: Localized;
}[] = [
  {
    degree: "FCPS",
    year: "2023",
    title: { en: "Fellow of the College of Physicians and Surgeons", bn: "ফেলো, কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস" },
    institute: { en: "Bangladesh College of Physicians and Surgeons, Dhaka", bn: "বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস, ঢাকা" },
  },
  {
    degree: "MCPS",
    year: "2022",
    title: { en: "Member of the College of Physicians and Surgeons", bn: "মেম্বার, কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস" },
    institute: { en: "Bangladesh College of Physicians and Surgeons, Dhaka", bn: "বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস, ঢাকা" },
  },
  {
    degree: "DGO",
    year: "2019",
    title: { en: "Diploma in Gynaecology and Obstetrics", bn: "ডিপ্লোমা ইন গাইনোকোলজি অ্যান্ড অবস্টেট্রিক্স" },
    institute: { en: "Sir Salimullah Medical College, Dhaka (BSMMU)", bn: "স্যার সলিমুল্লাহ মেডিকেল কলেজ, ঢাকা (বিএসএমএমইউ)" },
  },
  {
    degree: "MBBS",
    year: "2012",
    title: { en: "Bachelor of Medicine and Bachelor of Surgery", bn: "ব্যাচেলর অব মেডিসিন অ্যান্ড ব্যাচেলর অব সার্জারি" },
    institute: {
      en: "Shaheed Ziaur Rahman Medical College, Bogura (University of Rajshahi)",
      bn: "শহীদ জিয়াউর রহমান মেডিকেল কলেজ, বগুড়া (রাজশাহী বিশ্ববিদ্যালয়)",
    },
  },
];

export const trainings: Localized[] = [
  { en: "Master Trainer, PPH Bundle Care, SSMCMH", bn: "মাস্টার ট্রেইনার, পিপিএইচ বান্ডল কেয়ার, এসএসএমসিএমএইচ" },
  { en: "Colposcopy training, BSMMU", bn: "কলপোস্কোপি প্রশিক্ষণ, বিএসএমএমইউ" },
  { en: "Hysteroscopy training, OGSB", bn: "হিস্টেরোস্কোপি প্রশিক্ষণ, ওজিএসবি" },
  {
    en: "Research methodology training, OGSB, Hypertension and Research Centre, Rangpur",
    bn: "গবেষণা পদ্ধতি প্রশিক্ষণ, ওজিএসবি, হাইপারটেনশন অ্যান্ড রিসার্চ সেন্টার, রংপুর",
  },
];

export const award = {
  year: "2024",
  title: "AOFOG Mizuno-Ratnam Young Gynaecologist Award",
  body: "Asia & Oceania Federation of Obstetrics and Gynaecology",
  congress: {
    en: "XXVIII Asia & Oceania Federation of Obstetrics and Gynaecology Congress",
    bn: "২৮তম এশিয়া ও ওশেনিয়া ফেডারেশন অব অবস্টেট্রিক্স অ্যান্ড গাইনোকোলজি কংগ্রেস",
  } as Localized,
  place: { en: "Busan, Korea", bn: "বুসান, কোরিয়া" } as Localized,
  dates: { en: "16–20 May 2024", bn: "১৬–২০ মে ২০২৪" } as Localized,
};

export const publications = [
  {
    id: "bjog-2022",
    journal: "Bangladesh Journal of Obstetrics and Gynaecology",
    year: "2022",
    reference: "Volume 37(1): 71–74",
    role: { en: "Co-author", bn: "সহ-লেখক" } as Localized,
  },
];

export const affiliations: Localized[] = [
  { en: "Assistant Professor (Gynae & Obs), Pabna Medical College", bn: "সহকারী অধ্যাপক (গাইনি ও অবস), পাবনা মেডিকেল কলেজ" },
  { en: "Bangladesh Civil Service (Health)", bn: "বাংলাদেশ সিভিল সার্ভিস (স্বাস্থ্য)" },
  { en: "Registered with BMDC, No. A-61995", bn: "বিএমডিসি নিবন্ধিত, নম্বর A-61995" },
  { en: "Fellow, Bangladesh College of Physicians and Surgeons", bn: "ফেলো, বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস" },
  { en: "Member, Bangladesh College of Physicians and Surgeons", bn: "মেম্বার, বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস" },
];

export const chambers: Chamber[] = [
  {
    id: "shimla",
    name: { en: "Shimla Hospital & Diagnostic Centre", bn: "শিমলা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার" },
    shortName: { en: "Shimla Hospital", bn: "শিমলা হাসপাতাল" },
    address: { en: "Shimla Tower, Thana Road, Shalgaria, Pabna", bn: "শিমলা টাওয়ার, থানা রোড, শালগাড়িয়া, পাবনা" },
    mapQuery: "Shimla Hospital and Diagnostic Center, Thana Road, Shalgaria, Pabna, Bangladesh",
    phone: "+8809617886688",
    phoneDisplay: "+880 9617-886688",
    sessions: [
      { days: [1], open: "16:00", close: "21:00", label: { en: "4 pm – 9 pm", bn: "বিকাল ৪টা – রাত ৯টা" } },
      { days: [5], open: "10:00", close: "18:00", label: { en: "10 am – 6 pm", bn: "সকাল ১০টা – সন্ধ্যা ৬টা" } },
    ],
    scheduleText: {
      en: "Monday: 4 pm – 9 pm | Friday: 10 am – 6 pm",
      bn: "সোমবার: বিকাল ৪টা – রাত ৯টা | শুক্রবার: সকাল ১০টা – সন্ধ্যা ৬টা",
    },
  },
  {
    id: "assort",
    name: { en: "Assort Specialized Hospital", bn: "এ্যাসোর্ট স্পেশালাইজড হাসপাতাল" },
    shortName: { en: "Assort Hospital", bn: "এ্যাসোর্ট হাসপাতাল" },
    address: { en: "Next to Mujahid Club, East Shalgaria, Pabna", bn: "মুজাহিদ ক্লাব সংলগ্ন, পূর্ব শালগাড়িয়া, পাবনা" },
    mapQuery: "Assort Specialized Hospital, East Shalgaria, Pabna, Bangladesh",
    phone: "+8801322931500",
    phoneDisplay: "+880 1322-931500",
    sessions: [{ days: [6, 0, 2, 3, 4], open: "16:00", close: "21:00", label: { en: "4 pm – 9 pm", bn: "বিকাল ৪টা – রাত ৯টা" } }],
    scheduleText: {
      en: "Saturday to Thursday (except Monday): 4 pm – 9 pm",
      bn: "শনিবার থেকে বৃহস্পতিবার (সোমবার ব্যতীত): বিকাল ৪টা – রাত ৯টা",
    },
  },
];

/* These lists stay empty until real items are supplied. Sections that use them only appear once they have content. */
export const testimonials: Testimonial[] = [];
export const socialLinks: SocialLink[] = [];
