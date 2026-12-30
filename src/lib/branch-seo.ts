import { notFound } from "@tanstack/react-router";
import { PUBLIC_BRAND, TRAINING_LOCATIONS } from "../platform/public-business-config";
import { SITE_URL, locationEntity } from "../platform/public-seo";

type Language = "ar" | "en";

const copy = {
  ar: {
    heading: (name: string) => `تعليم السباحة في أبوظبي — ${name}`,
    description: (name: string) =>
      `تعليم السباحة للأطفال والكبار في ${name} بأبوظبي، في مسبح داخلي دافئ شبه أولمبي. تعرّف على مواعيد التدريب وموقع الفرع واحجز تقييمك الأولي عبر واتساب.`,
  },
  en: {
    heading: (name: string) => `Swimming Lessons at ${name}, Abu Dhabi`,
    description: (name: string) =>
      `Swimming lessons for kids and adults at ${name} in Abu Dhabi in a warm indoor semi-Olympic pool. Check training hours, get directions and request an assessment on WhatsApp.`,
  },
} as const;

export function loadBranch(id: string, lang: Language) {
  const location = TRAINING_LOCATIONS.find((item) => item.id === id && item.localSeoEnabled);
  if (!location) throw notFound();
  const { displayName, branchAr, shortUrl } = location;
  const name = lang === "ar" ? branchAr : displayName;
  return {
    location: { id, displayName, branchAr, shortUrl },
    lang,
    heading: copy[lang].heading(name),
    description: copy[lang].description(name),
  };
}

export type BranchPageData = ReturnType<typeof loadBranch>;

export function branchHead(branch?: BranchPageData) {
  if (!branch) return {};
  const { location, heading, description, lang } = branch;
  const { id } = location;
  const entity = locationEntity(location, lang);
  const { url } = entity;
  const locationId = entity["@id"];
  const serviceId = `${url}#swimming-service`;
  const title = `${heading} | ${PUBLIC_BRAND[lang]}`;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      entity,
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
        inLanguage: `${lang}-AE`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: PUBLIC_BRAND[lang],
            item: lang === "ar" ? SITE_URL : `${SITE_URL}/en`,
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
        inLanguage: `${lang}-AE`,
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
      { property: "og:site_name", content: PUBLIC_BRAND[lang] },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "ar-AE", href: `${SITE_URL}/locations/${id}` },
      { rel: "alternate", hrefLang: "en-AE", href: `${SITE_URL}/en/locations/${id}` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/locations/${id}` },
    ],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  };
}
