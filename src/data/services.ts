import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "antenatal-care",
    icon: "baby",
    title: { en: "Pregnancy & Antenatal Care", bn: "গর্ভকালীন যত্ন" },
    summary: {
      en: "Regular check-ups that follow you and your baby from the first weeks to delivery.",
      bn: "গর্ভের শুরু থেকে প্রসব পর্যন্ত মা ও শিশুর নিয়মিত চেকআপ।",
    },
    about: {
      en: "Antenatal care tracks the health of mother and baby through pregnancy. Regular visits make it possible to spot problems such as high blood pressure, anaemia or diabetes early, and give you time to ask questions and plan for birth.",
      bn: "গর্ভকালীন চেকআপে পুরো সময়জুড়ে মা ও শিশুর অবস্থা দেখা হয়। নিয়মিত দেখালে উচ্চ রক্তচাপ, রক্তশূন্যতা বা ডায়াবেটিসের মতো সমস্যা শুরুতেই ধরা পড়ে। আপনার প্রশ্নগুলোও জিজ্ঞেস করতে পারেন, আর প্রসবের প্রস্তুতিও আগে থেকে নেওয়া যায়।",
    },
    whenToSeek: {
      en: ["You have a positive pregnancy test", "You are planning a pregnancy and have a health condition", "You have had a difficult pregnancy before"],
      bn: ["প্রেগন্যান্সি টেস্ট পজিটিভ এসেছে", "সন্তান নিতে চান, কিন্তু আগে থেকেই কোনো অসুখ আছে", "আগের গর্ভাবস্থায় কোনো জটিলতা হয়েছিল"],
    },
    whatToExpect: {
      en: ["Blood pressure, weight and growth checks", "Advice on routine tests, scans and supplements", "A birth plan you have helped to shape"],
      bn: ["রক্তচাপ ও ওজন মাপা, শিশুর বৃদ্ধি দেখা", "কোন পরীক্ষা, স্ক্যান ও ওষুধ লাগবে, সে বিষয়ে পরামর্শ", "আপনার মত নিয়ে প্রসবের পরিকল্পনা"],
    },
  },
  {
    slug: "high-risk-pregnancy",
    icon: "heartPulse",
    title: { en: "High-Risk Pregnancy Management", bn: "ঝুঁকিপূর্ণ গর্ভাবস্থা" },
    summary: {
      en: "Closer monitoring when a health condition or past history calls for extra care.",
      bn: "আগের কোনো অসুখ বা জটিলতা থাকলে বাড়তি যত্ন ও নজরদারি।",
    },
    about: {
      en: "A pregnancy may need closer care because of high blood pressure, diabetes, twins, previous pregnancy loss or an earlier caesarean. A high-risk label does not mean something will go wrong. It means care is planned more carefully.",
      bn: "উচ্চ রক্তচাপ, ডায়াবেটিস, যমজ সন্তান, আগে গর্ভপাত বা সিজার হয়ে থাকলে বাড়তি যত্ন লাগতে পারে। ঝুঁকিপূর্ণ মানেই খারাপ কিছু হবে, এমন নয়। এর মানে শুধু, চিকিৎসার পরিকল্পনা আরও সাবধানে করতে হবে।",
    },
    whenToSeek: {
      en: ["You have diabetes, high blood pressure or a thyroid condition", "You are expecting twins or more", "You have had a miscarriage, stillbirth or preterm birth"],
      bn: ["ডায়াবেটিস, উচ্চ রক্তচাপ বা থাইরয়েডের সমস্যা আছে", "যমজ বা তার বেশি সন্তান পেটে আছে", "আগে গর্ভপাত, মৃত সন্তান প্রসব বা সময়ের আগে প্রসব হয়েছে"],
    },
    whatToExpect: {
      en: ["More frequent check-ups and tailored tests", "Clear guidance on warning signs", "Early planning of the timing and place of delivery"],
      bn: ["ঘন ঘন চেকআপ ও প্রয়োজনমতো পরীক্ষা", "কোন লক্ষণ দেখলে সতর্ক হবেন, তা পরিষ্কার করে জানানো", "কখন ও কোথায় প্রসব হবে, তার আগাম পরিকল্পনা"],
    },
  },
  {
    slug: "infertility",
    icon: "heartHandshake",
    title: { en: "Infertility Evaluation & Treatment", bn: "সন্তান ধারণে সমস্যা ও চিকিৎসা" },
    summary: {
      en: "A step-by-step look at why pregnancy has not happened yet, for both partners.",
      bn: "কেন সন্তান হচ্ছে না, স্বামী-স্ত্রী দুজনেরই ধাপে ধাপে কারণ খোঁজা।",
    },
    about: {
      en: "Difficulty conceiving is common and can involve either partner or both. Evaluation looks at ovulation, the uterus and tubes, hormones and semen quality so that treatment can be matched to the likely cause.",
      bn: "সন্তান ধারণে সমস্যা খুবই সাধারণ বিষয়, আর এর কারণ স্বামী, স্ত্রী বা দুজনেরই হতে পারে। তাই ডিম্বাণু তৈরি হচ্ছে কি না, জরায়ু ও টিউবের অবস্থা, হরমোন এবং শুক্রাণুর মান দেখা হয়। এরপর কারণ বুঝে চিকিৎসা ঠিক করা হয়।",
    },
    whenToSeek: {
      en: ["You have tried for 12 months without pregnancy", "You are 35 or older and have tried for 6 months", "Your periods are irregular or absent"],
      bn: ["১২ মাস চেষ্টা করেও সন্তান আসেনি", "বয়স ৩৫ বা তার বেশি, আর ৬ মাস চেষ্টা করেছেন", "মাসিক অনিয়মিত বা বন্ধ"],
    },
    whatToExpect: {
      en: ["A detailed history for both partners", "Selected blood tests, ultrasound and semen analysis", "A plan explained in plain language, including when referral may help"],
      bn: ["স্বামী-স্ত্রী দুজনের বিস্তারিত ইতিহাস শোনা", "প্রয়োজনীয় রক্ত পরীক্ষা, আল্ট্রাসাউন্ড ও বীর্য পরীক্ষা", "সহজ ভাষায় চিকিৎসার পরিকল্পনা, প্রয়োজনে অন্য বিশেষজ্ঞের কাছে পাঠানোসহ"],
    },
  },
  {
    slug: "pcos-hormonal-disorders",
    icon: "flask",
    title: { en: "PCOS & Hormonal Disorders", bn: "পিসিওএস ও হরমোনের সমস্যা" },
    summary: {
      en: "Support for irregular cycles, acne, excess hair growth and weight concerns.",
      bn: "অনিয়মিত মাসিক, ব্রণ, অতিরিক্ত লোম ও ওজনের সমস্যায় চিকিৎসা।",
    },
    about: {
      en: "Polycystic ovary syndrome is a common hormonal condition. It looks different from one woman to the next, so treatment depends on what matters most to you, whether that is regular periods, skin and hair symptoms, or planning a pregnancy.",
      bn: "পলিসিস্টিক ওভারি সিনড্রোম বা পিসিওএস হরমোনের একটি সাধারণ সমস্যা। একেকজনের লক্ষণ একেক রকম হয়। তাই চিকিৎসা নির্ভর করে আপনার কী দরকার তার ওপর, যেমন মাসিক নিয়মিত করা, ব্রণ ও লোম কমানো, নাকি সন্তান নেওয়া।",
    },
    whenToSeek: {
      en: ["Your periods are irregular or far apart", "You have new acne or facial and body hair", "You are having difficulty conceiving"],
      bn: ["মাসিক অনিয়মিত বা অনেক দিন পরপর হয়", "নতুন করে ব্রণ উঠছে বা মুখে ও শরীরে লোম বাড়ছে", "সন্তান নিতে সমস্যা হচ্ছে"],
    },
    whatToExpect: {
      en: ["A review of your symptoms and cycle", "Hormone tests and ultrasound when needed", "Lifestyle guidance and treatment suited to your goals"],
      bn: ["আপনার লক্ষণ ও মাসিকের ইতিহাস শোনা", "দরকার হলে হরমোন পরীক্ষা ও আল্ট্রাসাউন্ড", "আপনার লক্ষ্য অনুযায়ী খাবার, জীবনযাপন ও চিকিৎসার পরামর্শ"],
    },
  },
  {
    slug: "menstrual-disorders",
    icon: "droplets",
    title: { en: "Menstrual Disorders", bn: "মাসিকের সমস্যা" },
    summary: {
      en: "Assessment of heavy, painful, irregular or missed periods.",
      bn: "বেশি রক্ত যাওয়া, ব্যথা, অনিয়মিত বা বন্ধ মাসিকের চিকিৎসা।",
    },
    about: {
      en: "Periods that disrupt daily life deserve attention. Heavy bleeding can lead to anaemia, and changes in your cycle can point to a treatable cause, such as a hormonal imbalance, fibroids or a thyroid condition.",
      bn: "মাসিকের কারণে দৈনন্দিন কাজ আটকে গেলে তা অবহেলা করা ঠিক নয়। বেশি রক্ত গেলে রক্তশূন্যতা হতে পারে। আর মাসিকের পরিবর্তনের পেছনে হরমোনের গোলমাল, ফাইব্রয়েড বা থাইরয়েডের মতো কারণ থাকতে পারে, যার চিকিৎসা আছে।",
    },
    whenToSeek: {
      en: ["You soak through a pad every hour or pass large clots", "Your period lasts more than 7 days or pain stops your routine", "You bleed between periods or after sex"],
      bn: ["প্রতি ঘণ্টায় প্যাড ভিজে যায় বা বড় রক্তের চাকা যায়", "৭ দিনের বেশি মাসিক থাকে বা ব্যথায় কাজ করতে পারেন না", "দুই মাসিকের মাঝে বা সহবাসের পর রক্ত যায়"],
    },
    whatToExpect: {
      en: ["Questions about your cycle pattern", "Examination, blood tests or ultrasound if needed", "Options that may include medicines or a minor procedure"],
      bn: ["মাসিক কেমন হয়, সে বিষয়ে কিছু প্রশ্ন", "দরকার হলে শারীরিক পরীক্ষা, রক্ত পরীক্ষা বা আল্ট্রাসাউন্ড", "ওষুধ বা ছোট কোনো পদ্ধতিসহ চিকিৎসার বিভিন্ন উপায়"],
    },
  },
  {
    slug: "fibroids-endometriosis",
    icon: "scan",
    title: { en: "Uterine Fibroids & Endometriosis", bn: "জরায়ুর ফাইব্রয়েড ও এন্ডোমেট্রিওসিস" },
    summary: {
      en: "Diagnosis and care for pelvic pain, pressure and heavy bleeding.",
      bn: "তলপেটে ব্যথা, চাপ ও বেশি রক্ত যাওয়ার কারণ খুঁজে চিকিৎসা।",
    },
    about: {
      en: "Fibroids are non-cancerous growths in the uterus. Endometriosis occurs when tissue similar to the uterine lining grows outside the uterus. Both can affect comfort and sometimes fertility, and many women do well with the right plan.",
      bn: "ফাইব্রয়েড হলো জরায়ুতে হওয়া এক ধরনের টিউমার, যা ক্যানসার নয়। আর জরায়ুর ভেতরের আবরণের মতো টিস্যু জরায়ুর বাইরে বাড়লে তাকে এন্ডোমেট্রিওসিস বলে। দুটিতেই কষ্ট হতে পারে, কখনো সন্তান ধারণেও সমস্যা হয়। তবে ঠিক চিকিৎসায় অনেকেই ভালো থাকেন।",
    },
    whenToSeek: {
      en: ["Your periods are very heavy or increasingly painful", "You feel pelvic pain or pressure", "You have pain during sex or have trouble conceiving"],
      bn: ["মাসিক খুব বেশি হয় বা ব্যথা দিন দিন বাড়ছে", "তলপেটে ব্যথা বা চাপ লাগে", "সহবাসে ব্যথা হয় বা সন্তান নিতে সমস্যা হচ্ছে"],
    },
    whatToExpect: {
      en: ["Pelvic examination and ultrasound", "An honest discussion of medicine and surgical options", "Care shaped by your symptoms and pregnancy plans"],
      bn: ["তলপেট পরীক্ষা ও আল্ট্রাসাউন্ড", "ওষুধ ও অপারেশন, দুই পথ নিয়েই খোলামেলা আলোচনা", "আপনার লক্ষণ ও সন্তান নেওয়ার পরিকল্পনা বুঝে চিকিৎসা"],
    },
  },
  {
    slug: "gynaecological-surgery",
    icon: "hospital",
    title: { en: "Laparoscopic & Gynaecological Surgery", bn: "ল্যাপারোস্কোপি ও গাইনি অপারেশন" },
    summary: {
      en: "Surgery when it is the right choice, with every step explained first.",
      bn: "অপারেশন যখন সত্যিই দরকার, তখন প্রতিটি ধাপ আগে বুঝিয়ে দিয়ে।",
    },
    about: {
      en: "Some gynaecological conditions are best treated with surgery. Keyhole approaches can mean smaller wounds and a quicker return to daily life when they are suitable. Dr. Nila has also trained in hysteroscopy and colposcopy, which are used to look at the uterus and cervix.",
      bn: "কিছু গাইনি সমস্যায় অপারেশনই সবচেয়ে ভালো চিকিৎসা। উপযুক্ত ক্ষেত্রে ল্যাপারোস্কোপিতে কাটা ছোট হয়, আর দ্রুত স্বাভাবিক জীবনে ফেরা যায়। ডা. নীলা হিস্টেরোস্কোপি ও কলপোস্কোপিতেও প্রশিক্ষণ নিয়েছেন, যা দিয়ে জরায়ু ও জরায়ুমুখ দেখা হয়।",
    },
    whenToSeek: {
      en: ["You have been advised to have surgery and want to discuss it", "You have fibroids or ovarian cysts causing symptoms", "Medicines have not controlled your symptoms"],
      bn: ["অপারেশনের পরামর্শ পেয়েছেন, এ নিয়ে কথা বলতে চান", "ফাইব্রয়েড বা ডিম্বাশয়ের সিস্ট থেকে কষ্ট হচ্ছে", "ওষুধে সমস্যা কমছে না"],
    },
    whatToExpect: {
      en: ["A clear explanation of benefits, risks and alternatives", "Tests and preparation before the procedure", "Guidance on recovery and follow-up"],
      bn: ["সুবিধা, ঝুঁকি ও অন্য উপায়গুলো পরিষ্কার করে বোঝানো", "অপারেশনের আগে প্রয়োজনীয় পরীক্ষা ও প্রস্তুতি", "অপারেশনের পর সেরে ওঠা ও ফলো-আপের নির্দেশনা"],
    },
  },
  {
    slug: "menopause",
    icon: "thermometerSun",
    title: { en: "Menopause Management", bn: "মেনোপজের যত্ন" },
    summary: {
      en: "Practical help with hot flushes, sleep, mood and long-term health.",
      bn: "হঠাৎ গরম লাগা, ঘুম, মেজাজ ও দীর্ঘমেয়াদি স্বাস্থ্যের সমস্যায় পরামর্শ।",
    },
    about: {
      en: "Menopause is a natural stage of life, confirmed after 12 months without a period. The changes around it can affect sleep, comfort, mood and bone health. Good advice can make this time easier.",
      bn: "মেনোপজ জীবনের একটি স্বাভাবিক ধাপ। টানা ১২ মাস মাসিক না হলে ধরা হয় মেনোপজ হয়েছে। এই সময়ে ঘুম, শারীরিক আরাম, মেজাজ ও হাড়ের ওপর প্রভাব পড়তে পারে। ঠিক পরামর্শে এই সময়টা অনেক সহজ হয়।",
    },
    whenToSeek: {
      en: ["Hot flushes or poor sleep are affecting your day", "You have vaginal dryness or urinary symptoms", "You have any bleeding after menopause, which should always be checked"],
      bn: ["হঠাৎ গরম লাগা বা ঘুমের সমস্যায় দিন কাটানো কঠিন হচ্ছে", "যোনিপথ শুষ্ক লাগে বা প্রস্রাবে সমস্যা হচ্ছে", "মেনোপজের পর রক্ত গেছে, যা অবশ্যই দেখানো উচিত"],
    },
    whatToExpect: {
      en: ["A conversation about symptoms and health history", "Advice on bone and heart health", "A review of treatment options and whether they suit you"],
      bn: ["আপনার লক্ষণ ও স্বাস্থ্যের ইতিহাস নিয়ে কথা", "হাড় ও হৃদ্‌যন্ত্র ভালো রাখার পরামর্শ", "কোন চিকিৎসা আপনার জন্য উপযুক্ত, তা নিয়ে আলোচনা"],
    },
  },
  {
    slug: "reproductive-health",
    icon: "venus",
    title: { en: "Reproductive Health Consultation", bn: "প্রজনন স্বাস্থ্য পরামর্শ" },
    summary: {
      en: "Private advice on contraception, screening and pregnancy planning.",
      bn: "জন্মনিয়ন্ত্রণ, স্ক্রিনিং ও সন্তান নেওয়ার পরিকল্পনায় গোপনীয় পরামর্শ।",
    },
    about: {
      en: "A reproductive health visit is a chance to ask questions you may have put off. It can cover contraception, planning a pregnancy, cervical screening, infections and other concerns, in private and without judgement.",
      bn: "অনেক প্রশ্ন আমরা লজ্জায় জিজ্ঞেস করি না। এখানে জন্মনিয়ন্ত্রণ, সন্তান নেওয়ার পরিকল্পনা, জরায়ুমুখের স্ক্রিনিং, সংক্রমণসহ যেকোনো বিষয়ে গোপনে ও নিঃসংকোচে কথা বলতে পারেন।",
    },
    whenToSeek: {
      en: ["You want to choose or change contraception", "You are due for cervical screening", "You have unusual discharge, itching or pelvic discomfort"],
      bn: ["জন্মনিয়ন্ত্রণের পদ্ধতি বেছে নিতে বা বদলাতে চান", "জরায়ুমুখ পরীক্ষার (স্ক্রিনিং) সময় হয়েছে", "অস্বাভাবিক স্রাব, চুলকানি বা তলপেটে অস্বস্তি আছে"],
    },
    whatToExpect: {
      en: ["A confidential conversation", "Examination or screening only with your consent", "Clear information so that you can decide"],
      bn: ["গোপনে কথা বলার সুযোগ", "শুধু আপনার অনুমতি নিয়েই শারীরিক পরীক্ষা বা স্ক্রিনিং", "সিদ্ধান্ত নেওয়ার জন্য পরিষ্কার তথ্য"],
    },
  },
  {
    slug: "obstetrics-delivery",
    icon: "handHeart",
    title: { en: "Obstetrics & Delivery Care", bn: "প্রসব ও প্রসব-পরবর্তী সেবা" },
    summary: {
      en: "Care through labour, birth and the first weeks afterwards.",
      bn: "প্রসবের সময় এবং প্রসবের পরের প্রথম কয়েক সপ্তাহের যত্ন।",
    },
    about: {
      en: "Good delivery care depends on planning and on acting quickly when needed. Whether birth is vaginal or by caesarean, the aim is a safe outcome for mother and baby. Dr. Nila is a Master Trainer in PPH Bundle Care, which covers the management of heavy bleeding after birth.",
      bn: "নিরাপদ প্রসবের জন্য আগে থেকে পরিকল্পনা আর দরকারে দ্রুত ব্যবস্থা নেওয়া জরুরি। নরমাল হোক বা সিজার, লক্ষ্য একটাই: মা ও শিশুর নিরাপত্তা। ডা. নীলা পিপিএইচ বান্ডল কেয়ারের মাস্টার ট্রেইনার, যা প্রসবের পর অতিরিক্ত রক্তক্ষরণ সামলানোর প্রশিক্ষণ।",
    },
    whenToSeek: {
      en: ["You are in the final weeks and want to plan your delivery", "You would like to talk through vaginal birth or caesarean", "You are recovering after birth and something does not feel right"],
      bn: ["গর্ভের শেষ সপ্তাহগুলোতে প্রসবের পরিকল্পনা করতে চান", "নরমাল নাকি সিজার, এ নিয়ে কথা বলতে চান", "প্রসবের পর কোনো কিছু ঠিক মনে হচ্ছে না"],
    },
    whatToExpect: {
      en: ["A discussion of your options and any risks", "Advice on the signs of labour and when to come in", "Support after birth, including recovery and feeding"],
      bn: ["আপনার জন্য কোন পথ ভালো ও কী ঝুঁকি আছে, তা নিয়ে আলোচনা", "প্রসব শুরুর লক্ষণ ও কখন হাসপাতালে আসবেন, তা জানানো", "প্রসবের পর সেরে ওঠা ও শিশুকে খাওয়ানোর বিষয়ে সহায়তা"],
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
