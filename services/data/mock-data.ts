export const SAMARQAND_TUMANLARI = [
  "Samarqand tumani",
  "Kattaqo'rg'on tumani",
  "Urgut tumani",
  "Pastdarg'om tumani",
  "Ishtixon tumani",
  "Payariq tumani",
  "Bulung'ur tumani",
  "Jomboy tumani",
  "Nurobod tumani",
  "Qo'shrabot tumani",
  "Oqdaryo tumani",
  "Toyloq tumani",
] as const;

export type SamarqandTuman = typeof SAMARQAND_TUMANLARI[number];

export interface Uy {
  id: string;
  nomi: string;
  tur: "jiloy" | "nejiloy";
  manzil: string;
  tuman: SamarqandTuman;
  egasi: string;
  status: "band" | "bosh" | "muddat_yaqin";
  shartnomaMuddat: string;
  xonalar: number;
  maydon: number;
}

export interface Fuqaro {
  id: string;
  ism: string;
  jshshir: string;
  telefon: string;
  ijtimoiyHolat: string;
  tuman: SamarqandTuman;
  uyId?: string;
  arizalarSoni: number;
}

export interface Ariza {
  id: string;
  fuqaroId: string;
  fuqaroIsm: string;
  tur: string;
  sana: string;
  status: "korib_chiqilmoqda" | "tasdiqlandi" | "rad_etildi";
  izoh: string;
  tuman: SamarqandTuman;
}

export interface Shartnoma {
  id: string;
  fuqaroId: string;
  fuqaroIsm: string;
  uyId: string;
  uyNomi: string;
  tuman: SamarqandTuman;
  boshlanish: string;
  tugash: string;
  status: "faol" | "muddat_yaqin" | "tugagan";
  summa: number;
}

export interface AITavsiya {
  id: string;
  xabar: string;
  tur: "ogohlantirish" | "tavsiya" | "xavf";
  sana: string;
}

// ─── 10 ta UY ────────────────────────────────────────────────────────────────
export const uylar: Uy[] = [
  { id: "1",  nomi: "Yangi Hayot — 14A",        tur: "jiloy",   manzil: "Samarqand t., Registon ko'chasi 14A",       tuman: "Samarqand tumani",    egasi: "Rahimov Jasur Baxtiyorovich",    status: "band",         shartnomaMuddat: "2027-03-01", xonalar: 3, maydon: 72  },
  { id: "2",  nomi: "Mehribon Oila — 5B",        tur: "jiloy",   manzil: "Kattaqo'rg'on t., Mustaqillik ko'ch. 5B",  tuman: "Kattaqo'rg'on tumani", egasi: "Toshpo'latova Dilnoza Hamidovna", status: "band",         shartnomaMuddat: "2026-06-15", xonalar: 2, maydon: 54  },
  { id: "3",  nomi: "Baxt Uyi — 8",              tur: "jiloy",   manzil: "Urgut t., Markaziy ko'cha 8",               tuman: "Urgut tumani",         egasi: "Xoliqov Sardor Ulug'bekovich",   status: "muddat_yaqin", shartnomaMuddat: "2026-05-10", xonalar: 4, maydon: 95  },
  { id: "4",  nomi: "Yoshlar Uyi — 3",           tur: "jiloy",   manzil: "Pastdarg'om t., Navoiy ko'ch. 3",          tuman: "Pastdarg'om tumani",   egasi: "Nazarova Mohira Aliyevna",       status: "band",         shartnomaMuddat: "2027-01-20", xonalar: 2, maydon: 48  },
  { id: "5",  nomi: "Ijtimoiy Himoya — 22",      tur: "jiloy",   manzil: "Ishtixon t., Bog'ishamol ko'ch. 22",       tuman: "Ishtixon tumani",      egasi: "Qodirov Mansur Ravshanbek o'g'li", status: "band",       shartnomaMuddat: "2027-04-30", xonalar: 3, maydon: 68  },
  { id: "6",  nomi: "Navbahor — 14",             tur: "jiloy",   manzil: "Payariq t., Mustaqillik ko'ch. 14",        tuman: "Payariq tumani",       egasi: "Usmonova Feruza Bekmurodovna",   status: "band",         shartnomaMuddat: "2026-09-01", xonalar: 1, maydon: 36  },
  { id: "7",  nomi: "Nurafshon — 7",             tur: "jiloy",   manzil: "Bulung'ur t., Bog'ishamol ko'ch. 7",       tuman: "Bulung'ur tumani",     egasi: "Mirzayev Otabek Hamidovich",     status: "muddat_yaqin", shartnomaMuddat: "2026-05-25", xonalar: 3, maydon: 78  },
  { id: "8",  nomi: "Oila Baxti — 19",           tur: "jiloy",   manzil: "Jomboy t., Markaziy ko'cha 19",            tuman: "Jomboy tumani",        egasi: "Ergasheva Zulfiya Normatovna",   status: "band",         shartnomaMuddat: "2027-02-14", xonalar: 2, maydon: 52  },
  { id: "9",  nomi: "Saodat Uyi — 11",           tur: "jiloy",   manzil: "Nurobod t., Bobur ko'ch. 11",              tuman: "Nurobod tumani",       egasi: "",                               status: "bosh",         shartnomaMuddat: "",           xonalar: 3, maydon: 70  },
  { id: "10", nomi: "Markaziy Savdo — 1",        tur: "nejiloy", manzil: "Oqdaryo t., Amir Temur ko'ch. 1",          tuman: "Oqdaryo tumani",       egasi: "Hamidov Laziz Sobirovich",       status: "band",         shartnomaMuddat: "2026-11-01", xonalar: 0, maydon: 120 },
];

// ─── 10 ta FUQARO ─────────────────────────────────────────────────────────────
export const fuqarolar: Fuqaro[] = [
  { id: "1",  ism: "Rahimov Jasur Baxtiyorovich",       jshshir: "31205890120045", telefon: "+998 90 123 45 67", ijtimoiyHolat: "Kam ta'minlangan oila",      tuman: "Samarqand tumani",     uyId: "1",  arizalarSoni: 2 },
  { id: "2",  ism: "Toshpо'latova Dilnoza Hamidovna",   jshshir: "42305670340012", telefon: "+998 91 234 56 78", ijtimoiyHolat: "Ko'p bolali oila",           tuman: "Kattaqo'rg'on tumani", uyId: "2",  arizalarSoni: 1 },
  { id: "3",  ism: "Xoliqov Sardor Ulug'bekovich",      jshshir: "30108900450023", telefon: "+998 93 345 67 89", ijtimoiyHolat: "Nogironligi bor",            tuman: "Urgut tumani",         uyId: "3",  arizalarSoni: 3 },
  { id: "4",  ism: "Nazarova Mohira Aliyevna",          jshshir: "41207890560034", telefon: "+998 94 456 78 90", ijtimoiyHolat: "Yolg'iz ona",                tuman: "Pastdarg'om tumani",   uyId: "4",  arizalarSoni: 1 },
  { id: "5",  ism: "Qodirov Mansur Ravshanbek o'g'li",  jshshir: "29506780670045", telefon: "+998 95 567 89 01", ijtimoiyHolat: "Ijtimoiy yordamga muhtoj",   tuman: "Ishtixon tumani",      uyId: "5",  arizalarSoni: 2 },
  { id: "6",  ism: "Usmonova Feruza Bekmurodovna",      jshshir: "40603670780056", telefon: "+998 97 678 90 12", ijtimoiyHolat: "Zo'ravonlikdan jabrlangan",  tuman: "Payariq tumani",       uyId: "6",  arizalarSoni: 4 },
  { id: "7",  ism: "Mirzayev Otabek Hamidovich",        jshshir: "31102560890067", telefon: "+998 99 789 01 23", ijtimoiyHolat: "Kam ta'minlangan oila",      tuman: "Bulung'ur tumani",     uyId: "7",  arizalarSoni: 1 },
  { id: "8",  ism: "Ergasheva Zulfiya Normatovna",      jshshir: "42201450900078", telefon: "+998 90 890 12 34", ijtimoiyHolat: "Ko'p bolali oila",           tuman: "Jomboy tumani",        uyId: "8",  arizalarSoni: 2 },
  { id: "9",  ism: "Karimov Bobur Sherzod o'g'li",      jshshir: "30512780910089", telefon: "+998 88 901 23 45", ijtimoiyHolat: "Nogironligi bor",            tuman: "Nurobod tumani",       uyId: undefined, arizalarSoni: 1 },
  { id: "10", ism: "Hamidova Nargiza Toxirovna",        jshshir: "41809670920090", telefon: "+998 77 012 34 56", ijtimoiyHolat: "Yolg'iz ona",                tuman: "Qo'shrabot tumani",    uyId: undefined, arizalarSoni: 2 },
];

// ─── 10 ta ARIZA ──────────────────────────────────────────────────────────────
export const arizalar: Ariza[] = [
  { id: "1",  fuqaroId: "1",  fuqaroIsm: "Rahimov Jasur Baxtiyorovich",      tur: "Uy olish uchun ariza",  sana: "2026-01-10", status: "tasdiqlandi",       izoh: "Kam ta'minlangan oila sifatida uy ajratildi",         tuman: "Samarqand tumani"     },
  { id: "2",  fuqaroId: "2",  fuqaroIsm: "Toshpо'latova Dilnoza Hamidovna",  tur: "Ijara uzaytirish",      sana: "2026-02-05", status: "tasdiqlandi",       izoh: "Shartnoma 1 yilga uzaytirildi",                       tuman: "Kattaqo'rg'on tumani" },
  { id: "3",  fuqaroId: "3",  fuqaroIsm: "Xoliqov Sardor Ulug'bekovich",     tur: "Ta'mirlash murojaat",   sana: "2026-02-18", status: "korib_chiqilmoqda", izoh: "Uy ta'mirlash bo'yicha murojaat ko'rib chiqilmoqda",   tuman: "Urgut tumani"         },
  { id: "4",  fuqaroId: "4",  fuqaroIsm: "Nazarova Mohira Aliyevna",         tur: "Uy olish uchun ariza",  sana: "2026-01-25", status: "tasdiqlandi",       izoh: "Yolg'iz ona sifatida ijtimoiy uy ajratildi",          tuman: "Pastdarg'om tumani"   },
  { id: "5",  fuqaroId: "5",  fuqaroIsm: "Qodirov Mansur Ravshanbek o'g'li", tur: "Uy olish uchun ariza",  sana: "2026-03-01", status: "tasdiqlandi",       izoh: "Ijtimoiy yordamga muhtoj sifatida tasdiqlandi",        tuman: "Ishtixon tumani"      },
  { id: "6",  fuqaroId: "6",  fuqaroIsm: "Usmonova Feruza Bekmurodovna",     tur: "Murojaat yuborish",     sana: "2026-03-12", status: "rad_etildi",        izoh: "Hujjatlar to'liq emas, qayta topshirish kerak",        tuman: "Payariq tumani"       },
  { id: "7",  fuqaroId: "7",  fuqaroIsm: "Mirzayev Otabek Hamidovich",       tur: "Ijara uzaytirish",      sana: "2026-03-20", status: "korib_chiqilmoqda", izoh: "Ijara muddatini uzaytirishni so'radi",                 tuman: "Bulung'ur tumani"     },
  { id: "8",  fuqaroId: "8",  fuqaroIsm: "Ergasheva Zulfiya Normatovna",     tur: "Uy olish uchun ariza",  sana: "2026-02-28", status: "tasdiqlandi",       izoh: "Ko'p bolali oila sifatida navbatga qo'yildi",          tuman: "Jomboy tumani"        },
  { id: "9",  fuqaroId: "9",  fuqaroIsm: "Karimov Bobur Sherzod o'g'li",     tur: "Uy olish uchun ariza",  sana: "2026-04-01", status: "korib_chiqilmoqda", izoh: "Nogironligi bor, birinchi navbatda ko'rib chiqiladi",  tuman: "Nurobod tumani"       },
  { id: "10", fuqaroId: "10", fuqaroIsm: "Hamidova Nargiza Toxirovna",       tur: "Murojaat yuborish",     sana: "2026-04-05", status: "korib_chiqilmoqda", izoh: "Yolg'iz ona, ijtimoiy yordam so'ralmoqda",             tuman: "Qo'shrabot tumani"    },
];

// ─── 8 ta SHARTNOMA ───────────────────────────────────────────────────────────
export const shartnomalar: Shartnoma[] = [
  { id: "1", fuqaroId: "1",  fuqaroIsm: "Rahimov Jasur Baxtiyorovich",      uyId: "1",  uyNomi: "Yangi Hayot — 14A",   tuman: "Samarqand tumani",     boshlanish: "2024-03-01", tugash: "2027-03-01", status: "faol",         summa: 450000 },
  { id: "2", fuqaroId: "2",  fuqaroIsm: "Toshpо'latova Dilnoza Hamidovna",  uyId: "2",  uyNomi: "Mehribon Oila — 5B",  tuman: "Kattaqo'rg'on tumani", boshlanish: "2024-06-15", tugash: "2026-06-15", status: "muddat_yaqin", summa: 320000 },
  { id: "3", fuqaroId: "3",  fuqaroIsm: "Xoliqov Sardor Ulug'bekovich",     uyId: "3",  uyNomi: "Baxt Uyi — 8",        tuman: "Urgut tumani",         boshlanish: "2024-05-10", tugash: "2026-05-10", status: "muddat_yaqin", summa: 580000 },
  { id: "4", fuqaroId: "4",  fuqaroIsm: "Nazarova Mohira Aliyevna",         uyId: "4",  uyNomi: "Yoshlar Uyi — 3",     tuman: "Pastdarg'om tumani",   boshlanish: "2025-01-20", tugash: "2027-01-20", status: "faol",         summa: 280000 },
  { id: "5", fuqaroId: "5",  fuqaroIsm: "Qodirov Mansur Ravshanbek o'g'li", uyId: "5",  uyNomi: "Ijtimoiy Himoya — 22",tuman: "Ishtixon tumani",      boshlanish: "2025-04-30", tugash: "2027-04-30", status: "faol",         summa: 410000 },
  { id: "6", fuqaroId: "6",  fuqaroIsm: "Usmonova Feruza Bekmurodovna",     uyId: "6",  uyNomi: "Navbahor — 14",       tuman: "Payariq tumani",       boshlanish: "2024-09-01", tugash: "2026-09-01", status: "muddat_yaqin", summa: 210000 },
  { id: "7", fuqaroId: "7",  fuqaroIsm: "Mirzayev Otabek Hamidovich",       uyId: "7",  uyNomi: "Nurafshon — 7",       tuman: "Bulung'ur tumani",     boshlanish: "2024-05-25", tugash: "2026-05-25", status: "muddat_yaqin", summa: 470000 },
  { id: "8", fuqaroId: "8",  fuqaroIsm: "Ergasheva Zulfiya Normatovna",     uyId: "8",  uyNomi: "Oila Baxti — 19",     tuman: "Jomboy tumani",        boshlanish: "2025-02-14", tugash: "2027-02-14", status: "faol",         summa: 310000 },
];

// ─── AI TAVSIYALAR ────────────────────────────────────────────────────────────
export const aiTavsiyalar: AITavsiya[] = [
  { id: "1", xabar: "Urgut tumanida ijtimoiy uy talabi 15% oshgan — yangi obyekt qurilishi tavsiya etiladi",          tur: "tavsiya",        sana: "2026-04-05" },
  { id: "2", xabar: "Nurobod tumanida 1 ta uy bo'sh turibdi — tezkor taqsimot amalga oshirilsin",                    tur: "tavsiya",        sana: "2026-04-05" },
  { id: "3", xabar: "3 ta shartnoma muddati tugashiga 30 kundan kam qoldi — egalariga xabar yuborilsin",             tur: "ogohlantirish",  sana: "2026-04-04" },
  { id: "4", xabar: "Payariq tumanidagi fuqaro hujjatlari to'liq emas — tekshirish tavsiya etiladi",                 tur: "xavf",           sana: "2026-04-04" },
  { id: "5", xabar: "Samarqand tumanida 1 ta uyda boshqa shaxs yashayotgani aniqlandi — tergov boshlash kerak",      tur: "xavf",           sana: "2026-04-03" },
];

// ─── NAVBAT ───────────────────────────────────────────────────────────────────
export const navbatRoyxati = [
  { tartib: 1, ism: "Karimov Bobur Sherzod o'g'li",      toifa: "Nogironligi bor",           ball: 94, sana: "2026-01-15", tuman: "Nurobod tumani"       as SamarqandTuman },
  { tartib: 2, ism: "Hamidova Nargiza Toxirovna",         toifa: "Yolg'iz ona",               ball: 91, sana: "2026-01-22", tuman: "Qo'shrabot tumani"    as SamarqandTuman },
  { tartib: 3, ism: "Ergasheva Zulfiya Normatovna",       toifa: "Ko'p bolali oila",          ball: 88, sana: "2026-02-01", tuman: "Jomboy tumani"        as SamarqandTuman },
  { tartib: 4, ism: "Xoliqov Sardor Ulug'bekovich",       toifa: "Nogironligi bor",           ball: 85, sana: "2026-02-10", tuman: "Urgut tumani"         as SamarqandTuman },
  { tartib: 5, ism: "Rahimov Jasur Baxtiyorovich",        toifa: "Kam ta'minlangan oila",     ball: 82, sana: "2026-02-20", tuman: "Samarqand tumani"     as SamarqandTuman },
];

// ─── YER UCHASTKALARI ─────────────────────────────────────────────────────────
export const yerUchastkalari = [
  { id: "1", nomi: "Samarqand 14-A",    maydon: 600,  status: "bosh"             as const, tur: "jiloy",   manzil: "Samarqand viloyati, Samarqand tumani",     tuman: "Samarqand tumani"     as SamarqandTuman },
  { id: "2", nomi: "Urgut 7-B",         maydon: 1200, status: "band"             as const, tur: "nejiloy", manzil: "Samarqand viloyati, Urgut tumani",          tuman: "Urgut tumani"         as SamarqandTuman },
  { id: "3", nomi: "Kattaqo'rg'on 22",  maydon: 450,  status: "boshqa_tashkilot" as const, tur: "yer",     manzil: "Samarqand viloyati, Kattaqo'rg'on tumani", tuman: "Kattaqo'rg'on tumani" as SamarqandTuman },
  { id: "4", nomi: "Pastdarg'om 3",     maydon: 800,  status: "bosh"             as const, tur: "jiloy",   manzil: "Samarqand viloyati, Pastdarg'om tumani",   tuman: "Pastdarg'om tumani"   as SamarqandTuman },
  { id: "5", nomi: "Ishtixon 11-C",     maydon: 350,  status: "band"             as const, tur: "jiloy",   manzil: "Samarqand viloyati, Ishtixon tumani",      tuman: "Ishtixon tumani"      as SamarqandTuman },
];
