import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  GENERAL_AVAILABILITY,
  PUBLIC_BRAND,
  PUBLIC_POOL,
  TRAINING_LOCATIONS,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";
import { SITE_URL } from "../platform/public-seo";
import { useLang } from "../lib/i18n";

const seoCopy = {
  pageTitle: (name: string) => `تعليم السباحة في ${name}، أبوظبي | أكاديمية ريلاكس فيكس للسباحة`,
  description: (name: string) =>
    `حصص سباحة وثقة مائية في ${name} — فرع المشرف، أبوظبي مع كوتش أيمن، داخل مسبح داخلي دافئ مع حبال مسارات، بحصص خاصة أو مجموعات صغيرة بحد أقصى 4 متدربين، حسب التقييم والتوفر.`,
  heading: (name: string) => `تعليم السباحة في ${name}، أبوظبي`,
  body: (name: string) =>
    `تدريب سباحة وثقة مائية في ${name} — فرع المشرف، أبوظبي مع كوتش أيمن. تتوفر حصص خاصة أو مجموعات صغيرة بحد أقصى 4 متدربين داخل مسبح داخلي دافئ مع حبال مسارات، ويبدأ المسار بطلب تقييم أولي ثم مراجعة الموعد المناسب حسب التوفر.`,
} as const;

const copy = {
  ar: {
    breadcrumbAria: "مسار الصفحة",
    breadcrumbCurrent: "تفاصيل موقع التدريب",
    tagline: `${PUBLIC_BRAND.ar} · كوتش أيمن · أبوظبي`,
    locationLabel: "موقع التدريب",
    country: "المشرف، أبوظبي، الإمارات العربية المتحدة",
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
    country: "Al Mushrif, Abu Dhabi, United Arab Emirates",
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

export const Route = createFileRoute("/locations/$locationId")({
  loader: ({ params }) => {
    const location = TRAINING_LOCATIONS.find(
      (item) => item.id === params.locationId && item.localSeoEnabled,
    );
    if (!location) throw notFound();
    return {
      location,
      otherLocations: TRAINING_LOCATIONS.filter(
        (item) => item.localSeoEnabled && item.id !== location.id,
      ),
    };
  },
  head: ({ loaderData }) => {
    const location = loaderData?.location;
    if (!location) return {};
    const url = `${SITE_URL}/locations/${location.id}`;
    const locationId = `${url}#location`;
    const serviceId = `${url}#swimming-service`;
    const title = seoCopy.pageTitle(location.displayName);
    const description = seoCopy.description(location.displayName);
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Place",
          "@id": locationId,
          name: location.displayName,
          alternateName: location.googleMapsObservedName,
          url,
          hasMap: location.shortUrl,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Abu Dhabi",
            addressRegion: "Abu Dhabi",
            addressCountry: "AE",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "https://schema.org/Monday",
                "https://schema.org/Tuesday",
                "https://schema.org/Wednesday",
                "https://schema.org/Thursday",
                "https://schema.org/Friday",
              ],
              opens: GENERAL_AVAILABILITY.weekdays.start,
              closes: GENERAL_AVAILABILITY.weekdays.end,
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["https://schema.org/Saturday", "https://schema.org/Sunday"],
              opens: GENERAL_AVAILABILITY.weekend.start,
              closes: GENERAL_AVAILABILITY.weekend.end,
            },
          ],
        },
        {
          "@type": "Service",
          "@id": serviceId,
          name: title,
          description,
          serviceType: "Swimming lessons and water confidence coaching",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@id": locationId },
          availableLanguage: ["Arabic", "English"],
          url,
          inLanguage: "ar-AE",
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: PUBLIC_BRAND.ar,
              item: SITE_URL,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: location.displayName,
              item: url,
            },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: title,
          description,
          about: { "@id": serviceId },
          breadcrumb: { "@id": `${url}#breadcrumb` },
          isPartOf: { "@id": `${SITE_URL}/#website` },
          inLanguage: "ar-AE",
        },
      ],
    }).replace(/</g, "\\u003c");

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
        { name: "geo.region", content: "AE-AZ" },
        { name: "geo.placename", content: "Abu Dhabi" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: PUBLIC_BRAND.ar },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: jsonLd }],
    };
  },
  component: LocalLocationPage,
});

function LocalLocationPage() {
  const { location, otherLocations } = Route.useLoaderData();
  const { lang, dir } = useLang();
  const isArabic = lang === "ar";
  const text = copy[lang];
  const whatsapp = operationalWhatsAppUrl(text.whatsappMessage(location.displayName));
  const homeHref = isArabic ? "/" : "/en";
  const heading = isArabic
    ? seoCopy.heading(location.displayName)
    : `Swimming Lessons in ${location.displayName}, Abu Dhabi`;
  const body = isArabic
    ? seoCopy.body(location.displayName)
    : `Swimming and water-confidence coaching at ${location.displayName} in Abu Dhabi with Coach Ayman. Private lessons and small groups of up to 4 learners are available; the path starts with an initial assessment request, followed by a review of the suitable appointment and availability.`;

  return (
    <main lang={isArabic ? "ar-AE" : "en-AE"} dir={dir} className="mx-auto max-w-3xl px-5 py-12">
      <nav aria-label={text.breadcrumbAria} className="mb-6 text-sm text-muted-foreground">
        <Link to={homeHref} className="font-semibold text-primary hover:underline">
          {PUBLIC_BRAND[lang]}
        </Link>
        <span aria-hidden="true"> · </span>
        <span>{text.breadcrumbCurrent}</span>
      </nav>

      <p className="mb-3 text-sm font-medium">{text.tagline}</p>
      <h1 className="text-3xl font-bold tracking-tight">{heading}</h1>
      <p className="mt-5 text-lg leading-8">{body}</p>

      <section
        className="mt-7 rounded-2xl border border-border bg-muted/30 p-5"
        aria-label={text.locationLabel}
      >
        <h2 className="text-lg font-black" dir="ltr">
          {location.displayName}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{text.country}</p>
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
              className={`mt-4 grid gap-3 ${otherLocations.length > 1 ? "sm:grid-cols-3" : "max-w-sm"}`}
            >
              {otherLocations.map((item) => (
                <Link
                  key={item.id}
                  to="/locations/$locationId"
                  params={{ locationId: item.id }}
                  className="rounded-xl border border-border bg-card px-4 py-3 font-bold transition hover:border-primary hover:bg-primary/5"
                >
                  {item.displayName}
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
