import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Target,
  ThermometerSun,
  UserRound,
  Users,
  Waves,
} from "lucide-react";
import { useState } from "react";
import {
  BOOKING_WHATSAPP_DISPLAY,
  GENERAL_AVAILABILITY,
  MANAGEMENT_WHATSAPP_DISPLAY,
  MANAGEMENT_WHATSAPP_E164,
  PUBLIC_BRAND,
  PUBLIC_LOCATION,
  PUBLIC_POOL,
  TRAINING_LOCATIONS,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";
import {
  PROGRAM_CAMPAIGNS,
  programAssessmentWhatsAppUrl,
  programRecommendation,
  type ProgramAssessmentAnswers,
  type ProgramCampaignId,
  type ProgramLanguage,
} from "../platform/program-campaigns";

const sharedCopy = {
  ar: {
    home: PUBLIC_BRAND.ar,
    quickCta: "ابدأ التقييم السريع",
    locationCta: "المكان والمواعيد",
    assessmentEyebrow: "تقييم سريع من 3 أسئلة",
    stepPrefix: "السؤال",
    stepOf: "من",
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
    faqEyebrow: "قبل الحجز",
    faqTitle: "أسئلة شائعة قبل التقييم",
    faqBody: "إجابات قصيرة تساعدك على معرفة ما يحدث قبل الحجز وبعده.",
    howTitle: "ماذا يحدث بعد التقييم؟",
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
    quickCta: "Start the quick assessment",
    locationCta: "Location and hours",
    assessmentEyebrow: "3-question quick assessment",
    stepPrefix: "Question",
    stepOf: "of",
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
    faqEyebrow: "Before booking",
    faqTitle: "Pre-assessment FAQ",
    faqBody: "Short answers to help you know what happens before and after booking.",
    howTitle: "What happens after the assessment?",
    locationTitle: "Location and hours",
    locationBody:
      `Inside ${PUBLIC_LOCATION.en}, in a warm indoor pool with lane ropes. Pool availability and the appointment time are reviewed before confirmation.`,
    hoursTitle: "General availability",
    hoursNote:
      "These are general availability hours, not a guarantee of pool availability. An appointment is confirmed only after the schedule and conflicts are reviewed.",
    mapCta: "Open the location in Google Maps",
    locationDetailsCta: "Al Mushrif location details",
  },
} as const;

const highlightIcons = {
  "kids-swimming-al-mushrif": [Waves, ThermometerSun, Users],
  "adults-swimming-abu-dhabi": [HeartHandshake, Waves, Target],
  "people-of-determination-swimming": [ShieldCheck, Waves, ThermometerSun],
  "private-swimming-al-mushrif": [UserRound, ThermometerSun, Target],
  "parent-swim-guide-abu-dhabi": [BookOpen, HelpCircle, Users],
  "al-mushrif-heated-pool": [ThermometerSun, Waves, Users],
} as const;

const location = TRAINING_LOCATIONS[0];

export function ProgramLandingPage({
  campaignId,
  language,
}: {
  campaignId: ProgramCampaignId;
  language: ProgramLanguage;
}) {
  const campaign = PROGRAM_CAMPAIGNS[campaignId];
  const text = sharedCopy[language];
  const page = {
    hero: campaign.hero[language],
    highlights: campaign.highlights[language],
    assessment: campaign.assessment,
  };
  const isArabic = language === "ar";
  const [{ step, answers }, setAssessment] = useState<{
    step: number;
    answers: Partial<ProgramAssessmentAnswers>;
  }>({ step: 0, answers: {} });

  const completeAnswers: ProgramAssessmentAnswers | null =
    answers.age && answers.comfort && answers.goal
      ? { age: answers.age, comfort: answers.comfort, goal: answers.goal }
      : null;
  const recommendation = completeAnswers
    ? programRecommendation(campaignId, completeAnswers, language)
    : null;
  const whatsappHref = completeAnswers
    ? programAssessmentWhatsAppUrl(campaignId, completeAnswers, language)
    : "#assessment";

  const currentStep = step < 3 ? page.assessment.steps[step] : null;
  const selectedValue = currentStep ? answers[currentStep.key] : undefined;
  const HeroIcon = highlightIcons[campaignId][0];

  function selectAnswer(value: string) {
    if (step >= 3) return;
    const key = page.assessment.steps[step].key;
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
        age: page.assessment.steps[0].options.find((option) => option.value === completeAnswers.age)
          ?.label[language],
        comfort: page.assessment.steps[1].options.find(
          (option) => option.value === completeAnswers.comfort,
        )?.label[language],
        goal: page.assessment.steps[2].options.find(
          (option) => option.value === completeAnswers.goal,
        )?.label[language],
      }
    : null;

  const howSteps = isArabic
    ? [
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
      ]
    : [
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
      ];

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
          <nav
            aria-label={isArabic ? "مسار الصفحة" : "Breadcrumb"}
            className="text-sm text-white/70"
          >
            <Link to={isArabic ? "/" : "/en"} className="font-semibold text-white hover:underline">
              {text.home}
            </Link>
            <span aria-hidden="true"> · </span>
            <span>{campaign.seo[language].breadcrumb}</span>
          </nav>

          <div className="mt-10 max-w-4xl animate-float-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur-xl sm:text-sm">
              <HeroIcon className="h-4 w-4 text-gold" aria-hidden="true" />
              {page.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-balance text-4xl font-black leading-[1.08] sm:text-6xl">
              {page.hero.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 sm:text-xl">
              {page.hero.body}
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
              {page.hero.pills.map((pill) => (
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
          {page.highlights.map((highlight, index) => {
            const Icon = highlightIcons[campaignId][index];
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

      {campaign.standards ? (
        <section className="bg-deep py-14 text-white sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">
                {campaign.standards.eyebrow[language]}
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                {campaign.standards.title[language]}
              </h2>
              <p className="mt-4 leading-8 text-white/75">
                {campaign.standards.body[language]}
              </p>
            </div>
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {campaign.standards.items.map((item) => (
                <li
                  key={item.title[language]}
                  className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-5"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-aqua" aria-hidden="true" />
                  <div>
                    <h3 className="font-black text-white">{item.title[language]}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/70">{item.body[language]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {campaign.faq ? (
        <section className="bg-muted/55 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">
                {text.faqEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">{text.faqTitle}</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-8 text-muted-foreground">
                {text.faqBody}
              </p>
            </div>
            <div className="mt-8 grid gap-3">
              {campaign.faq.map((item) => (
                <details
                  key={item.question[language]}
                  className="group rounded-2xl border border-border bg-card p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black [&::-webkit-details-marker]:hidden">
                    {item.question[language]}
                    <span
                      aria-hidden="true"
                      className="text-xl text-primary transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-border pt-3 text-sm leading-7 text-muted-foreground">
                    {item.answer[language]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="assessment" className="scroll-mt-24 bg-muted/55 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">
              {text.assessmentEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              {page.assessment.title[language]}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-muted-foreground">
              {page.assessment.body[language]}
            </p>
          </div>

          <div className="mt-8 rounded-[2rem] border border-border bg-card p-5 shadow-elegant sm:p-8">
            <ol className="grid grid-cols-3 gap-2" aria-label={page.assessment.title[language]}>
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
                      {page.assessment.steps[index].shortLabel[language]}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-7 border-t border-border pt-7" aria-live="polite">
              {step < 3 && currentStep ? (
                <div key={step} className="animate-float-in">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                    {text.stepPrefix} {step + 1} {text.stepOf} 3
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{currentStep.title[language]}</h3>
                  <div
                    className="mt-5 grid gap-3 sm:grid-cols-3"
                    role="group"
                    aria-label={currentStep.title[language]}
                  >
                    {currentStep.options.map((option) => (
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
                        {option.label[language]}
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
                <p className="text-end text-xs font-semibold text-muted-foreground">
                  {text.tapHint}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
        <h2 className="text-3xl font-black sm:text-4xl">{text.howTitle}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {howSteps.map((item, index) => (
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
            {campaign.managementPhone ? (
              <div className="rounded-xl border border-border bg-muted/40 p-4">
                <p className="text-xs font-bold text-muted-foreground">
                  {isArabic ? "هاتف الإدارة" : "Management phone"}
                </p>
                <a
                  href={`tel:${MANAGEMENT_WHATSAPP_E164}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm font-black text-deep"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {MANAGEMENT_WHATSAPP_DISPLAY}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
