import { Link } from "@tanstack/react-router";
import { Clock3, ExternalLink, Mail, MapPin, MessageCircle, Users } from "lucide-react";
import { useLang } from "../lib/i18n";
import {
  GENERAL_AVAILABILITY,
  MANAGEMENT_WHATSAPP_DISPLAY,
  MANAGEMENT_WHATSAPP_E164,
  OPERATIONAL_EMAIL,
  PUBLIC_PRICING,
  TRAINING_LOCATIONS,
  WHATSAPP_DISPLAY,
  operationalWhatsAppUrl,
  type TrainingLocationStatus,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";

const statusCopy: Record<TrainingLocationStatus, { ar: string; en: string; className: string }> = {
  available: { ar: "متاح", en: "Available", className: "bg-emerald-500/10 text-emerald-700" },
  "limited-availability": { ar: "توفر محدود", en: "Limited availability", className: "bg-amber-500/10 text-amber-800" },
  "temporarily-unavailable": { ar: "غير متاح مؤقتًا", en: "Temporarily unavailable", className: "bg-slate-500/10 text-slate-700" },
};

export function RevenueSections() {
  const { lang } = useLang();
  const isArabic = lang === "ar";
  const copy = isArabic
    ? {
        eyebrow: "مجموعة صغيرة واهتمام أكبر",
        title: "تدريب واضح يبدأ من نقطة البداية الحقيقية",
        body: "نقدم تدريب الأطفال ضمن مجموعات صغيرة لا تتجاوز 4 أطفال، بما يتيح توجيهًا أوضح وتجربة أكثر هدوءًا وثقة. أرسل طلب تقييم أولي أو تواصل عبر واتساب الحجز، ثم نراجع مستوى المتدرب وتوفر الموقع والموعد قبل تأكيد الحجز.",
        pricing: "مطابقة البرنامج",
        group: `تدريب الأطفال داخل مجموعة صغيرة (بحد أقصى ${PUBLIC_PRICING.groupMaxSize})`,
        pod: "للأطفال من أصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم.",
        bookingNote: "لا نعرض أسعارًا ثابتة على الموقع. نوضح تفاصيل البرنامج المناسب بعد مراجعة الهدف ونقطة البداية والتوفر.",
        assessmentCta: "احجز تقييمك الأولي المجاني عبر واتساب",
        locationFacility: "مسبح داخلي دافئ مع حبال مسارات + توفر محدود",
        locationsTrust: "داخل ICS المشرف — فرع المشرف، أبوظبي — بيئة آمنة ومغلقة للأطفال",
        locationsEyebrow: "أبوظبي · المشرف",
        locations: "موقع التدريب",
        locationsIntro: "موقع التدريب المعتمد حاليًا هو ICS المشرف — فرع المشرف، أبوظبي، داخل مسبح داخلي دافئ مع حبال مسارات. أرسل طلب تقييم أولي وسنراجع مستوى المتدرب وتوفر الموقع والموعد قبل تأكيد الحجز.",
        swimmingLessonsLink: "دروس السباحة في أبوظبي",
        coachLink: "كوتش أيمن",
        locationDetails: "تفاصيل موقع التدريب",
        maps: "فتح في Google Maps",
        assessment: "اطلب التقييم عبر النموذج",
        whatsapp: "واتساب الحجز",
        hours: "ساعات التوفر العامة",
        availabilityNote: "هذه ساعات توفر عامة وليست ضمانًا لتوفر الموقع. لا يُؤكد الموعد إلا بعد فحص جدول الموقع والتعارضات.",
        contact: "التواصل والحجز",
        contactBody: "يمكنك إرسال طلب التقييم من النموذج أو التواصل عبر واتساب الحجز. إرسال الطلب لا يعني أن الموعد أصبح مؤكدًا.",
        email: "البريد الرسمي",
        nonMedical: "المعلومات العامة لا تمثل تشخيصًا أو علاجًا طبيًا، والحالات الطارئة يجب توجيهها إلى خدمات الطوارئ المختصة.",
      }
    : {
        eyebrow: "Small group, greater attention",
        title: "Clear coaching that starts from the learner’s real starting point",
        body: "Children’s coaching is offered in small groups of no more than four, allowing for clearer guidance and a calmer, more confident learning experience. Submit an initial assessment request or continue on booking WhatsApp; the learner’s level, location availability and appointment time are reviewed before any booking is confirmed.",
        pricing: "Program matching",
        group: `Children’s small-group coaching (up to ${PUBLIC_PRICING.groupMaxSize})`,
        pod: "For People of Determination: safe, structured one-to-one aquatic and sports training.",
        bookingNote: "We do not publish static prices on the website. Program details are shared after reviewing the goal, starting point and availability.",
        assessmentCta: "Book your free initial assessment via WhatsApp",
        locationFacility: "Warm indoor pool with lane ropes + limited availability",
        locationsTrust: "Inside ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi — a safe, enclosed environment for children",
        locationsEyebrow: "Abu Dhabi · Al Mushrif",
        locations: "Training location",
        locationsIntro: "The currently approved training location is ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi, in a warm indoor pool with lane ropes. Submit an initial assessment request and we will review the learner’s level, location availability and appointment time before confirming the booking.",
        swimmingLessonsLink: "Swimming lessons in Abu Dhabi",
        coachLink: "Coach Ayman",
        locationDetails: "Training location details",
        maps: "Open in Google Maps",
        assessment: "Request via the form",
        whatsapp: "Booking WhatsApp",
        hours: "General availability",
        availabilityNote: "These are general availability hours, not a guarantee for the location. An appointment is confirmed only after the location calendar and conflicts are checked.",
        contact: "Contact and booking",
        contactBody: "Submit the assessment form or continue on booking WhatsApp. Sending a request does not mean the appointment is confirmed.",
        email: "Official email",
        nonMedical: "General information is not medical diagnosis or treatment. Emergencies must be directed to the appropriate emergency services.",
      };

  return (
    <>
      <section id="pricing" className="bg-deep py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-aqua">{copy.eyebrow}</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <h2 className="text-3xl font-black sm:text-5xl">{copy.title}</h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/75">{copy.body}</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-gold" aria-hidden="true" />
                <h3 className="text-xl font-black">{copy.pricing}</h3>
              </div>
              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-deep/35 px-4 py-3">
                  <p className="text-sm font-bold leading-6 text-white/80">{copy.group}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-deep/35 px-4 py-3">
                  <p className="text-sm font-bold leading-6 text-white/80">{copy.pod}</p>
                </div>
              </div>
              <p className="mt-4 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm leading-6 text-white/80">
                {copy.bookingNote}
              </p>
              <a
                href={operationalWhatsAppUrl(
                  isArabic
                    ? "مرحبًا، أريد حجز تقييم أولي مجاني ومراجعة البرنامج المناسب."
                    : "Hello, I would like to book a free initial assessment and review the suitable program.",
                )}
                target="_blank"
                rel="noreferrer"
                onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-black text-white transition hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {copy.assessmentCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="locations" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-deep">{copy.locationsEyebrow}</p>
          <h2 className="mt-4 text-3xl font-black sm:text-5xl">{copy.locations}</h2>
          <p className="mt-5 text-base leading-8 text-muted-foreground">{copy.locationsIntro}</p>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-black">
            <Link to="/swimming-lessons-abu-dhabi" className="text-primary hover:underline">
              {copy.swimmingLessonsLink}
            </Link>
            <Link to="/coach-ayman" className="text-primary hover:underline">
              {copy.coachLink}
            </Link>
          </p>
          <p className="mt-3 text-sm font-bold leading-7 text-deep">{copy.locationsTrust}</p>
        </div>
        <div className={`mt-10 grid gap-5 ${TRAINING_LOCATIONS.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : "max-w-xl"}`}>
          {TRAINING_LOCATIONS.map((location) => {
            const status = statusCopy[location.status];
            const message = isArabic
              ? `مرحبًا، أريد طلب تقييم أولي في ${location.displayName}.`
              : `Hello, I would like to request an initial assessment at ${location.displayName}.`;
            return (
              <article key={location.id} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><MapPin className="h-6 w-6" aria-hidden="true" /></div>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${status.className}`}>{isArabic ? status.ar : status.en}</span>
                </div>
                <h3 className="mt-5 text-xl font-black">{location.displayName}</h3>
                <div className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
                  <p>{isArabic ? GENERAL_AVAILABILITY.weekend.ar : GENERAL_AVAILABILITY.weekend.en}</p>
                  <p>{isArabic ? GENERAL_AVAILABILITY.weekdays.ar : GENERAL_AVAILABILITY.weekdays.en}</p>
                  <p className="font-semibold text-deep">{copy.locationFacility}</p>
                </div>
                <div className="mt-6 grid gap-2">
                  <Link
                    to="/locations/$locationId"
                    params={{ locationId: location.id }}
                    className="inline-flex items-center justify-center rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm font-black text-primary transition hover:border-primary hover:bg-primary/10"
                  >
                    {copy.locationDetails}
                  </Link>
                  <a href={location.shortUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-black hover:bg-muted">{copy.maps} <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
                  <a href="#book" className="inline-flex items-center justify-center rounded-xl bg-deep px-4 py-3 text-sm font-black text-white">{copy.assessment}</a>
                  <a href={operationalWhatsAppUrl(message)} target="_blank" rel="noreferrer" onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-black text-white transition hover:bg-emerald-800"><MessageCircle className="h-4 w-4" aria-hidden="true" /> {copy.whatsapp}</a>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8 rounded-3xl border border-border bg-muted/60 p-6">
          <div className="flex items-center gap-3 font-black"><Clock3 className="h-5 w-5 text-primary" aria-hidden="true" /> {copy.hours}</div>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.availabilityNote}</p>
        </div>
      </section>

      <section id="contact" className="bg-muted/55 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black sm:text-5xl">{copy.contact}</h2>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">{copy.contactBody}</p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">{copy.nonMedical}</p>
          </div>
          <div className="grid gap-3">
            <a href={operationalWhatsAppUrl()} target="_blank" rel="noreferrer" onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 font-black"><MessageCircle className="h-6 w-6 text-emerald-600" aria-hidden="true" /><span>{copy.whatsapp}: <span dir="ltr">{WHATSAPP_DISPLAY}</span></span></a>
            <a href={`tel:${MANAGEMENT_WHATSAPP_E164}`} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 font-black"><span>{isArabic ? "رقم الإدارة" : "Management"}: <span dir="ltr">{MANAGEMENT_WHATSAPP_DISPLAY}</span></span></a>
            <a href={`mailto:${OPERATIONAL_EMAIL}`} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 font-black"><Mail className="h-6 w-6 text-primary" aria-hidden="true" /><span>{copy.email}: {OPERATIONAL_EMAIL}</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
