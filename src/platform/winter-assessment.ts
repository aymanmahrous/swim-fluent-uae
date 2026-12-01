import { operationalWhatsAppUrl } from "./public-business-config.ts";

export type WinterLanguage = "ar" | "en";

export type WinterAgeGroup = "child" | "adult" | "pod";
export type WinterComfort = "fearful" | "beginner" | "basics";
export type WinterGoal = "confidence" | "skill_fitness" | "structured";

export type WinterAssessmentAnswers = {
  age: WinterAgeGroup;
  comfort: WinterComfort;
  goal: WinterGoal;
};

type LocalizedLabel = Record<WinterLanguage, string>;

export interface WinterAssessmentOption<T extends string> {
  value: T;
  label: LocalizedLabel;
}

export const WINTER_AGE_OPTIONS: ReadonlyArray<WinterAssessmentOption<WinterAgeGroup>> = [
  { value: "child", label: { ar: "طفل", en: "Child" } },
  { value: "adult", label: { ar: "بالغ", en: "Adult" } },
  { value: "pod", label: { ar: "من أصحاب الهمم", en: "People of Determination" } },
];

export const WINTER_COMFORT_OPTIONS: ReadonlyArray<WinterAssessmentOption<WinterComfort>> = [
  { value: "fearful", label: { ar: "خوف أو توتر", en: "Fearful" } },
  { value: "beginner", label: { ar: "مبتدئ", en: "Beginner" } },
  { value: "basics", label: { ar: "يعرف الأساسيات", en: "Knows the basics" } },
];

export const WINTER_GOAL_OPTIONS: ReadonlyArray<WinterAssessmentOption<WinterGoal>> = [
  { value: "confidence", label: { ar: "بناء الثقة", en: "Confidence" } },
  { value: "skill_fitness", label: { ar: "المهارة واللياقة", en: "Skill & Fitness" } },
  {
    value: "structured",
    label: { ar: "تدريب فردي منظم", en: "Structured Individual Training" },
  },
];

function labelFor<T extends string>(
  options: ReadonlyArray<WinterAssessmentOption<T>>,
  value: T,
  language: WinterLanguage,
): string {
  return options.find((option) => option.value === value)?.label[language] ?? value;
}

const comfortNotes: Record<WinterComfort, LocalizedLabel> = {
  fearful: {
    ar: "نبدأ بخطوات هادئة لبناء الراحة داخل الماء قبل زيادة التحدي.",
    en: "We begin with calm steps to build comfort in the water before increasing the challenge.",
  },
  beginner: {
    ar: "نبدأ من الأساسيات: التنفس والطفو والحركة المنظمة.",
    en: "We start with the fundamentals: breathing, floating and structured movement.",
  },
  basics: {
    ar: "نبني على الأساسيات ونضيف التحكم والتقنية تدريجيًا.",
    en: "We build on the basics and add control and technique gradually.",
  },
};

const ageNotes: Record<WinterAgeGroup, LocalizedLabel> = {
  child: {
    ar: "المسار مناسب للأطفال مع تدرج واضح وتوجيه هادئ.",
    en: "This path is suitable for children with clear progression and calm guidance.",
  },
  adult: {
    ar: "المسار مناسب للبالغين من أي نقطة بداية.",
    en: "This path is suitable for adults starting from any point.",
  },
  pod: {
    ar: "لأصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم فقط.",
    en: "For People of Determination: safe, structured one-to-one aquatic and sports training only.",
  },
};

const goalTitles: Record<WinterGoal, Record<WinterAgeGroup, LocalizedLabel>> = {
  confidence: {
    child: {
      ar: "مسار الثقة المائية للأطفال",
      en: "Kids Water Confidence Path",
    },
    adult: {
      ar: "مسار الثقة المائية للبالغين",
      en: "Adult Water Confidence Path",
    },
    pod: {
      ar: "تدريب فردي هادئ لأصحاب الهمم",
      en: "Calm One-to-One Training for People of Determination",
    },
  },
  skill_fitness: {
    child: {
      ar: "مسار تعلم السباحة والمهارات",
      en: "Learn to Swim & Skills Path",
    },
    adult: {
      ar: "مسار التقنية واللياقة",
      en: "Technique & Fitness Path",
    },
    pod: {
      ar: "تدريب مائي ورياضي فردي منظم",
      en: "Structured One-to-One Aquatic & Sports Training",
    },
  },
  structured: {
    child: {
      ar: "تدريب فردي منظم للأطفال",
      en: "Structured One-to-One Kids Coaching",
    },
    adult: {
      ar: "تدريب فردي منظم للبالغين",
      en: "Structured One-to-One Adult Coaching",
    },
    pod: {
      ar: "تدريب مائي ورياضي فردي آمن ومنظّم",
      en: "Safe, Structured One-to-One Aquatic & Sports Training",
    },
  },
};

export interface WinterRecommendation {
  title: string;
  summary: string;
}

export function winterRecommendation(
  answers: WinterAssessmentAnswers,
  language: WinterLanguage,
): WinterRecommendation {
  const title = goalTitles[answers.goal][answers.age][language];
  const summary = [
    comfortNotes[answers.comfort][language],
    ageNotes[answers.age][language],
    language === "ar"
      ? "يبدأ المسار بتقييم أولي مجاني عبر واتساب قبل تأكيد الموعد."
      : "The path starts with a free initial assessment on WhatsApp before the appointment is confirmed.",
  ].join(" ");

  return { title, summary };
}

export function buildWinterAssessmentWhatsAppMessage(
  answers: WinterAssessmentAnswers,
  language: WinterLanguage,
): string {
  const recommendation = winterRecommendation(answers, language);
  const age = labelFor(WINTER_AGE_OPTIONS, answers.age, language);
  const comfort = labelFor(WINTER_COMFORT_OPTIONS, answers.comfort, language);
  const goal = labelFor(WINTER_GOAL_OPTIONS, answers.goal, language);

  if (language === "ar") {
    return [
      "مرحبًا كوتش أيمن،",
      "أريد حجز تقييم أولي مجاني لسباحة الشتاء في المشرف.",
      "",
      `الفئة العمرية: ${age}`,
      `الراحة في الماء: ${comfort}`,
      `الهدف: ${goal}`,
      `البرنامج المقترح: ${recommendation.title}`,
      "",
      "أرجو مراجعة المسار المناسب وتأكيد الموعد.",
    ].join("\n");
  }

  return [
    "Hello Coach Ayman,",
    "I would like to book a free initial assessment for winter swimming in Al Mushrif.",
    "",
    `Age group: ${age}`,
    `Comfort in water: ${comfort}`,
    `Goal: ${goal}`,
    `Recommended program: ${recommendation.title}`,
    "",
    "Please review the suitable path and confirm the appointment.",
  ].join("\n");
}

export function winterAssessmentWhatsAppUrl(
  answers: WinterAssessmentAnswers,
  language: WinterLanguage,
): string {
  return operationalWhatsAppUrl(buildWinterAssessmentWhatsAppMessage(answers, language));
}
