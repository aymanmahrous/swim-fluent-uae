import heroAvif from "../assets/hero-pool.avif";
import heroImg from "../assets/hero-pool.jpg";
import { t } from "../lib/i18n";
import {
  BOOKING_WHATSAPP_E164,
  GENERAL_AVAILABILITY,
  MANAGEMENT_WHATSAPP_E164,
  OPERATIONAL_EMAIL,
  TRAINING_LOCATIONS,
} from "./public-business-config";
import { PROGRAM_CAMPAIGNS, type ProgramCampaignId } from "./program-campaigns";

export const SITE_URL = "https://www.relaxfixuae.com";
export const INSTAGRAM_URL = "https://www.instagram.com/relaxfixuae/";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const COACH_ID = `${SITE_URL}/#coach-ayman`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#swimming-water-confidence`;
const SOCIAL_IMAGE_URL = new URL(heroImg, `${SITE_URL}/`).toString();
const COACH_IMAGE_URL = `${SITE_URL}/coach-ayman.webp`;

const pageCopy = {
  ar: {
    title: "مدرب سباحة أبوظبي | كوتش أيمن | دروس سباحة خاصة للأطفال - المشرف",
    description:
      "تعليم السباحة والثقة المائية للأطفال في أبوظبي مع كوتش أيمن، ضمن مجموعات صغيرة بحد أقصى 4 أطفال في موقع تدريب ICS Al Mushrif داخل أبوظبي.",
    imageAlt: "تعليم السباحة للأطفال في أبوظبي مع كوتش أيمن",
    url: `${SITE_URL}/`,
    locale: "ar_AE",
    alternateLocale: "en_AE",
    language: "ar-AE",
    serviceName: "تعليم السباحة والثقة المائية للأطفال في أبوظبي",
  },
  en: {
    title: "Private Swimming Coach Abu Dhabi | Coach Ayman | Kids Swimming Lessons",
    description:
      "Kids swimming lessons and water-confidence coaching in Abu Dhabi with Coach Ayman, in small groups of up to four at the verified ICS Al Mushrif training location.",
    imageAlt: "Kids swimming lessons in Abu Dhabi with Coach Ayman",
    url: `${SITE_URL}/en`,
    locale: "en_AE",
    alternateLocale: "ar_AE",
    language: "en-AE",
    serviceName: "Kids Swimming Lessons and Water Confidence Coaching in Abu Dhabi",
  },
} as const;

type PublicLanguage = keyof typeof pageCopy;

const openingHoursSpecification = [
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
] as const;

function locationEntity(location: (typeof TRAINING_LOCATIONS)[number]) {
  const url = `${SITE_URL}/locations/${location.id}`;
  return {
    "@type": "Place",
    "@id": `${url}#location`,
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
  };
}

const FAQ_KEYS = [
  ["faqQ1", "faqA1"],
  ["faqQ2", "faqA2"],
  ["faqQ3", "faqA3"],
  ["faqQ4", "faqA4"],
  ["faqQ5", "faqA5"],
  ["faqQ6", "faqA6"],
  ["faqQ7", "faqA7"],
  ["faqQ8", "faqA8"],
] as const;

function faqStructuredData(lang: PublicLanguage) {
  const copy = pageCopy[lang];
  return {
    "@type": "FAQPage",
    "@id": `${copy.url}#faq`,
    url: `${copy.url}#faq`,
    inLanguage: copy.language,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: FAQ_KEYS.map(([questionKey, answerKey]) => ({
      "@type": "Question",
      name: t[questionKey][lang],
      acceptedAnswer: {
        "@type": "Answer",
        text: t[answerKey][lang],
      },
    })),
  };
}

function structuredData(lang: PublicLanguage) {
  const copy = pageCopy[lang];
  const publicLocations = TRAINING_LOCATIONS.filter((location) => location.localSeoEnabled);
  const locationNodes = publicLocations.map(locationEntity);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "SportsActivityLocation"],
        "@id": ORGANIZATION_ID,
        name: "Relax Fix UAE",
        url: SITE_URL,
        image: SOCIAL_IMAGE_URL,
        sameAs: [INSTAGRAM_URL],
        email: OPERATIONAL_EMAIL,
        telephone: MANAGEMENT_WHATSAPP_E164,
        areaServed: {
          "@type": "City",
          name: "Abu Dhabi",
          containedInPlace: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
        },
        openingHoursSpecification,
        location: locationNodes.map((location) => ({ "@id": location["@id"] })),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: MANAGEMENT_WHATSAPP_E164,
          email: OPERATIONAL_EMAIL,
          availableLanguage: ["Arabic", "English"],
          areaServed: "AE-AZ",
        },
      },
      ...locationNodes,
      {
        "@type": "Person",
        "@id": COACH_ID,
        name: "Coach Ayman",
        url: `${SITE_URL}/coach-ayman`,
        image: COACH_IMAGE_URL,
        jobTitle: "Swimming and Water Confidence Coach",
        worksFor: { "@id": ORGANIZATION_ID },
        knowsAbout: ["Swimming coaching", "Water confidence", "Swimming technique"],
        knowsLanguage: ["Arabic", "English"],
      },
      {
        "@type": "Service",
        "@id": SERVICE_ID,
        name: copy.serviceName,
        serviceType: "Kids swimming lessons and water confidence coaching",
        provider: { "@id": ORGANIZATION_ID },
        areaServed: publicLocations.map((location) => ({
          "@id": `${SITE_URL}/locations/${location.id}#location`,
        })),
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: copy.url,
          servicePhone: {
            "@type": "ContactPoint",
            telephone: BOOKING_WHATSAPP_E164,
            contactType: "reservations",
          },
          availableLanguage: ["Arabic", "English"],
        },
        availableLanguage: ["Arabic", "English"],
        url: copy.url,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "Relax Fix UAE",
        url: SITE_URL,
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: ["ar-AE", "en-AE"],
      },
      faqStructuredData(lang),
      {
        "@type": "WebPage",
        "@id": `${copy.url}#webpage`,
        url: copy.url,
        name: copy.title,
        description: copy.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": SERVICE_ID },
        mainEntity: { "@id": `${copy.url}#faq` },
        inLanguage: copy.language,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: SOCIAL_IMAGE_URL,
          caption: copy.imageAlt,
        },
      },
    ],
  };
}

const contactCopy = {
  ar: {
    title: "تواصل معنا | Relax Fix UAE — أكاديمية سباحة في أبوظبي",
    description:
      "تواصل مع Relax Fix UAE / كوتش أيمن لطلب تقييم سباحة أو حجز دروس للأطفال في أبوظبي. واتساب الحجز والبريد الرسمي فقط — خدمة تدريب سباحة في أبوظبي.",
    url: `${SITE_URL}/contact`,
    locale: "ar_AE",
    alternateLocale: "en_AE",
    language: "ar-AE",
    breadcrumbHome: "Relax Fix UAE",
    breadcrumbContact: "تواصل معنا",
    pageName: "تواصل مع Relax Fix UAE",
  },
  en: {
    title: "Contact | Relax Fix UAE — Swimming Academy Abu Dhabi",
    description:
      "Contact Relax Fix UAE / Coach Ayman to request a swimming assessment or kids swimming lessons in Abu Dhabi. Booking WhatsApp and the official email only — Abu Dhabi service, not a design studio.",
    url: `${SITE_URL}/en/contact`,
    locale: "en_AE",
    alternateLocale: "ar_AE",
    language: "en-AE",
    breadcrumbHome: "Relax Fix UAE",
    breadcrumbContact: "Contact",
    pageName: "Contact Relax Fix UAE",
  },
} as const;

function contactStructuredData(lang: PublicLanguage) {
  const copy = contactCopy[lang];
  const homeUrl = lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${copy.url}#contactpage`,
        url: copy.url,
        name: copy.pageName,
        description: copy.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        mainEntity: { "@id": ORGANIZATION_ID },
        inLanguage: copy.language,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${copy.url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: copy.breadcrumbHome, item: homeUrl },
          { "@type": "ListItem", position: 2, name: copy.breadcrumbContact, item: copy.url },
        ],
      },
    ],
  };
}

export function publicContactHead(lang: PublicLanguage) {
  const copy = contactCopy[lang];
  const jsonLd = JSON.stringify(contactStructuredData(lang)).replace(/</g, "\\u003c");

  return {
    meta: [
      { title: copy.title },
      { name: "description", content: copy.description },
      {
        name: "robots",
        content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      },
      { name: "geo.region", content: "AE-AZ" },
      { name: "geo.placename", content: "Abu Dhabi" },
      { property: "og:title", content: copy.title },
      { property: "og:description", content: copy.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: copy.url },
      { property: "og:site_name", content: "Relax Fix UAE" },
      { property: "og:locale", content: copy.locale },
      { property: "og:locale:alternate", content: copy.alternateLocale },
      { property: "og:image", content: SOCIAL_IMAGE_URL },
      { property: "og:image:alt", content: pageCopy[lang].imageAlt },
      { property: "og:image:type", content: "image/jpeg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: copy.title },
      { name: "twitter:description", content: copy.description },
      { name: "twitter:image", content: SOCIAL_IMAGE_URL },
      { name: "twitter:image:alt", content: pageCopy[lang].imageAlt },
    ],
    links: [
      { rel: "canonical", href: copy.url },
      { rel: "alternate", hrefLang: "ar-AE", href: contactCopy.ar.url },
      { rel: "alternate", hrefLang: "en-AE", href: contactCopy.en.url },
      { rel: "alternate", hrefLang: "x-default", href: contactCopy.ar.url },
    ],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  };
}

const winterCopy = {
  ar: {
    title: "سباحة الشتاء في مسبح مغطى دافئ — المشرف | Relax Fix UAE",
    description:
      "تدريب سباحة الشتاء في مسبح نصف أولمبي مغطى ودافئ داخل ICS Al Mushrif في أبوظبي للأطفال والبالغين وأصحاب الهمم، مع تقييم سريع من 3 أسئلة وحجز عبر واتساب.",
    url: `${SITE_URL}/winter-swimming-al-mushrif`,
    locale: "ar_AE",
    alternateLocale: "en_AE",
    language: "ar-AE",
    breadcrumb: "سباحة الشتاء — المشرف",
    imageAlt: "سباحة الشتاء في مسبح داخلي دافئ في المشرف، أبوظبي",
    serviceName: "تدريب سباحة الشتاء في مسبح داخلي دافئ — المشرف",
    serviceDescription:
      "تدريب سباحة وثقة مائية للأطفال والبالغين، مع تدريب مائي ورياضي فردي آمن ومنظّم لأصحاب الهمم.",
  },
  en: {
    title: "Winter Swimming in a Warm Indoor Pool — Al Mushrif | Relax Fix UAE",
    description:
      "Winter swimming coaching in a warm, covered semi-Olympic pool at ICS Al Mushrif, Abu Dhabi, for children, adults and People of Determination, with a 3-question quick assessment and WhatsApp booking.",
    url: `${SITE_URL}/en/winter-swimming-al-mushrif`,
    locale: "en_AE",
    alternateLocale: "ar_AE",
    language: "en-AE",
    breadcrumb: "Winter Swimming — Al Mushrif",
    imageAlt: "Winter swimming in a warm indoor pool in Al Mushrif, Abu Dhabi",
    serviceName: "Winter Swimming Coaching in a Warm Indoor Pool — Al Mushrif",
    serviceDescription:
      "Swimming and water-confidence coaching for children and adults, with safe, structured one-to-one aquatic and sports training for People of Determination.",
  },
} as const;

function winterStructuredData(lang: PublicLanguage) {
  const copy = winterCopy[lang];
  const homeUrl = lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${copy.url}#service`,
        name: copy.serviceName,
        description: copy.serviceDescription,
        serviceType: "Winter swimming coaching",
        provider: { "@id": ORGANIZATION_ID },
        areaServed: {
          "@type": "Place",
          name: "ICS Al Mushrif",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Abu Dhabi",
            addressRegion: "Abu Dhabi",
            addressCountry: "AE",
          },
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: copy.url,
          servicePhone: {
            "@type": "ContactPoint",
            telephone: BOOKING_WHATSAPP_E164,
            contactType: "reservations",
          },
          availableLanguage: ["Arabic", "English"],
        },
        openingHoursSpecification,
        availableLanguage: ["Arabic", "English"],
        url: copy.url,
        inLanguage: copy.language,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${copy.url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Relax Fix UAE", item: homeUrl },
          { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: copy.url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${copy.url}#webpage`,
        url: copy.url,
        name: copy.title,
        description: copy.description,
        about: { "@id": `${copy.url}#service` },
        breadcrumb: { "@id": `${copy.url}#breadcrumb` },
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: copy.language,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: SOCIAL_IMAGE_URL,
          caption: copy.imageAlt,
        },
      },
    ],
  };
}

export function publicWinterSwimmingHead(lang: PublicLanguage) {
  const copy = winterCopy[lang];
  const jsonLd = JSON.stringify(winterStructuredData(lang)).replace(/</g, "\\u003c");

  return {
    meta: [
      { title: copy.title },
      { name: "description", content: copy.description },
      {
        name: "robots",
        content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      },
      { name: "geo.region", content: "AE-AZ" },
      { name: "geo.placename", content: "Abu Dhabi" },
      { property: "og:title", content: copy.title },
      { property: "og:description", content: copy.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: copy.url },
      { property: "og:site_name", content: "Relax Fix UAE" },
      { property: "og:locale", content: copy.locale },
      { property: "og:locale:alternate", content: copy.alternateLocale },
      { property: "og:image", content: SOCIAL_IMAGE_URL },
      { property: "og:image:alt", content: copy.imageAlt },
      { property: "og:image:type", content: "image/jpeg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: copy.title },
      { name: "twitter:description", content: copy.description },
      { name: "twitter:image", content: SOCIAL_IMAGE_URL },
      { name: "twitter:image:alt", content: copy.imageAlt },
    ],
    links: [
      { rel: "canonical", href: copy.url },
      { rel: "alternate", hrefLang: "ar-AE", href: winterCopy.ar.url },
      { rel: "alternate", hrefLang: "en-AE", href: winterCopy.en.url },
      { rel: "alternate", hrefLang: "x-default", href: winterCopy.ar.url },
    ],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  };
}

export function publicProgramHead(campaignId: ProgramCampaignId, lang: PublicLanguage) {
  const campaign = PROGRAM_CAMPAIGNS[campaignId];
  const copy = campaign.seo[lang];
  const url = `${SITE_URL}${campaign.paths[lang]}`;
  const arabicUrl = `${SITE_URL}${campaign.paths.ar}`;
  const englishUrl = `${SITE_URL}${campaign.paths.en}`;
  const homeUrl = lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;
  const faqNode = campaign.faq
    ? {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url: `${url}#faq`,
        inLanguage: lang === "en" ? "en-AE" : "ar-AE",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: campaign.faq.map((item) => ({
          "@type": "Question",
          name: item.question[lang],
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer[lang],
          },
        })),
      }
    : null;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: copy.serviceName,
        description: copy.serviceDescription,
        serviceType: copy.serviceName,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: {
          "@type": "Place",
          name: "ICS Al Mushrif",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Abu Dhabi",
            addressRegion: "Abu Dhabi",
            addressCountry: "AE",
          },
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: url,
          servicePhone: {
            "@type": "ContactPoint",
            telephone: BOOKING_WHATSAPP_E164,
            contactType: "reservations",
          },
          availableLanguage: ["Arabic", "English"],
        },
        openingHoursSpecification,
        availableLanguage: ["Arabic", "English"],
        url,
        inLanguage: lang === "en" ? "en-AE" : "ar-AE",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Relax Fix UAE", item: homeUrl },
          { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: url },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: copy.title,
        description: copy.description,
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(faqNode ? { mainEntity: { "@id": `${url}#faq` } } : {}),
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: lang === "en" ? "en-AE" : "ar-AE",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: SOCIAL_IMAGE_URL,
          caption: copy.imageAlt,
        },
      },
      ...(faqNode ? [faqNode] : []),
    ],
  }).replace(/</g, "\\u003c");

  return {
    meta: [
      { title: copy.title },
      { name: "description", content: copy.description },
      {
        name: "robots",
        content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      },
      { name: "geo.region", content: "AE-AZ" },
      { name: "geo.placename", content: "Abu Dhabi" },
      { property: "og:title", content: copy.title },
      { property: "og:description", content: copy.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Relax Fix UAE" },
      { property: "og:locale", content: lang === "en" ? "en_AE" : "ar_AE" },
      { property: "og:locale:alternate", content: lang === "en" ? "ar_AE" : "en_AE" },
      { property: "og:image", content: SOCIAL_IMAGE_URL },
      { property: "og:image:alt", content: copy.imageAlt },
      { property: "og:image:type", content: "image/jpeg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: copy.title },
      { name: "twitter:description", content: copy.description },
      { name: "twitter:image", content: SOCIAL_IMAGE_URL },
      { name: "twitter:image:alt", content: copy.imageAlt },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "ar-AE", href: arabicUrl },
      { rel: "alternate", hrefLang: "en-AE", href: englishUrl },
      { rel: "alternate", hrefLang: "x-default", href: arabicUrl },
    ],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  };
}

export function publicHomeHead(lang: PublicLanguage) {
  const copy = pageCopy[lang];
  const jsonLd = JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c");

  return {
    meta: [
      { title: copy.title },
      { name: "description", content: copy.description },
      {
        name: "robots",
        content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      },
      { name: "geo.region", content: "AE-AZ" },
      { name: "geo.placename", content: "Abu Dhabi" },
      { name: "theme-color", content: "#0b1f3a" },
      { property: "og:title", content: copy.title },
      { property: "og:description", content: copy.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: copy.url },
      { property: "og:site_name", content: "Relax Fix UAE" },
      { property: "og:locale", content: copy.locale },
      { property: "og:locale:alternate", content: copy.alternateLocale },
      { property: "og:image", content: SOCIAL_IMAGE_URL },
      { property: "og:image:alt", content: copy.imageAlt },
      { property: "og:image:type", content: "image/jpeg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: copy.title },
      { name: "twitter:description", content: copy.description },
      { name: "twitter:image", content: SOCIAL_IMAGE_URL },
      { name: "twitter:image:alt", content: copy.imageAlt },
    ],
    links: [
      {
        rel: "preload",
        href: heroAvif,
        as: "image",
        type: "image/avif",
        fetchPriority: "high" as const,
      },
      { rel: "canonical", href: copy.url },
      { rel: "alternate", hrefLang: "ar-AE", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en-AE", href: `${SITE_URL}/en` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: jsonLd,
      },
    ],
  };
}
