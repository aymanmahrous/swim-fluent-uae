import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  PUBLIC_BRAND,
  PUBLIC_BRAND_DESCRIPTOR,
  PUBLIC_BRAND_SHORT,
  PUBLIC_LOCATION,
  PUBLIC_POOL,
} from "../platform/public-business-config";

export type Lang = "ar" | "en";

type Dict = Record<string, { ar: string; en: string }>;

export const t = {
  brand: { ar: PUBLIC_BRAND.ar, en: PUBLIC_BRAND.en },
  brandShort: { ar: PUBLIC_BRAND_SHORT.ar, en: PUBLIC_BRAND_SHORT.en },
  brandDescriptor: { ar: PUBLIC_BRAND_DESCRIPTOR.ar, en: PUBLIC_BRAND_DESCRIPTOR.en },
  brandLocation: { ar: PUBLIC_LOCATION.ar, en: PUBLIC_LOCATION.en },
  brandPool: { ar: PUBLIC_POOL.ar, en: PUBLIC_POOL.en },
  bookingWhatsapp: { ar: "واتساب الحجز", en: "Booking WhatsApp" },
  managementPhone: { ar: "هاتف الإدارة", en: "Management phone" },
  tagline: { ar: "تدريب سباحة وثقة مائية في أبوظبي", en: "Swimming & Water Confidence Coaching in Abu Dhabi" },
  slogan: { ar: "كوتش أيمن معكم.. فلا خوف عليكم!", en: "Coach Ayman is with you — fear stays behind." },
  offer: { ar: "احجز تقييمك الأولي المجاني عبر واتساب", en: "Book your free initial assessment via WhatsApp" },
  book: { ar: "ابدأ رحلة السباحة", en: "Start Your Swim Journey" },
  bookNow: { ar: "احجز الآن", en: "Book now" },
  menu: { ar: "القائمة", en: "Menu" },
  closeMenu: { ar: "إغلاق القائمة", en: "Close menu" },
  privacy: { ar: "سياسة الخصوصية", en: "Privacy policy" },
  measurementSettings: { ar: "إعدادات القياس", en: "Measurement settings" },
  home: { ar: "الرئيسية", en: "Home" },
  admin: { ar: "لوحة التحكم", en: "Admin" },
  bookSession: { ar: "احجز تقييمك أو حصتك", en: "Book Your Assessment or Session" },
  fullName: { ar: "الاسم الكامل", en: "Full Name" },
  phone: { ar: "رقم الهاتف", en: "Phone Number" },
  gender: { ar: "الجنس", en: "Gender" },
  male: { ar: "ذكر", en: "Male" },
  female: { ar: "أنثى", en: "Female" },
  category: { ar: "الفئة", en: "Category" },
  boy: { ar: "طفل", en: "Boy" },
  girl: { ar: "طفلة", en: "Girl" },
  adult: { ar: "بالغ", en: "Adult" },
  neighborhood: { ar: "المنطقة", en: "Location" },
  other: { ar: "منطقة أخرى", en: "Other Location" },
  otherLabel: { ar: "اكتب اسم منطقتك", en: "Enter your location" },
  swamBefore: { ar: "هل سبق أن سبحت من قبل؟", en: "Have you swum before?" },
  afraid: { ar: "هل يوجد خوف أو توتر من الماء؟", en: "Is there fear or anxiety around water?" },
  yes: { ar: "نعم", en: "Yes" },
  no: { ar: "لا", en: "No" },
  trainingType: { ar: "نوع التدريب", en: "Training Type" },
  private: { ar: "خاص 1 على 1", en: "Private 1-on-1" },
  semi: { ar: "شبه خاص", en: "Semi-Private" },
  group: { ar: "جماعي صغير", en: "Small Group" },
  slot: { ar: "الوقت المبدئي المفضل", en: "Preferred Preliminary Time" },
  disclaimer: { ar: "السلامة والالتزام", en: "Safety & Commitment" },
  disclaimerText: { ar: "أوافق على تعليمات السلامة والتنظيم الخاصة بالتدريب، وعدم دخول المسبح قبل توجيه المدرب، والالتزام بتعليمات التجهيز والمواعيد وسياسة إعادة الجدولة.", en: "I agree to the coaching safety and operating rules, including no pool entry before coach instruction, required preparation, attendance rules, and the rescheduling policy." },
  agree: { ar: "أوافق على سياسة السلامة والتنظيم", en: "I agree to the safety and operating policy" },
  submit: { ar: "تأكيد طلب الحجز", en: "Confirm Booking Request" },
  success: { ar: "تم حفظ طلبك بنجاح. سنراجع الموعد ونتواصل معك عبر واتساب.", en: "Your request has been saved. We will review the slot and contact you on WhatsApp." },
  why: { ar: "الأمان أولاً، ثم المهارة", en: "Safety First, Then Skill" },
  feat1: { ar: "مجموعات صغيرة حقيقية", en: "Truly Small Groups" },
  feat1d: { ar: "4 أطفال كحد أقصى — توجيه شخصي واهتمام حقيقي لكل طفل.", en: "Max 4 children — personal guidance and real attention for every child." },
  feat2: { ar: "توجيه واضح وآمن", en: "Clear, Safe Guidance" },
  feat2d: { ar: "تركيز على السلامة والتقدم المنظم.", en: "Focus on safety and structured progress." },
  feat3: { ar: "داخل ICS المشرف — فرع المشرف", en: "Inside ICS Al Mushrif — Al Mushrif Branch" },
  feat3d: { ar: "مسبح داخلي دافئ مع حبال مسارات داخل ICS المشرف — فرع المشرف، أبوظبي.", en: "A warm indoor pool with lane ropes inside ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi." },
  feat4: { ar: "تقدم منظم في السباحة", en: "Structured Swimming Progress" },
  feat4d: { ar: "نبدأ من الخوف من الماء حتى السباحة الحرة.", en: "From water fear to freestyle swimming." },
  contactWA: { ar: "تابع على واتساب الحجز", en: "Continue on booking WhatsApp" },
  footer: { ar: `© 2026 ${PUBLIC_BRAND.ar}. جميع الحقوق محفوظة.`, en: `© 2026 ${PUBLIC_BRAND.en}. All rights reserved.` },
  adminLogin: { ar: "دخول المسؤول", en: "Admin Login" },
  password: { ar: "كلمة المرور", en: "Password" },
  login: { ar: "دخول", en: "Login" },
  logout: { ar: "خروج", en: "Logout" },
  bookings: { ar: "الحجوزات", en: "Bookings" },
  locations: { ar: "المناطق", en: "Locations" },
  pricing: { ar: "التسعير والمدة", en: "Pricing & Duration" },
  addLocation: { ar: "إضافة منطقة", en: "Add Location" },
  delete: { ar: "حذف", en: "Delete" },
  price: { ar: "السعر (درهم)", en: "Price (AED)" },
  duration: { ar: "المدة (دقيقة)", en: "Duration (min)" },
  save: { ar: "حفظ", en: "Save" },
  fearYes: { ar: "خوف من الماء", en: "Fear of water" },
  noFear: { ar: "لا يوجد خوف", en: "No fear" },
  wrongPass: { ar: "كلمة مرور خاطئة", en: "Wrong password" },
  status: { ar: "الحالة", en: "Status" },
  pending: { ar: "قيد الانتظار", en: "Pending" },
  confirmed: { ar: "مؤكد", en: "Confirmed" },
  completed: { ar: "مكتمل", en: "Completed" },
  heroEyebrow: { ar: `${PUBLIC_BRAND.ar} · المشرف، أبوظبي`, en: `${PUBLIC_BRAND.en} · Al Mushrif, Abu Dhabi` },
  heroTitle: { ar: "تعلّم السباحة بثقة داخل مسبح دافئ في أبوظبي", en: "Learn to Swim with Confidence in a Warm Abu Dhabi Pool" },
  heroBody: {
    ar: `في ${PUBLIC_BRAND.ar}، يقود كوتش أيمن تدريبًا خاصًا في مجموعات صغيرة لا تتجاوز 4 متدربين داخل ${PUBLIC_POOL.ar} في ICS المشرف — فرع المشرف، أبوظبي. نبدأ من نقطة البداية الحقيقية ونبني الثقة والمهارة بخطوات واضحة. احجز تقييمك الأولي المجاني عبر واتساب.`,
    en: `At ${PUBLIC_BRAND.en}, Coach Ayman leads private coaching in small groups of up to 4 learners inside a warm indoor pool with lane ropes at ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi. We start from the real starting point and build confidence and skill in clear steps. Book your free initial assessment via WhatsApp.`,
  },
  heroBookCta: { ar: "احجز تقييمك الأولي المجاني عبر واتساب", en: "Book your free initial assessment via WhatsApp" },
  heroLocationsCta: { ar: "شاهد مواقع التدريب", en: "View Training Locations" },
  winterNav: { ar: "سباحة الشتاء", en: "Winter swimming" },
  heatedPoolNav: { ar: "المسبح الدافئ والسلامة", en: "Heated pool & safety" },
  programsNav: { ar: "البرامج", en: "Programs" },
  kidsNav: { ar: "سباحة الأطفال", en: "Kids swimming" },
  adultsNav: { ar: "البالغون والخوف من الماء", en: "Adults & fear of water" },
  podNav: { ar: "أصحاب الهمم", en: "People of Determination" },
  privateNav: { ar: "تدريب خاص 1 على 1", en: "Private 1-on-1" },
  parentGuideNav: { ar: "دليل الأهل", en: "Parent guide" },
  footerPrograms: { ar: "صفحات البرامج", en: "Program pages" },
  winterEyebrow: { ar: "المشرف · مسبح داخلي دافئ", en: "Al Mushrif · Warm indoor pool" },
  winterTitle: {
    ar: "سباحة الشتاء في مسبح مغطى دافئ — المشرف",
    en: "Winter Swimming in a Warm Indoor Pool — Al Mushrif",
  },
  winterBody: {
    ar: "تدرّب طوال الشتاء داخل مسبح نصف أولمبي مغطى ودافئ في المشرف، مع مسار تدريب هادئ ومنظم للأطفال والبالغين وأصحاب الهمم (تدريب مائي ورياضي فقط).",
    en: "Train all winter in a warm, covered semi-Olympic pool in Al Mushrif, with calm structured coaching for children, adults and People of Determination (aquatic and sports training only).",
  },
  winterAgeGroups: {
    ar: "أطفال · بالغون · أصحاب الهمم",
    en: "Kids · Adults · People of Determination",
  },
  winterAssessmentTitle: { ar: "تقييم سريع من 3 أسئلة", en: "3-question quick assessment" },
  winterAssessmentBody: {
    ar: "اختر ثلاث إجابات بسيطة لتحصل على توصية أولية، ثم احجز تقييمك الأولي المجاني عبر واتساب.",
    en: "Choose three simple answers to get an initial recommendation, then book your free initial assessment via WhatsApp.",
  },
  winterCta: { ar: "ابدأ التقييم السريع", en: "Start the quick assessment" },
  coachExperience: { ar: "خبرة تدريبية في أبوظبي", en: "Experienced coaching in Abu Dhabi" },
  viewPrograms: { ar: "استكشف البرامج", en: "Explore Programs" },
  viewPricing: { ar: "الأسئلة الشائعة", en: "FAQ" },
  assessment: { ar: "تقييم أولي", en: "Initial Assessment" },
  assessmentValue: { ar: "مناقشة أولية لمعرفة نقطة البداية", en: "Initial conversation to understand your starting point" },
  session: { ar: "مدة الحصة", en: "Session Duration" },
  abuDhabi: { ar: "أبوظبي", en: "Abu Dhabi" },
  coverage: { ar: "موقع المشرف", en: "Al Mushrif location" },
  programsTitle: { ar: "برامج تبدأ من احتياجك الحقيقي", en: "Programs Built Around Your Real Need" },
  programsBody: { ar: "اختيار البرنامج النهائي يتم بعد فهم الهدف والخبرة السابقة ومستوى الراحة داخل الماء.", en: "The final coaching path is chosen after understanding your goal, previous experience, and comfort in the water." },
  programLearn: { ar: "تعلم السباحة", en: "Learn to Swim" },
  programLearnD: { ar: "تأسيس منظم للتنفس والطفو والحركة والثقة.", en: "Structured foundations for breathing, floating, movement, and confidence." },
  programConfidence: { ar: "التغلب على خوف الماء", en: "Water Confidence" },
  programConfidenceD: { ar: "تدرج هادئ وآمن لبناء السيطرة وتقليل التوتر داخل الماء.", en: "A calm, safe progression to build control and reduce anxiety in water." },
  programPerformance: { ar: "تطوير الأداء", en: "Technique & Performance" },
  programPerformanceD: { ar: "تحسين التقنية والكفاءة والتحمل حسب المستوى والهدف.", en: "Improve technique, efficiency, and endurance based on your level and goal." },
  coachTitle: { ar: "كوتش أيمن", en: "Coach Ayman" },
  coachBody: { ar: `يجمع أسلوب التدريب في ${PUBLIC_BRAND.ar} بين الوضوح والانضباط والهدوء. الهدف ليس تنفيذ حركة فقط، بل فهم الماء والسيطرة على الجسم وبناء ثقة يمكن الحفاظ عليها.`, en: `The coaching approach at ${PUBLIC_BRAND.en} combines clarity, discipline, and calm. The goal is not just to copy a movement, but to understand the water, control the body, and build lasting confidence.` },
  coachProfileCta: { ar: "تعرّف على كوتش أيمن", en: "Meet Coach Ayman" },
  coachQuote: { ar: "الخوف لا يُكسر بالقوة. يُفهم أولاً، ثم نتحرك خطوة صحيحة بعد خطوة.", en: "Fear is not beaten by force. We understand it first, then take one correct step at a time." },
  wizardIntro: { ar: "أربع خطوات قصيرة تساعدنا على فهمك قبل التواصل.", en: "Four short steps help us understand you before we contact you." },
  requiredHint: { ar: "الحقول المعلّمة بعلامة * مطلوبة قبل المتابعة.", en: "Fields marked with * are required before continuing." },
  completeRequired: { ar: "أكمل الحقول المطلوبة:", en: "Complete the required fields:" },
  selectGenderFirst: { ar: "اختر الجنس أولًا لتظهر لك الفئة المناسبة فقط.", en: "Choose gender first to see only the matching category." },
  selectDateFirst: { ar: "اختر اليوم أولًا لعرض الأوقات المتاحة.", en: "Choose a day first to see available times." },
  stepAbout: { ar: "بياناتك", en: "About You" },
  stepProfile: { ar: "الحالة", en: "Profile" },
  stepProfileGoal: { ar: "الحالة والتدريب", en: "Profile & Coaching" },
  stepGoal: { ar: "التدريب", en: "Coaching" },
  stepTime: { ar: "الموعد", en: "Time" },
  stepConfirm: { ar: "التأكيد", en: "Confirm" },
  next: { ar: "التالي", en: "Next" },
  back: { ar: "السابق", en: "Back" },
  selectDate: { ar: "اختر اليوم", en: "Choose a Day" },
  selectedSummary: { ar: "ملخص الطلب", en: "Request Summary" },
  settingsUnavailable: { ar: "الحجز متوقف مؤقتًا حتى يتم تحميل إعدادات النشاط من الخادم.", en: "Booking is temporarily unavailable until business settings load from the server." },
  requestSaved: { ar: "تم حفظ الطلب في النظام", en: "Request saved in the system" },
  whatsappOptional: { ar: "يمكنك الآن متابعة التواصل عبر واتساب.", en: "You can now continue the conversation on WhatsApp." },
  faqTitle: { ar: "الأسئلة الشائعة", en: "Frequently Asked Questions" },
  faqQ1: { ar: "هل التدريب مناسب للمبتدئين تمامًا؟", en: "Is the coaching suitable for complete beginners?" },
  faqA1: { ar: "نعم، التدريب مصمم للبدء من نقطة الصفر مع أساسيات التنفس والطفو والحركة.", en: "Yes, coaching is designed to start from zero with breathing, floating, and movement basics." },
  faqQ2: { ar: "هل يمكن التعامل مع الخوف من الماء؟", en: "Can fear of water be addressed?" },
  faqA2: { ar: "نعم، نتعامل مع الخوف من الماء بتدرج هادئ وآمن يبني الثقة خطوة بخطوة.", en: "Yes, fear of water is addressed with a calm, gradual progression that builds confidence step by step." },
  faqQ3: { ar: "ما الفرق بين التدريب الخاص والجماعي؟", en: "What's the difference between Private and Group training?" },
  faqA3: { ar: "التدريب الخاص فردي بالكامل مع الكوتش، بينما التدريب الجماعي يجمع عدة متدربين في نفس الحصة.", en: "Private training is fully one-on-one with the coach, while Group training includes several learners in the same session." },
  faqQ4: { ar: "ما الحد الأقصى لعدد المتدربين في المجموعة؟", en: "What is the maximum group size?" },
  faqA4: { ar: "الحد الأقصى للمجموعة الواحدة هو 4 متدربين.", en: "The maximum size for one group is 4 learners." },
  faqQ5: { ar: "كم تستغرق الحصة الواحدة؟", en: "How long is a session?" },
  faqA5: { ar: "مدة الحصة التدريبية العادية 45 دقيقة.", en: "A standard swimming lesson is 45 minutes." },
  faqQ6: { ar: "أين تقام الحصص؟", en: "Where are sessions held?" },
  faqA6: { ar: "تقام الحصص في موقع واحد معتمد حاليًا في أبوظبي: ICS المشرف — فرع المشرف، أبوظبي.", en: "Sessions are currently held at one approved Abu Dhabi location: ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi." },
  faqQ7: { ar: "هل يعني إرسال النموذج تأكيد الموعد؟", en: "Does submitting the form confirm my appointment?" },
  faqA7: { ar: "لا، إرسال النموذج هو طلب حجز فقط، ولا يعني تأكيد الموعد تلقائيًا. سيتواصل الفريق معك لتأكيد الموعد.", en: "No, submitting the form is a booking request only and does not automatically confirm an appointment. Our team will contact you to confirm." },
} satisfies Dict;

export type TranslationKey = keyof typeof t;

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (key: TranslationKey) => string;
  dir: "rtl" | "ltr";
}

interface LangProviderProps {
  children: ReactNode;
  initialLang?: Lang;
  persistPreference?: boolean;
}

const LangCtx = createContext<Ctx | null>(null);
const LAST_PUBLIC_LANGUAGE_KEY = "relaxfix:public-language";

function savedLanguage(key: string): Lang | null {
  if (typeof window === "undefined") return null;
  try {
    const value = localStorage.getItem(key);
    return value === "ar" || value === "en" ? value : null;
  } catch {
    return null;
  }
}

function storeLanguage(key: string, value: Lang): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // The language still applies to this page view when storage is unavailable.
  }
}

export function LangProvider({
  children,
  initialLang = "ar",
  persistPreference = true,
}: LangProviderProps) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    if (!persistPreference) {
      setLangState(initialLang);
      storeLanguage(LAST_PUBLIC_LANGUAGE_KEY, initialLang);
      return;
    }
    const remembered = savedLanguage(LAST_PUBLIC_LANGUAGE_KEY) ?? savedLanguage("lang");
    if (remembered) setLangState(remembered);
  }, [initialLang, persistPreference]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (persistPreference) {
      storeLanguage("lang", l);
      storeLanguage(LAST_PUBLIC_LANGUAGE_KEY, l);
    }
  };

  const tr = (key: TranslationKey) => t[key]?.[lang] ?? String(key);
  return (
    <LangCtx.Provider value={{ lang, setLang, tr, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang outside provider");
  return ctx;
}
