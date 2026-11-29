/* কেশবপুর প্যাথলজি — বদলানোর জায়গা এই ফাইল।
   নথি ছাড়া ফোন, ইমেইল, দাম, লাইসেন্স নম্বর, চিকিৎসকের বিএমডিসি নম্বর
   বা তথ্য কর্মকর্তার নাম লিখবেন না। খালি ফিল্ড সাইটে ভুয়া তথ্য হয়ে ওঠে না।

   ফোনের উদাহরণ:
     phoneDisplay: "০১৭১২-৩৪৫৬৭৮",
     phoneTel: "01712345678",
   WhatsApp-এর উদাহরণ (০১ দিয়ে শুরু করলেই হয়):
     whatsapp: "01712345678",
   দামের উদাহরণ (প্রতিষ্ঠানের নিজস্ব ফি, বাজারদর নয়):
     { name: "সিবিসি (CBC)", price: "৩০০ টাকা", prep: "..." },
   পেমেন্ট চালু থাকলে তবেই লিখুন, যেমন:
     payments: ["ক্যাশ", "বিকাশ", "নগদ"],
   তথ্য কর্মকর্তা (নাম, ছবি, মোবাইল একসাথে):
     officer: { name: "নাম", phone: "01XXXXXXXXX", title: "দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তা", image: "images/officer.jpg" },
   চিকিৎসক — ডিগ্রি ও বিএমডিসি নম্বর সনদ থেকে:
     { name: "ডা. নাম", degrees: "এমবিবিএস", bmdc: "A-00000", schedule: "শনি–বৃহস্পতি, বিকেল ৪টা–৮টা", specialty: "", image: "images/dr/anupom.jpg" },
   এক্স-রে বা ইসিজি কেবল রেডিয়েশন অনুমোদন থাকলে যোগ করুন।
   হোম স্যাম্পল বুকিং ফর্ম আছে। নিশ্চিত সময় ল্যাব WhatsApp/ফোনে জানায়।
   বিকাশ/নগদ মার্চেন্ট নম্বর খালি থাকলে ফর্মে প্লেসহোল্ডার দেখায়।
*/
window.SITE = {
  name: "কেশবপুর প্যাথলজি",
  nameEn: "Keshabpur Pathology",
  url: "https://keshabpurpathology.com",
  facilityType: "বেসরকারি কনসালট্যান্সি ও ডায়াগনস্টিক সেন্টার",
  dghsCode: "10039539",
  area: "কেশবপুর বাজার, যশোর-৭৪৫০",
  locality: "Keshabpur",
  region: "Jashore",
  postalCode: "7450",
  country: "BD",
  address: "হসপিটাল রোড, কেশবপুর বাজার, কেশবপুর, যশোর-৭৪৫০",
  streetAddress: "হসপিটাল রোড, কেশবপুর বাজার",
  phoneDisplay: "০১৭১৬-৯৮০১১০",
  phoneTel: "01716980110",
  phone2Display: "০১৯১৬-৬৮৭৫১৫",
  phone2Tel: "01916687515",
  whatsapp: "01716980110",
  email: "",
  payments: ["ক্যাশ", "বিকাশ", "নগদ"],
  bkashMerchant: "",
  nagadMerchant: "",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1621.4014620211965!2d89.21521283715589!3d22.908426139137053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff6d0011ef6591%3A0x9c027a554594fa69!2sKeshabpur%20Pathology!5e0!3m2!1sen!2sbd!4v1795955711371!5m2!1sen!2sbd",
  mapLink: "https://www.google.com/maps/place/Keshabpur+Pathology/@22.9084261,89.2152128,17z",
  lat: "22.908426139137053",
  lng: "89.21521283715589",
  established: "",
  license: "",
  licenseCategory: "",
  licenseExpiry: "",
  youtube: "https://www.youtube.com/@KeshabpurPathology",
  whatsappMessage: "আমি টেস্ট করাতে চাই",
  homeCollection: true,
  serviceAreas: [
    "কেশবপুর পৌরসভা",
    "ত্রিমোহিনী",
    "সাগরদাঁড়ি",
    "মজিদপুর",
    "বিদ্যানন্দকাটি",
    "মঙ্গলকোট",
    "কেশবপুর",
    "পাঁজিয়া",
    "সুফলাকাটি",
    "গৌরিঘোনা",
    "সাতবাড়িয়া",
    "হাসানপুর"
  ],
  pathologist: {
    name: "",
    degrees: ""
  },
  officer: {
    name: "",
    phone: "",
    title: "দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তা",
    image: ""
  },
  doctors: [
    { name: "ডা. অনুপ কুমার বসু", degrees: "", specialty: "", bmdc: "", schedule: "", image: "images/dr/anupom.jpg" },
    { name: "ডা. পম্পা কুণ্ডু", degrees: "", specialty: "", bmdc: "", schedule: "", image: "images/dr/pumpa.jpg" },
    { name: "ডা. মো. সোওয়ান রেজওয়ান", degrees: "", specialty: "", bmdc: "", schedule: "", image: "images/dr/rejowan.jpg" }
  ],
  hours: [
    {
      label: "প্রতিদিন",
      time: "সকাল ৯টা থেকে রাত ৯টা খোলা",
      days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "21:00"
    }
  ],
  categories: [
    {
      id: "hematology",
      name: "হেমাটোলজি",
      summary: "রক্তের কোষ ও ব্লাড গ্রুপ",
      tests: [
        { name: "সিবিসি (CBC)", prep: "সাধারণ রুটিন পরীক্ষা। রিপোর্ট সাধারণত কয়েক ঘণ্টার মধ্যে।" },
        { name: "ব্লাড গ্রুপ ও আরএইচ", prep: "সাধারণত একই দিনে রিপোর্ট।" }
      ]
    },
    {
      id: "biochemistry",
      name: "বায়োকেমিস্ট্রি",
      summary: "সুগার, কিডনি, লিভার ও চর্বি",
      tests: [
        { name: "ফাস্টিং ব্লাড সুগার (FBS)", prep: "খালি পেটে (ফাস্টিং) নমুনা দিতে হয়।" },
        { name: "২ আওয়ার্স এবিএফ (2 hrs ABF)", prep: "খাবার গ্রহণের দুই ঘণ্টা পর নমুনা সংগ্রহ করা হয়।" },
        { name: "র‍্যান্ডম ব্লাড সুগার (RBS)", prep: "যেকোনো সময়ের রক্তের সুগার। খালি পেট বাধ্যতামূলক নয়।" },
        { name: "লিপিড প্রোফাইল", prep: "চিকিৎসকের নির্দেশনা অনুযায়ী ফাস্টিং বা খালি পেটে রক্তদান।" },
        { name: "সিরাম ক্রিয়েটিনিন", prep: "সাধারণ রুটিন পরীক্ষা। রিপোর্ট সাধারণত কয়েক ঘণ্টার মধ্যে।" },
        { name: "এসজিপিটি / এএলটি (SGPT / ALT)", prep: "সাধারণ রুটিন পরীক্ষা। রিপোর্ট সাধারণত কয়েক ঘণ্টার মধ্যে।" }
      ]
    },
    {
      id: "hormone",
      name: "হরমোন",
      summary: "থাইরয়েড",
      tests: [
        { name: "টিএসএইচ (TSH)", prep: "বিশেষায়িত পরীক্ষা। রিপোর্টে ১ থেকে ৩ দিন লাগতে পারে।" }
      ]
    },
    {
      id: "serology",
      name: "সেরোলজি",
      summary: "ডেঙ্গু",
      tests: [
        { name: "ডেঙ্গু এনএস১ (NS1)" },
        { name: "ডেঙ্গু আইসিটি (IgG ও IgM)" }
      ]
    },
    {
      id: "clinical",
      name: "ক্লিনিক্যাল প্যাথলজি",
      summary: "প্রস্রাব ও মল",
      tests: [
        { name: "ইউরিন আর/ই (R/M/E)", prep: "সাধারণ রুটিন পরীক্ষা। রিপোর্ট সাধারণত কয়েক ঘণ্টার মধ্যে।" },
        { name: "স্টুল আর/ই", prep: "পরিষ্কার শুকনো পাত্রে নমুনা দিন। পানি বা প্রস্রাব মেশাবেন না। ১ থেকে ২ ঘণ্টার মধ্যে ল্যাবে পৌঁছে দিন। আর/ই সাধারণত একই দিনে।" },
        { name: "স্টুল কালচার", prep: "পরিষ্কার শুকনো পাত্রে নমুনা দিন। পানি বা প্রস্রাব মেশাবেন না। কালচার রিপোর্টে ৪৮ থেকে ৭২ ঘণ্টা লাগে।" }
      ]
    }
  ],
  packages: [
    {
      name: "প্রাথমিক ডায়াবেটিক প্রোফাইল",
      nameEn: "Diabetic Basic",
      includes: ["ফাস্টিং ব্লাড সুগার", "ইউরিন আর/ই", "সিরাম ক্রিয়েটিনিন", "সিবিসি (CBC)"]
    },
    {
      name: "প্রাথমিক স্বাস্থ্য পরীক্ষা",
      nameEn: "Primary Wellness Panel",
      includes: ["সিবিসি (CBC)", "ব্লাড গ্রুপ ও আরএইচ", "র‍্যান্ডম ব্লাড সুগার", "সিরাম ক্রিয়েটিনিন", "ইউরিন আর/ই"]
    }
  ]
};
