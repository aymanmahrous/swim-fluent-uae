import { createFileRoute, Link } from "@tanstack/react-router";
import {
  PUBLIC_BRAND,
  PUBLIC_BRANCHES,
  PUBLIC_POOL,
  TRAINING_LOCATIONS,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";
import { SITE_URL } from "../platform/public-seo";
import { useLang } from "../lib/i18n";

const PAGE_URL = `${SITE_URL}/swimming-lessons-abu-dhabi`;
const TITLE = "Swimming Lessons Abu Dhabi | Kids & Beginners | Relax Fix Swimming Academy";
const DESCRIPTION =
  "Swimming lessons in Abu Dhabi at Relax Fix Swimming Academy with Coach Ayman for kids, beginners and water-confidence learners. Private coaching and small groups of up to 4 in Al Mushrif, Al Danah and Al Falah.";

const copy = {
  ar: {
    breadcrumbAria: "مسار الصفحة",
    breadcrumbCurrent: "دروس السباحة في أبوظبي",
    eyebrow: "كوتش أيمن · أبوظبي · العربية والإنجليزية",
    title: "دروس السباحة في أبوظبي للأطفال والمبتدئين وبناء الثقة المائية",
    intro:
      `تقدّم ${PUBLIC_BRAND.ar} تدريب السباحة في أبوظبي مع كوتش أيمن. يتوفر التدريب كحصص خاصة أو مجموعات صغيرة بحد أقصى 4 متدربين في ${PUBLIC_BRANCHES.ar}، داخل ${PUBLIC_POOL.ar}، مع تقييم واضح لنقطة البداية ومراجعة التوفر قبل تأكيد الحجز.`,
    primaryCta: "احجز تقييمك الأولي المجاني عبر واتساب",
    programs: "استكشف البرامج",
    coach: "تعرّف على كوتش أيمن",
    cards: [
      {
        title: "دروس سباحة للأطفال",
        body: "مسار هادئ ومنظم لتعلم الثقة في الماء والتنفس والطفو وأساسيات الحركة.",
      },
      {
        title: "تدريب سباحة للمبتدئين",
        body: "يمكن أن يبدأ التدريب من الصفر ويتقدم خطوة بخطوة، مع الاهتمام بالثقة والتحكم في الماء.",
      },
      {
        title: "حصص خاصة أو مجموعة صغيرة",
        body: "اختر التدريب الخاص أو مجموعة صغيرة. الحد الأقصى للمجموعة أربعة متدربين.",
      },
    ],
    locationsTitle: "مواقع دروس السباحة في أبوظبي",
    locationsBody: "اختر موقع التدريب الأنسب لك. تحتوي صفحة كل موقع على رابط Google Maps الموثّق.",
    locationCardBody: "تدريب سباحة في أبوظبي · تفاصيل الموقع والخريطة",
    answersEyebrow: "إجابات سريعة لأهالي ومتدربي أبوظبي",
    answersTitle: "أسئلة شائعة عن دروس السباحة",
    answers: [
      {
        title: "أين أجد دروس سباحة قريبة مني في أبوظبي؟",
        body: `تقدّم ${PUBLIC_BRAND.ar} حصصها في ${PUBLIC_BRANCHES.ar}. أخبرنا بمنطقتك ويمكننا مساعدتك في تأكيد الموقع قبل مراجعة التوفر.`,
      },
      {
        title: "هل توجد دروس سباحة للمبتدئين تمامًا؟",
        body: "نعم. يمكن أن يبدأ التدريب من الصفر مع التنفس والطفو وأساسيات الحركة وبناء الثقة في الماء بما يناسب نقطة بداية كل متدرب.",
      },
      {
        title: "هل تتوفر دروس سباحة للأطفال في أبوظبي؟",
        body: `نعم. تقدّم ${PUBLIC_BRAND.ar} تدريب سباحة للأطفال في أبوظبي مع كوتش أيمن، بما يشمل الحصص الخاصة والمجموعات الصغيرة بحد أقصى 4 متدربين.`,
      },
      {
        title: "حصص خاصة أم مجموعات؟",
        body: "الصيغتان متاحتان. التدريب الخاص فردي، بينما تبقى المجموعة بحد أقصى 4 متدربين. يعتمد الاختيار على الهدف ونقطة البداية والتوفر.",
      },
    ],
    consultTitle: "تبحث عن مدرب سباحة قريب منك في أبوظبي؟",
    consultBody:
      "أخبرنا بمنطقتك وما ترغب في تحسينه. يمكننا مساعدتك في تحديد موقع التدريب المدرج الأقرب ومراجعة المسار المتاح قبل التأكيد.",
    consultCta: `تواصل مع ${PUBLIC_BRAND.ar}`,
    whatsappMessage: "مرحبًا، أريد حجز تقييم أولي مجاني لدروس السباحة في أبوظبي.",
  },
  en: {
    breadcrumbAria: "Breadcrumb",
    breadcrumbCurrent: "Swimming Lessons Abu Dhabi",
    eyebrow: "Coach Ayman · Abu Dhabi · Arabic & English",
    title: "Swimming Lessons in Abu Dhabi for Kids, Beginners & Water Confidence",
    intro:
      `Relax Fix Swimming Academy provides swimming coaching in Abu Dhabi with Coach Ayman. Coaching is available as private lessons or small groups of up to 4 learners at ${PUBLIC_BRANCHES.en}, in a warm indoor pool with lane ropes, with a clear starting-point assessment and availability check before a booking is confirmed.`,
    primaryCta: "Book your free initial assessment via WhatsApp",
    programs: "View programs",
    coach: "Meet Coach Ayman",
    cards: [
      {
        title: "Kids swimming lessons",
        body: "A calm, structured path for children learning water confidence, breathing, floating and movement fundamentals.",
      },
      {
        title: "Beginner swimming coaching",
        body: "Coaching can start from zero and progress step by step, with attention to confidence and control in the water.",
      },
      {
        title: "Private or small group",
        body: "Choose private coaching or a small group. Group capacity is limited to 4 learners.",
      },
    ],
    locationsTitle: "Swimming lesson locations in Abu Dhabi",
    locationsBody:
      `Choose the most convenient ${PUBLIC_BRAND.en} training location. Each location page includes its verified Google Maps destination.`,
    locationCardBody: "Swimming coaching in Abu Dhabi · View location details and map",
    answersEyebrow: "Quick answers for Abu Dhabi swimmers and parents",
    answersTitle: "Common swimming lesson searches",
    answers: [
      {
        title: "Where can I find swimming lessons near me in Abu Dhabi?",
        body: `Relax Fix Swimming Academy currently lists training at ${PUBLIC_BRANCHES.en}. Tell us your area and we can help confirm the location before checking availability.`,
      },
      {
        title: "Are there swimming lessons for complete beginners?",
        body: "Yes. Coaching can begin from zero with breathing, floating, movement fundamentals and water-confidence work matched to the learner’s starting point.",
      },
      {
        title: "Do you offer kids swimming lessons in Abu Dhabi?",
        body: `Yes. ${PUBLIC_BRAND.en} provides kids swimming coaching in Abu Dhabi with Coach Ayman, including private lessons and small groups with a maximum of 4 learners.`,
      },
      {
        title: "Private swimming lessons or group lessons?",
        body: "Both formats are available. Private coaching is one-to-one, while group coaching is kept to a maximum of 4 learners. The right path depends on the learner’s goal, starting point and availability.",
      },
    ],
    consultTitle: "Looking for a swimming coach near you in Abu Dhabi?",
    consultBody:
      "Tell us your area and what you want to improve. We can help you identify the nearest listed training location and review the available lesson path before confirmation.",
    consultCta: `Contact ${PUBLIC_BRAND.en}`,
    whatsappMessage:
      "Hello, I would like to book a free initial assessment for swimming lessons in Abu Dhabi.",
  },
} as const;

export const Route = createFileRoute("/swimming-lessons-abu-dhabi")({
  head: () => {
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${PAGE_URL}#service`,
          name: "Swimming lessons in Abu Dhabi",
          description: DESCRIPTION,
          serviceType: "Swimming lessons and water confidence coaching",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "City", name: "Abu Dhabi" },
          availableLanguage: ["Arabic", "English"],
          url: PAGE_URL,
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${PAGE_URL}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: PUBLIC_BRAND.en, item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Swimming Lessons Abu Dhabi",
              item: PAGE_URL,
            },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${PAGE_URL}#webpage`,
          url: PAGE_URL,
          name: TITLE,
          description: DESCRIPTION,
          about: { "@id": `${PAGE_URL}#service` },
          breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
          isPartOf: { "@id": `${SITE_URL}/#website` },
          inLanguage: ["en-AE", "ar-AE"],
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
        { property: "og:type", content: "website" },
        { property: "og:url", content: PAGE_URL },
        { property: "og:site_name", content: PUBLIC_BRAND.en },
      ],
      links: [{ rel: "canonical", href: PAGE_URL }],
      scripts: [{ type: "application/ld+json", children: jsonLd }],
    };
  },
  component: SwimmingLessonsAbuDhabiPage,
});

function SwimmingLessonsAbuDhabiPage() {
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

      <section className="max-w-4xl">
        <p className="text-sm font-bold text-primary">{text.eyebrow}</p>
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
            {text.primaryCta}
          </a>
          <a
            href={programsHref}
            className="rounded-xl border border-border px-5 py-3 font-black hover:bg-muted"
          >
            {text.programs}
          </a>
          <Link
            to="/coach-ayman"
            className="rounded-xl border border-border px-5 py-3 font-black hover:bg-muted"
          >
            {text.coach}
          </Link>
        </div>
      </section>

      <section className="mt-14 grid gap-5 md:grid-cols-3">
        {text.cards.map((card) => (
          <article key={card.title} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-black">{card.title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{card.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-black">{text.locationsTitle}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{text.locationsBody}</p>
        <div
          className={`mt-7 grid gap-4 ${TRAINING_LOCATIONS.length > 1 ? "sm:grid-cols-2" : "max-w-xl"}`}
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
              <p className="mt-2 text-sm text-muted-foreground">{text.locationCardBody}</p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="mt-16 border-t border-border pt-14"
        aria-labelledby="search-answers-heading"
      >
        <p className="text-sm font-black text-primary">{text.answersEyebrow}</p>
        <h2 id="search-answers-heading" className="mt-3 text-3xl font-black">
          {text.answersTitle}
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {text.answers.map((answer) => (
            <article key={answer.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-black">{answer.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{answer.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl bg-muted/60 p-7 sm:p-9">
        <h2 className="text-2xl font-black">{text.consultTitle}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{text.consultBody}</p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)}
          className="mt-6 inline-flex rounded-xl bg-deep px-5 py-3 font-black text-white"
        >
          {text.consultCta}
        </a>
      </section>
    </main>
  );
}
