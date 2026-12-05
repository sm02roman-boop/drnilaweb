import type { Video } from "@/types";

/* Reels from facebook.com/gynecologist.tahminasultananila/reels, newest first as listed on the page.
   Titles are shortened from each reel's caption. To add one, copy its number from the reel's address
   and save its cover image as public/images/videos/<number>.webp. */
const reels: [string, string, string][] = [
  ["1123043310266366", "Are oral contraceptive pills safe for everyone?", "জন্মনিয়ন্ত্রণ বড়ি কি সবার জন্য নিরাপদ?"],
  ["1457383126243570", "The team behind a safe normal delivery", "নিরাপদ নরমাল ডেলিভারিতে দক্ষ টিমের ভূমিকা"],
  ["1093133186540148", "The mistake to avoid after an unplanned pregnancy", "অনাকাঙ্ক্ষিত গর্ভধারণের পর যে ভুলটি করবেন না"],
  ["1760504164993980", "Chocolate cysts and endometriosis: fears and myths", "চকলেট সিস্ট ও এন্ডোমেট্রিওসিস: ভয় ও ভুল ধারণা"],
  ["1059488649815308", "Could a small oversight harm your unborn baby?", "ছোট্ট অবহেলা কি অনাগত সন্তানের ক্ষতি করছে?"],
  ["4000784463557095", "From planning a family to women's health care", "মাতৃত্বের স্বপ্ন থেকে নারী স্বাস্থ্যের চিকিৎসা"],
  ["1799474134361739", "Routine tests during pregnancy", "গর্ভাবস্থায় যে পরীক্ষাগুলো নিয়মিত করা দরকার"],
  ["2126310204972077", "Worried about a low AMH report?", "লো AMH রিপোর্ট দেখে ভয় পাচ্ছেন?"],
  ["1021368703978318", "What does pain-free normal delivery really mean?", "ব্যথামুক্ত নরমাল ডেলিভারি আসলে কী?"],
  ["1349707647287258", "Why an ultrasound is more than a picture of your baby", "আল্ট্রাসনোগ্রাম কেন শুধু শিশুর ছবি দেখার জন্য নয়"],
  ["915585884895413", "Why your baby's movements matter", "গর্ভের শিশুর নড়াচড়া কেন গুরুত্বপূর্ণ"],
  ["1335996061237328", "What to know about pre-eclampsia", "প্রি-এক্লাম্পসিয়া সম্পর্কে যা জানা জরুরি"],
  ["4340666116195431", "Trying for a baby for a long time?", "অনেক দিন চেষ্টা করেও সন্তান হচ্ছে না?"],
  ["1616587626302994", "Why folic acid matters in pregnancy", "গর্ভধারণে ফলিক এসিডের গুরুত্ব"],
  ["1749257709195482", "Is an episiotomy in normal delivery something to fear?", "নরমাল ডেলিভারিতে ‘সাইড কাটা’ কি ভয়ংকর?"],
  ["955568357184360", "Why postnatal care matters", "প্রসব পরবর্তী সেবা কেন জরুরি"],
  ["1205569298177406", "Why pregnancy causes nausea", "গর্ভাবস্থায় বমি ভাব কেন হয়"],
  ["2022886464940205", "Food that supports your chances of conceiving", "গর্ভধারণের সম্ভাবনা বাড়াতে সঠিক খাবার"],
  ["1412247153108807", "Introducing Dr. Tahmina Sultana Nila", "ডা. তাহমিনা সুলতানা নীলার পরিচিতি"],
  ["1421154953001839", "Infertility care and support", "বন্ধ্যাত্বের চিকিৎসা ও সহযোগিতা"],
  ["1326165235976080", "The benefits of family planning", "পরিকল্পিত পরিবারের সুফল"],
];

/* Cover image sizes, so that each card and player opens at the reel's real shape. */
const sizes: Record<string, [number, number]> = {"1021368703978318":[540,301],"1059488649815308":[540,304],"1093133186540148":[540,304],"1123043310266366":[540,540],"1205569298177406":[540,304],"1326165235976080":[540,540],"1335996061237328":[540,301],"1349707647287258":[540,360],"1412247153108807":[540,720],"1421154953001839":[480,640],"1457383126243570":[540,540],"1616587626302994":[540,304],"1749257709195482":[540,304],"1760504164993980":[540,304],"1799474134361739":[540,304],"2022886464940205":[540,720],"2126310204972077":[540,304],"4000784463557095":[540,540],"4340666116195431":[540,304],"915585884895413":[540,304],"955568357184360":[540,304]};

export const videos: Video[] = reels.map(([facebookId, en, bn]) => ({ id: facebookId, facebookId, thumbnail: `/images/videos/${facebookId}.webp`, ratio: sizes[facebookId] ? sizes[facebookId][0] / sizes[facebookId][1] : 16 / 9, title: { en, bn } }));
