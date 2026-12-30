import { createFileRoute, Link } from "@tanstack/react-router";
import {
  PUBLIC_BRAND,
  TRAINING_LOCATIONS,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";
import { SITE_URL } from "../platform/public-seo";
import { useLang } from "../lib/i18n";

const PAGE_URL = `${SITE_URL}/coach-ayman`;
const COACH_IMAGE_URL = `${SITE_URL}/coach-ayman.webp`;
const TITLE = "Coach Ayman | Swimming Coach in Abu Dhabi | Relax Fix Swimming Academy";
const DESCRIPTION =
  "Meet Coach Ayman, swimming coach in Abu Dhabi at Relax Fix Swimming Academy. Private and small-group lessons in Al Mushrif, Al Danah and Al Falah.";

const copy = {
  ar: {
    breadcrumbAria: "مسار الصفحة",
    breadcrumbCurrent: "كوتش أيمن",
    eyebrow: "مدرب سباحة · أبوظبي",
    title: "كوتش أيمن — تدريب سباحة في أبوظبي",
    intro:
      "يقدّم كوتش أيمن تدريب السباحة في أبوظبي. يعتمد أسلوبه على الوضوح والانضباط والتدرج الهادئ، ليساعد المتدرب على فهم الماء وتحسين التحكم في الجسم وبناء ثقة تدوم خطوة بخطوة.",
    cta: "احجز تقييمك الأولي المجاني عبر واتساب",
    programs: "استكشف البرامج",
    lessons: "دروس السباحة في أبوظبي",
    imageAlt: `كوتش أيمن، مدرب سباحة في ${PUBLIC_BRAND.ar} بأبوظبي`,
    caption: `كوتش أيمن · ${PUBLIC_BRAND.ar} · أبوظبي`,
    glanceTitle: "لمحة سريعة",
    glance: [
      ["الخبرة", "تدريب سباحة في أبوظبي"],
      ["اللغات", "العربية والإنجليزية"],
      ["صيغ الحصص", "خاصة ومجموعات صغيرة"],
      ["حجم المجموعة", "حتى 4 متدربين"],
      ["المنطقة", "أبوظبي، الإمارات"],
    ],
    approachTitle: "أسلوب التدريب",
    approach: [
      {
        title: "نقطة بداية واضحة",
        body: "يبدأ المسار بفهم مستوى المتدرب الحالي وهدفه قبل تأكيد البرنامج المناسب.",
      },
      {
        title: "تدرج هادئ",
        body: "تُبنى الثقة في الماء تدريجيًا دون دفع المتدرب إلى حركات لا يكون مستعدًا لها.",
      },
      {
        title: "تركيز في التوجيه",
        body: "الحصص الخاصة والمجموعات الصغيرة تتيح توجيهًا أوضح، مع حد أقصى أربعة متدربين في المجموعة.",
      },
    ],
    locationsTitle: "مواقع تدريب كوتش أيمن",
    locationLine: "أبوظبي · تفاصيل موقع التدريب ورابط Google Maps",
    whatsappMessage: "مرحبًا، أريد حجز تقييم أولي مجاني لتدريب السباحة مع كوتش أيمن.",
  },
  en: {
    breadcrumbAria: "Breadcrumb",
    breadcrumbCurrent: "Coach Ayman",
    eyebrow: "Swimming Coach · Abu Dhabi",
    title: "Coach Ayman — Swimming Coaching in Abu Dhabi",
    intro:
      "Coach Ayman provides swimming coaching in Abu Dhabi. His coaching approach focuses on clarity, discipline and calm progression, helping learners understand the water, improve body control and build lasting confidence step by step.",
    cta: "Book your free initial assessment via WhatsApp",
    programs: "View programs",
    lessons: "Swimming lessons in Abu Dhabi",
    imageAlt: `Coach Ayman, swimming coach at ${PUBLIC_BRAND.en} in Abu Dhabi`,
    caption: `Coach Ayman · ${PUBLIC_BRAND.en} · Abu Dhabi`,
    glanceTitle: "At a glance",
    glance: [
      ["Experience", "Swimming coaching in Abu Dhabi"],
      ["Languages", "Arabic & English"],
      ["Lesson formats", "Private & small group"],
      ["Group capacity", "Up to 4 learners"],
      ["Area", "Abu Dhabi, UAE"],
    ],
    approachTitle: "Coaching approach",
    approach: [
      {
        title: "Clear starting point",
        body: "The learning path starts by understanding the learner’s current level and goal before confirming the right lesson path.",
      },
      {
        title: "Calm progression",
        body: "Water confidence is built progressively rather than by rushing the learner through movements before they are ready.",
      },
      {
        title: "Focused coaching",
        body: "Private lessons and small groups allow clearer guidance, with group capacity limited to four learners.",
      },
    ],
    locationsTitle: "Coach Ayman training locations",
    locationLine: "Abu Dhabi · View training-location details and Google Maps link",
    whatsappMessage:
      "Hello, I would like to book a free initial assessment for swimming coaching with Coach Ayman.",
  },
} as const;

export const Route = createFileRoute("/coach-ayman")({
  head: () => {
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${SITE_URL}/#coach-ayman`,
          name: "Coach Ayman",
          url: PAGE_URL,
          image: COACH_IMAGE_URL,
          description: DESCRIPTION,
          jobTitle: "Swimming Coach",
          worksFor: { "@id": `${SITE_URL}/#organization` },
          knowsAbout: [
            "Swimming coaching",
            "Water confidence",
            "Beginner swimming",
            "Kids swimming lessons",
          ],
          areaServed: { "@type": "City", name: "Abu Dhabi" },
        },
        {
          "@type": "ProfilePage",
          "@id": `${PAGE_URL}#profile`,
          url: PAGE_URL,
          name: TITLE,
          description: DESCRIPTION,
          mainEntity: { "@id": `${SITE_URL}/#coach-ayman` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: COACH_IMAGE_URL,
            width: 600,
            height: 750,
            caption: `Coach Ayman, swimming coach at ${PUBLIC_BRAND.en} in Abu Dhabi`,
          },
          isPartOf: { "@id": `${SITE_URL}/#website` },
          inLanguage: ["en-AE", "ar-AE"],
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${PAGE_URL}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: PUBLIC_BRAND.en, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Coach Ayman", item: PAGE_URL },
          ],
        },
      ],
    }).replace(/</g, "\\u003c");

    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
        { name: "geo.region", content: "AE-AZ" },
        { name: "geo.placename", content: "Abu Dhabi" },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "profile" },
        { property: "og:url", content: PAGE_URL },
        { property: "og:site_name", content: PUBLIC_BRAND.en },
        { property: "og:image", content: COACH_IMAGE_URL },
        {
          property: "og:image:alt",
          content: `Coach Ayman, swimming coach at ${PUBLIC_BRAND.en} in Abu Dhabi`,
        },
        { property: "og:image:type", content: "image/webp" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: COACH_IMAGE_URL },
      ],
      links: [{ rel: "canonical", href: PAGE_URL }],
      scripts: [{ type: "application/ld+json", children: jsonLd }],
    };
  },
  component: CoachAymanPage,
});

function CoachAymanPage() {
  const { lang, dir } = useLang();
  const isArabic = lang === "ar";
  const text = copy[lang];
  const whatsapp = operationalWhatsAppUrl(text.whatsappMessage);
  const homeHref = isArabic ? "/" : "/en";
  const programsHref = isArabic ? "/#programs" : "/en#programs";

  return (
    <main
      lang={isArabic ? "ar-AE" : "en-AE"}
      dir={dir}
      className="mx-auto max-w-5xl px-5 py-12 sm:px-6"
    >
      <nav aria-label={text.breadcrumbAria} className="mb-6 text-sm text-muted-foreground">
        <Link to={homeHref} className="font-semibold text-primary hover:underline">
          {PUBLIC_BRAND[lang]}
        </Link>
        <span aria-hidden="true"> · </span>
        <span>{text.breadcrumbCurrent}</span>
      </nav>

      <section className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
        <div>
          <p className="text-sm font-black text-primary">{text.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{text.title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{text.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)}
              className="rounded-xl bg-deep px-5 py-3 font-black text-white"
            >
              {text.cta}
            </a>
            <a
              href={programsHref}
              className="rounded-xl border border-border px-5 py-3 font-black hover:bg-muted"
            >
              {text.programs}
            </a>
            <Link
              to="/swimming-lessons-abu-dhabi"
              className="rounded-xl border border-border px-5 py-3 font-black hover:bg-muted"
            >
              {text.lessons}
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <img
              src="/coach-ayman.webp"
              alt={text.imageAlt}
              width={600}
              height={750}
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <figcaption className="px-5 py-4 text-sm font-bold text-muted-foreground">
              {text.caption}
            </figcaption>
          </figure>

          <aside className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-black">{text.glanceTitle}</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {text.glance.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-bold text-muted-foreground">{label}</dt>
                  <dd className="mt-1 font-black">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-black">{text.approachTitle}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {text.approach.map((item) => (
            <article key={item.title} className="rounded-2xl border border-border p-6">
              <h3 className="font-black">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-black">{text.locationsTitle}</h2>
        <div
          className={`mt-6 grid gap-4 ${TRAINING_LOCATIONS.length > 1 ? "sm:grid-cols-2" : "max-w-xl"}`}
        >
          {TRAINING_LOCATIONS.map((location) => (
            <Link
              key={location.id}
              to={isArabic ? "/locations/$locationId" : "/en/locations/$locationId"}
              params={{ locationId: location.id }}
              className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary hover:bg-primary/5"
            >
              <h3 className="font-black" dir="ltr">
                {location.displayName}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{text.locationLine}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
