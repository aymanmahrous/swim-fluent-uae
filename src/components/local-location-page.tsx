import { Link } from "@tanstack/react-router";
import {
  GENERAL_AVAILABILITY,
  PUBLIC_BRAND,
  PUBLIC_POOL,
  TRAINING_LOCATIONS,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";
import type { BranchPageData } from "../lib/branch-seo";

const copy = {
  ar: {
    breadcrumbAria: "مسار الصفحة",
    breadcrumbCurrent: "تفاصيل موقع التدريب",
    tagline: `${PUBLIC_BRAND.ar} · كوتش أيمن · أبوظبي`,
    locationLabel: "موقع التدريب",
    summary: `كوتش أيمن · تدريب سباحة في أبوظبي · ${PUBLIC_POOL.ar} · حصص خاصة ومجموعات صغيرة حتى 4 متدربين`,
    cta: "احجز تقييمك الأولي المجاني عبر واتساب",
    map: "عرض الموقع على الخريطة",
    faq: "الأسئلة الشائعة",
    learnMore: "اعرف أكثر عن التدريب في أبوظبي",
    lessonsLink: "دروس السباحة في أبوظبي",
    coachLink: "كوتش أيمن",
    otherLocations: "مواقع تدريب أخرى في أبوظبي",
    home: `العودة إلى ${PUBLIC_BRAND.ar}`,
    whatsappMessage: (name: string) =>
      `مرحبًا، أرغب في حجز تقييم أولي مجاني لتعليم السباحة في ${name} - أبوظبي.`,
  },
  en: {
    breadcrumbAria: "Breadcrumb",
    breadcrumbCurrent: "Training location details",
    tagline: `${PUBLIC_BRAND.en} · Coach Ayman · Abu Dhabi`,
    locationLabel: "Training location",
    summary: `Coach Ayman · Swimming coaching in Abu Dhabi · ${PUBLIC_POOL.en} · Private lessons and small groups of up to 4 learners`,
    cta: "Book your free initial assessment via WhatsApp",
    map: "View location on Google Maps",
    faq: "FAQ",
    learnMore: "Learn more about coaching in Abu Dhabi",
    lessonsLink: "Swimming lessons in Abu Dhabi",
    coachLink: "Coach Ayman",
    otherLocations: "Other training locations in Abu Dhabi",
    home: `Back to ${PUBLIC_BRAND.en}`,
    whatsappMessage: (name: string) =>
      `Hello, I would like to book a free initial assessment for swimming lessons at ${name}, Abu Dhabi.`,
  },
} as const;

export function LocalLocationPage({ location, heading, description, lang }: BranchPageData) {
  const otherLocations = TRAINING_LOCATIONS.filter(
    (item) => item.localSeoEnabled && item.id !== location.id,
  );
  const isArabic = lang === "ar";
  const text = copy[lang];
  const whatsapp = operationalWhatsAppUrl(text.whatsappMessage(location.displayName));
  const homeHref = isArabic ? "/" : "/en";
  return (
    <main
      lang={isArabic ? "ar-AE" : "en-AE"}
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto max-w-3xl px-5 py-12"
    >
      <nav aria-label={text.breadcrumbAria} className="mb-6 text-sm text-muted-foreground">
        <Link to={homeHref} className="font-semibold text-primary hover:underline">
          {PUBLIC_BRAND[lang]}
        </Link>
        <span aria-hidden="true"> · </span>
        <span>{text.breadcrumbCurrent}</span>
      </nav>

      <p className="mb-3 text-sm font-medium">{text.tagline}</p>
      <h1 className="text-3xl font-bold tracking-tight">{heading}</h1>
      <p className="mt-5 text-lg leading-8">{description}</p>

      <section
        className="mt-7 rounded-2xl border border-border bg-muted/30 p-5"
        aria-label={text.locationLabel}
      >
        <h2 className="text-lg font-black" dir="ltr">
          {location.displayName}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {GENERAL_AVAILABILITY.weekend[lang]}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {GENERAL_AVAILABILITY.weekdays[lang]}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{text.summary}</p>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          className="rounded-lg border px-5 py-3 font-semibold"
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)}
        >
          {text.cta}
        </a>
        <a
          className="rounded-lg border px-5 py-3 font-semibold"
          href={location.shortUrl}
          target="_blank"
          rel="noreferrer"
        >
          {text.map}
        </a>
        <a
          className="rounded-lg border px-5 py-3 font-semibold"
          href={isArabic ? "/#faq" : "/en#faq"}
        >
          {text.faq}
        </a>
      </div>

      <section className="mt-12 rounded-2xl border border-primary/15 bg-primary/5 p-5">
        <h2 className="text-lg font-black">{text.learnMore}</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/swimming-lessons-abu-dhabi"
            className="rounded-xl bg-deep px-4 py-3 text-sm font-black text-white"
          >
            {text.lessonsLink}
          </Link>
          <Link
            to="/coach-ayman"
            className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-black"
          >
            {text.coachLink}
          </Link>
        </div>
      </section>

      <section className="mt-12 border-t border-border pt-8">
        {otherLocations.length > 0 && (
          <>
            <h2 className="text-xl font-black">{text.otherLocations}</h2>
            <div
              className={`mt-4 grid gap-3 ${otherLocations.length > 1 ? "sm:grid-cols-2" : "max-w-sm"}`}
            >
              {otherLocations.map((item) => (
                <Link
                  key={item.id}
                  to={isArabic ? "/locations/$locationId" : "/en/locations/$locationId"}
                  params={{ locationId: item.id }}
                  className="rounded-xl border border-border bg-card px-4 py-3 font-bold transition hover:border-primary hover:bg-primary/5"
                >
                  {isArabic ? item.branchAr : item.displayName}
                </Link>
              ))}
            </div>
          </>
        )}
        <Link
          to={homeHref}
          className={`${otherLocations.length > 0 ? "mt-6 " : ""}inline-flex font-bold text-primary hover:underline`}
        >
          {text.home}
        </Link>
      </section>
    </main>
  );
}
