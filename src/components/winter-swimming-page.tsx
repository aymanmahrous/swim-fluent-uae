import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  RotateCcw,
  Snowflake,
  ThermometerSun,
  Users,
  Waves,
} from "lucide-react";
import { useState } from "react";
import {
  BOOKING_WHATSAPP_DISPLAY,
  GENERAL_AVAILABILITY,
  PUBLIC_BRAND,
  PUBLIC_LOCATION,
  PUBLIC_POOL,
  TRAINING_LOCATIONS,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";
import {
  WINTER_AGE_OPTIONS,
  WINTER_COMFORT_OPTIONS,
  WINTER_GOAL_OPTIONS,
  winterAssessmentWhatsAppUrl,
  winterRecommendation,
  type WinterAgeGroup,
  type WinterAssessmentAnswers,
  type WinterComfort,
  type WinterGoal,
  type WinterLanguage,
} from "../platform/winter-assessment";

type WinterAnswerValue = WinterAgeGroup | WinterComfort | WinterGoal;

const copy = {
  ar: {
    home: PUBLIC_BRAND.ar,
    breadcrumb: "سباحة الشتاء — المشرف",
    eyebrow: "المشرف · أبوظبي · مسبح داخلي دافئ",
    title: "سباحة الشتاء في مسبح مغطى دافئ — المشرف",
    body: `تدرّب طوال الشتاء داخل ${PUBLIC_POOL.ar} في ${PUBLIC_LOCATION.ar}، مع تدريب هادئ ومنظم للأطفال والبالغين وأصحاب الهمم (تدريب مائي ورياضي فقط).`,
    quickCta: "ابدأ التقييم السريع",
    locationCta: "المكان والمواعيد",
    heroPills: [
      "مسبح نصف أولمبي مغطى ودافئ",
      "تدريب منظم وهادئ",
      "أطفال · بالغون · أصحاب الهمم",
    ],
    highlights: [
      {
        title: "الشتاء لا يوقف التدريب",
        body: "مسبح نصف أولمبي مغطى ودافئ داخل ICS Al Mushrif، مناسب لمواصلة التدريب خلال أشهر الشتاء.",
      },
      {
        title: "مسار واضح من نقطة البداية",
        body: "نبدأ من مستوى الراحة في الماء، ثم نبني الثقة والحركة والتقنية بخطوات منظمة وهادئة.",
      },
      {
        title: "للأطفال والبالغين وأصحاب الهمم",
        body: "تدريب سباحة رياضي فقط. لأصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم.",
      },
    ],
    assessmentEyebrow: "تقييم سريع من 3 أسئلة",
    assessmentTitle: "اعرف البرنامج الأنسب في 3 خطوات",
    assessmentBody:
      "اختر إجابة واحدة في كل خطوة. بعد ثلاث نقرات ستظهر لك توصية أولية وزر واحد للحجز عبر واتساب.",
    stepPrefix: "السؤال",
    stepOf: "من",
    questionShortLabels: ["الفئة", "الراحة", "الهدف"],
    questionTitles: [
      "ما الفئة العمرية؟",
      "ما مستوى الراحة في الماء؟",
      "ما الهدف الأساسي؟",
    ],
    tapHint: "اختر إجابة واحدة للمتابعة تلقائيًا.",
    back: "السابق",
    resultReady: "توصيتك الأولية جاهزة",
    resultLabel: "ملخص التوصية",
    answerLabels: {
      age: "الفئة العمرية",
      comfort: "الراحة في الماء",
      goal: "الهدف",
    },
    cta: "احجز تقييمك الأولي المجاني عبر واتساب",
    bookingNote:
      "لا نعرض أسعارًا ثابتة على الموقع. يفتح الزر واتساب الحجز برسالة تحتوي إجاباتك الثلاث، ثم يراجع الفريق المسار المناسب والتوفر قبل تأكيد الموعد.",
    restart: "تعديل الإجابات",
    howTitle: "ماذا يحدث بعد التقييم؟",
    howSteps: [
      {
        title: "أجب عن 3 أسئلة",
        body: "اختر الفئة العمرية ومستوى الراحة والهدف. لا تحتاج إلى إدخال بيانات شخصية هنا.",
      },
      {
        title: "افتح واتساب الحجز",
        body: `يفتح الزر رسالة جاهزة إلى واتساب الحجز على ${BOOKING_WHATSAPP_DISPLAY} تحتوي إجاباتك الثلاث.`,
      },
      {
        title: "راجع الموعد مع الفريق",
        body: "يراجع الفريق المسار المناسب وتوفر المسبح والموعد قبل تأكيد الحجز.",
      },
    ],
    locationTitle: "المكان والمواعيد",
    locationBody: `داخل ${PUBLIC_LOCATION.ar}، في ${PUBLIC_POOL.ar}. نراجع توفر المسبح والموعد قبل تأكيد الحجز.`,
    hoursTitle: "ساعات التوفر العامة",
    hoursNote:
      "هذه ساعات توفر عامة وليست ضمانًا لتوفر المسبح. لا يُؤكد الموعد إلا بعد مراجعة الجدول والتعارضات.",
    mapCta: "افتح الموقع في Google Maps",
    locationDetailsCta: "تفاصيل موقع المشرف",
  },
  en: {
    home: PUBLIC_BRAND.en,
    breadcrumb: "Winter Swimming — Al Mushrif",
    eyebrow: "Al Mushrif · Abu Dhabi · Warm indoor pool",
    title: "Winter Swimming in a Warm Indoor Pool — Al Mushrif",
    body: `Train all winter in a warm, covered semi-Olympic pool with lane ropes at ${PUBLIC_LOCATION.en}, with calm structured coaching for children, adults and People of Determination (aquatic and sports training only).`,
    quickCta: "Start the quick assessment",
    locationCta: "Location and hours",
    heroPills: [
      "Warm, covered semi-Olympic pool",
      "Calm, structured coaching",
      "Kids · Adults · People of Determination",
    ],
    highlights: [
      {
        title: "Winter does not stop training",
        body: "A warm, covered semi-Olympic pool inside ICS Al Mushrif, suitable for continuing coaching through the winter months.",
      },
      {
        title: "A clear path from the starting point",
        body: "We begin with the learner’s comfort in the water, then build confidence, movement and technique in calm, structured steps.",
      },
      {
        title: "For children, adults and People of Determination",
        body: "Sports swimming coaching only. For People of Determination: safe, structured one-to-one aquatic and sports training.",
      },
    ],
    assessmentEyebrow: "3-question quick assessment",
    assessmentTitle: "Find the suitable program in 3 steps",
    assessmentBody:
      "Choose one answer at each step. After three taps, you will see an initial recommendation and one button to continue on WhatsApp.",
    stepPrefix: "Question",
    stepOf: "of",
    questionShortLabels: ["Age", "Comfort", "Goal"],
    questionTitles: [
      "What is the age group?",
      "What is the comfort level in the water?",
      "What is the main goal?",
    ],
    tapHint: "Choose one answer to continue automatically.",
    back: "Back",
    resultReady: "Your initial recommendation is ready",
    resultLabel: "Recommendation summary",
    answerLabels: {
      age: "Age group",
      comfort: "Comfort in water",
      goal: "Goal",
    },
    cta: "Book your free initial assessment via WhatsApp",
    bookingNote:
      "We do not publish static prices on the website. The button opens booking WhatsApp with a message containing your three answers; the team then reviews the suitable path and availability before confirming the appointment.",
    restart: "Edit answers",
    howTitle: "What happens after the assessment?",
    howSteps: [
      {
        title: "Answer 3 questions",
        body: "Choose the age group, comfort level and goal. You do not need to enter personal details here.",
      },
      {
        title: "Open booking WhatsApp",
        body: `The button opens a ready message to booking WhatsApp at ${BOOKING_WHATSAPP_DISPLAY} containing your three answers.`,
      },
      {
        title: "Review the appointment with the team",
        body: "The team reviews the suitable path, pool availability and appointment time before confirming the booking.",
      },
    ],
    locationTitle: "Location and hours",
    locationBody: `Inside ${PUBLIC_LOCATION.en}, in a ${PUBLIC_POOL.en.toLowerCase()}. Pool availability and the appointment time are reviewed before confirmation.`,
    hoursTitle: "General availability",
    hoursNote:
      "These are general availability hours, not a guarantee of pool availability. An appointment is confirmed only after the schedule and conflicts are reviewed.",
    mapCta: "Open the location in Google Maps",
    locationDetailsCta: "Al Mushrif location details",
  },
} as const;

const location = TRAINING_LOCATIONS[0];

export function WinterSwimmingPage({ language }: { language: WinterLanguage }) {
  const text = copy[language];
  const isArabic = language === "ar";
  const [{ step, answers }, setAssessment] = useState<{
    step: number;
    answers: Partial<WinterAssessmentAnswers>;
  }>({ step: 0, answers: {} });

  const completeAnswers: WinterAssessmentAnswers | null =
    answers.age && answers.comfort && answers.goal
      ? { age: answers.age, comfort: answers.comfort, goal: answers.goal }
      : null;
  const recommendation = completeAnswers
    ? winterRecommendation(completeAnswers, language)
    : null;
  const whatsappHref = completeAnswers
    ? winterAssessmentWhatsAppUrl(completeAnswers, language)
    : "#assessment";

  const optionSets = [WINTER_AGE_OPTIONS, WINTER_COMFORT_OPTIONS, WINTER_GOAL_OPTIONS];
  const currentOptions =
    step < 3
      ? optionSets[step].map((option) => ({
          value: option.value as WinterAnswerValue,
          label: option.label[language],
        }))
      : [];
  const selectedValue =
    step === 0 ? answers.age : step === 1 ? answers.comfort : answers.goal;

  function selectAnswer(value: WinterAnswerValue) {
    if (step >= 3) return;
    const key = (["age", "comfort", "goal"] as const)[step];
    setAssessment((current) => {
      if (current.step !== step || current.step >= 3) return current;
      return {
        step: current.step + 1,
        answers: { ...current.answers, [key]: value },
      };
    });
  }

  function goBack() {
    setAssessment((current) => ({ ...current, step: Math.max(0, current.step - 1) }));
  }

  function restart() {
    setAssessment({ step: 0, answers: {} });
  }

  const answerValues = completeAnswers
    ? {
        age: WINTER_AGE_OPTIONS.find((option) => option.value === completeAnswers.age)?.[
          "label"
        ][language],
        comfort: WINTER_COMFORT_OPTIONS.find(
          (option) => option.value === completeAnswers.comfort,
        )?.label[language],
        goal: WINTER_GOAL_OPTIONS.find((option) => option.value === completeAnswers.goal)
          ?.label[language],
      }
    : null;

  return (
    <main
      lang={isArabic ? "ar-AE" : "en-AE"}
      dir={isArabic ? "rtl" : "ltr"}
      className="overflow-hidden"
    >
      <section className="relative isolate overflow-hidden bg-deep text-white">
        <div aria-hidden="true" className="absolute inset-0 gradient-hero opacity-90" />
        <div
          aria-hidden="true"
          className="absolute -end-24 -top-24 h-72 w-72 rounded-full bg-aqua/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
          <nav aria-label={isArabic ? "مسار الصفحة" : "Breadcrumb"} className="text-sm text-white/70">
            <Link to={isArabic ? "/" : "/en"} className="font-semibold text-white hover:underline">
              {text.home}
            </Link>
            <span aria-hidden="true"> · </span>
            <span>{text.breadcrumb}</span>
          </nav>

          <div className="mt-10 max-w-4xl animate-float-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur-xl sm:text-sm">
              <Snowflake className="h-4 w-4 text-gold" aria-hidden="true" />
              {text.eyebrow}
            </p>
            <h1 className="mt-6 text-balance text-4xl font-black leading-[1.08] sm:text-6xl">
              {text.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 sm:text-xl">
              {text.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#assessment"
                className="inline-flex items-center justify-center gap-2 rounded-2xl gradient-gold px-7 py-4 font-black text-deep shadow-gold transition hover:-translate-y-1"
              >
                {text.quickCta}
                <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </a>
              <a
                href="#location"
                className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-7 py-4 font-bold backdrop-blur transition hover:bg-white/15"
              >
                {text.locationCta}
              </a>
            </div>
            <ul className="mt-9 grid gap-3 sm:grid-cols-3">
              {text.heroPills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-white/85 backdrop-blur"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {text.highlights.map((highlight, index) => {
            const Icon = [ThermometerSun, Waves, Users][index];
            return (
              <article
                key={highlight.title}
                className="rounded-3xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-aqua shadow-glow">
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-black">{highlight.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{highlight.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="assessment" className="scroll-mt-24 bg-muted/55 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">
              {text.assessmentEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{text.assessmentTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-muted-foreground">
              {text.assessmentBody}
            </p>
          </div>

          <div className="mt-8 rounded-[2rem] border border-border bg-card p-5 shadow-elegant sm:p-8">
            <ol className="grid grid-cols-3 gap-2" aria-label={text.assessmentTitle}>
              {[0, 1, 2].map((index) => {
                const active = step === index;
                const done = step > index;
                return (
                  <li key={index} className="text-center">
                    <span
                      className={`mx-auto grid h-9 w-9 place-items-center rounded-full text-xs font-black transition ${
                        done
                          ? "bg-primary text-primary-foreground"
                          : active
                            ? "bg-deep text-white ring-4 ring-primary/15"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : index + 1}
                    </span>
                    <span
                      className={`mt-2 hidden text-xs font-bold sm:block ${
                        active || done ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {text.questionShortLabels[index]}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-7 border-t border-border pt-7" aria-live="polite">
              {step < 3 ? (
                <div key={step} className="animate-float-in">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                    {text.stepPrefix} {step + 1} {text.stepOf} 3
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{text.questionTitles[step]}</h3>
                  <div
                    className="mt-5 grid gap-3 sm:grid-cols-3"
                    role="group"
                    aria-label={text.questionTitles[step]}
                  >
                    {currentOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => selectAnswer(option.value)}
                        aria-pressed={selectedValue === option.value}
                        className={`min-h-14 rounded-2xl border-2 px-4 py-3 text-sm font-black transition ${
                          selectedValue === option.value
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-background hover:border-primary/50"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : completeAnswers && recommendation && answerValues ? (
                <div className="animate-float-in">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-xs font-black text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {text.resultReady}
                  </div>
                  <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-muted-foreground">
                    {text.resultLabel}
                  </p>
                  <h3 className="mt-2 text-2xl font-black sm:text-3xl">{recommendation.title}</h3>
                  <p className="mt-3 leading-8 text-muted-foreground">{recommendation.summary}</p>

                  <dl className="mt-6 grid gap-2 sm:grid-cols-3">
                    {(["age", "comfort", "goal"] as const).map((key) => (
                      <div key={key} className="rounded-2xl bg-muted/70 p-4">
                        <dt className="text-xs font-bold text-muted-foreground">
                          {text.answerLabels[key]}
                        </dt>
                        <dd className="mt-1 text-sm font-black">{answerValues[key]}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => emitPublicCtaClick("booking_section_whatsapp", language)}
                    className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 text-center text-sm font-black text-white transition hover:bg-emerald-800 sm:text-base"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {text.cta}
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-xs leading-6 text-muted-foreground">{text.bookingNote}</p>
                  <button
                    type="button"
                    onClick={restart}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-bold transition hover:bg-muted"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {text.restart}
                  </button>
                </div>
              ) : null}
            </div>

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-bold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                {text.back}
              </button>
              {step < 3 && (
                <p className="text-end text-xs font-semibold text-muted-foreground">{text.tapHint}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
        <h2 className="text-3xl font-black sm:text-4xl">{text.howTitle}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {text.howSteps.map((item, index) => (
            <li key={item.title} className="rounded-3xl border border-border bg-card p-6">
              <span className="text-sm font-black text-primary">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-black">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="location" className="scroll-mt-24 bg-muted/55 py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:px-6 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">
              {text.locationTitle}
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{location.displayName}</h2>
            <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">{text.locationBody}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-2 text-sm font-black">
                  <Clock3 className="h-5 w-5 text-primary" aria-hidden="true" />
                  {text.hoursTitle}
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  <li>{GENERAL_AVAILABILITY.weekend[language]}</li>
                  <li>{GENERAL_AVAILABILITY.weekdays[language]}</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-2 text-sm font-black">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                  {location.displayName}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Abu Dhabi, United Arab Emirates
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 text-muted-foreground">{text.hoursNote}</p>
          </div>

          <div className="grid content-start gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <a
              href={location.shortUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-deep px-4 py-3 text-sm font-black text-white"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {text.mapCta}
            </a>
            <Link
              to={isArabic ? "/locations/$locationId" : "/en/locations/$locationId"}
              params={{ locationId: location.id }}
              className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-3 text-sm font-black hover:bg-muted"
            >
              {text.locationDetailsCta}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
