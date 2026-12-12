import type { Lang } from "./i18n";

type LabelSet = Record<string, { ar: string; en: string }>;

const categoryLabels: LabelSet = {
  Boy: { ar: "طفل", en: "Boy" },
  Girl: { ar: "طفلة", en: "Girl" },
  Adult: { ar: "بالغ", en: "Adult" },
};

const trainingLabels: LabelSet = {
  Private: { ar: "خاص 1 على 1", en: "Private 1-on-1" },
  "Semi-Private": { ar: "شبه خاص", en: "Semi-Private" },
  Group: { ar: "جماعي صغير", en: "Small Group" },
};

const genderLabels: LabelSet = {
  Male: { ar: "ذكر", en: "Male" },
  Female: { ar: "أنثى", en: "Female" },
};

const categoryRules: Record<string, string[]> = {
  Male: ["Boy", "Adult"],
  Female: ["Girl", "Adult"],
};

function labelFor(labels: LabelSet, value: string, lang: Lang): string {
  return labels[value]?.[lang] ?? value;
}

export function bookingCategoryLabel(value: string, lang: Lang): string {
  return labelFor(categoryLabels, value, lang);
}

export function bookingTrainingLabel(value: string, lang: Lang): string {
  return labelFor(trainingLabels, value, lang);
}

export function bookingGenderLabel(value: string, lang: Lang): string {
  return labelFor(genderLabels, value, lang);
}

export function isCategoryCompatible(gender: string, category: string): boolean {
  if (!category) return false;
  if (!gender) return true;
  const allowed = categoryRules[gender];
  return allowed ? allowed.includes(category) : true;
}

export function categoriesForGender(gender: string): string[] {
  return categoryRules[gender] ?? ["Boy", "Girl", "Adult"];
}

export function bookingDateLabel(value: string, lang: Lang): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(`${value}T12:00:00+04:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-AE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dubai",
  }).format(date);
}

export function bookingTimeLabel(value: string, lang: Lang): string {
  const match = /^(\d{1,2}):(\d{2})/.exec(value);
  if (!match) return value;
  const date = new Date(`2000-01-01T${match[1].padStart(2, "0")}:${match[2]}:00+04:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-AE", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dubai",
  }).format(date);
}
