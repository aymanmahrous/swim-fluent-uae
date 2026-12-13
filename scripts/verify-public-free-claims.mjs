import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const [
  i18n,
  businessSettings,
  publicHome,
  publicSeo,
  revenueSections,
  chatbotKnowledge,
  winterPage,
  winterAssessment,
  programPage,
  programCampaigns,
  heatedPoolCampaign,
] = await Promise.all([
  readFile("src/lib/i18n.tsx", "utf8"),
  readFile("src/platform/business-settings.ts", "utf8"),
  readFile("src/components/public-home.tsx", "utf8"),
  readFile("src/platform/public-seo.ts", "utf8"),
  readFile("src/components/revenue-sections.tsx", "utf8"),
  readFile("src/platform/chatbot-knowledge.ts", "utf8"),
  readFile("src/components/winter-swimming-page.tsx", "utf8"),
  readFile("src/platform/winter-assessment.ts", "utf8"),
  readFile("src/components/program-landing-page.tsx", "utf8"),
  readFile("src/platform/program-campaigns.ts", "utf8"),
  readFile("src/platform/heated-pool-campaign.ts", "utf8"),
]);

const publicSources = [
  ["translations", i18n],
  ["public home", publicHome],
  ["public SEO and schema", publicSeo],
  ["revenue sections", revenueSections],
  ["chatbot knowledge", chatbotKnowledge],
  ["winter swimming page", winterPage],
  ["winter assessment", winterAssessment],
  ["program landing page", programPage],
  ["program campaigns", programCampaigns],
  ["heated pool campaign", heatedPoolCampaign],
];

const forbiddenPublicClaimPatterns = [
  /15\+\s*(?:yrs?|years?)/iu,
  /more\s+than\s+15\s+years?/iu,
  /years?\s+of\s+practical\s+coaching/iu,
  /\bASCA\b/u,
  /\bASCTA\b/u,
  /Internationally\s+Certified/iu,
  /first\s+aid\s*&\s*rescue\s+certified/iu,
  /مدرب\s+معتمد\s+دولياً/iu,
  /adaptive\s+(?:aquatic\s+coaching|swimming)/iu,
  /supportive\s+aquatic\s+movement/iu,
  /aquatic\s+rehabilitation|rehabilitation|therapy/iu,
  /التأهيل\s+الحركي/iu,
  /mobility\s+support/iu,
  /تدريب\s+مائي\s+مخصص/iu,
  /تدريب\s+مائي\s+داعم\s+للحركة/iu,
  /تأهيل\s+مائي|إعادة\s+تأهيل|علاج\s+مائي/iu,
  /four\s+(?:Abu\s+Dhabi\s+)?locations/iu,
  /أربعة\s+مواقع/iu,
  /النجدة\s+وخليفة/iu,
  /relaxfix2026@gmail\.com/iu,
  /(?:AED\s*)?(?:450|400|250)\b/iu,
  /\b150\s*(?:AED|درهم)/iu,
  /(?:450|400|250)\s*درهم/iu,
  /programAdaptive|rehabTitle|rehabBody|podTitle|podBody/iu,
];

for (const [sourceName, source] of publicSources) {
  for (const pattern of forbiddenPublicClaimPatterns) {
    assert.ok(
      !pattern.test(source),
      `Unapproved public claim remains in ${sourceName}: ${pattern}`,
    );
  }
}

for (const approved of [
  "تدريب مائي ورياضي فردي آمن ومنظّم",
  "Safe, structured one-to-one aquatic and sports training",
]) {
  assert.ok(
    programCampaigns.includes(approved),
    `Approved People of Determination wording is missing: ${approved}`,
  );
}

for (const approved of [
  'offer: { ar: "احجز تقييمك الأولي المجاني عبر واتساب", en: "Book your free initial assessment via WhatsApp" }',
  'faqA6: { ar: "تقام الحصص في موقع واحد معتمد حاليًا في أبوظبي: ICS المشرف — فرع المشرف، أبوظبي.", en: "Sessions are currently held at one approved Abu Dhabi location: ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi." }',
  'assessmentValue: { ar: "مناقشة أولية لمعرفة نقطة البداية", en: "Initial conversation to understand your starting point" }',
  'feat1: { ar: "مجموعات صغيرة حقيقية", en: "Truly Small Groups" }',
]) {
  assert.ok(i18n.includes(approved), `Approved public replacement is missing: ${approved}`);
}

for (const contract of [
  "sanitizePublicOpeningOffer",
  'ar: "احجز تقييمك الأولي المجاني عبر واتساب"',
  'en: "Book your free initial assessment via WhatsApp"',
  "staticPricePattern",
  "\\bAED\\b",
  'openingOfferTextAr: sanitizePublicOpeningOffer(row.opening_offer_text_ar, "ar")',
  'openingOfferTextEn: sanitizePublicOpeningOffer(row.opening_offer_text_en, "en")',
]) {
  assert.ok(
    businessSettings.includes(contract),
    `Business-settings approved-offer guard is missing: ${contract}`,
  );
}
assert.ok(
  !businessSettings.includes("unapprovedFreeClaimPattern"),
  "The obsolete free/complimentary word-stripping filter must be removed",
);

function extractRequired(source, pattern, label) {
  const match = source.match(pattern);
  assert.ok(match, `Unable to extract ${label} for direct sanitizer tests`);
  return match[0];
}

const approvedOpeningOfferSource = extractRequired(
  businessSettings,
  /const approvedOpeningOffer = \{[\s\S]*?\} as const;/u,
  "approved opening offer",
);
const staticPricePatternSource = extractRequired(
  businessSettings,
  /const staticPricePattern =\s*\/[^\n]+\/iu;/u,
  "static price pattern",
);
const sanitizerFunctionSource = extractRequired(
  businessSettings,
  /export function sanitizePublicOpeningOffer\([\s\S]*?^\}/mu,
  "sanitizePublicOpeningOffer",
).replace("export function", "function");

const compiledSanitizerSource = ts.transpileModule(
  [approvedOpeningOfferSource, staticPricePatternSource, sanitizerFunctionSource].join("\n\n"),
  {
    compilerOptions: {
      module: ts.ModuleKind.None,
      target: ts.ScriptTarget.ES2022,
    },
  },
).outputText;

const sanitizePublicOpeningOffer = new Function(
  `${compiledSanitizerSource}\nreturn sanitizePublicOpeningOffer;`,
)();

for (const [value, language] of [
  ["Free", "en"],
  ["Complimentary", "en"],
  ["Free assessment", "en"],
  ["Complimentary session", "en"],
  ["تقييم مجاني", "ar"],
  ["بدون مقابل", "ar"],
  ["no-cost", "en"],
  ["no cost", "en"],
  ["Freestyle coaching", "en"],
  ["Freestyle technique assessment", "en"],
  ["Freedom of movement", "en"],
]) {
  assert.equal(
    sanitizePublicOpeningOffer(value, language),
    value,
    `Approved free-assessment wording was incorrectly stripped: ${value}`,
  );
}

for (const [value, language, expected] of [
  ["Opening offer: 150 AED / 45 minutes", "en", "Book your free initial assessment via WhatsApp"],
  ["عرض الافتتاح: 150 درهم / 45 دقيقة", "ar", "احجز تقييمك الأولي المجاني عبر واتساب"],
]) {
  assert.equal(
    sanitizePublicOpeningOffer(value, language),
    expected,
    `Static price was not replaced by the approved free-assessment CTA: ${value}`,
  );
}

for (const safeMetadata of [
  "تدريب سباحة وثقة مائية في أكاديمية ريلاكس فيكس للسباحة مع كوتش أيمن داخل مسبح داخلي دافئ مع حبال مسارات في ICS المشرف — فرع المشرف، أبوظبي، ضمن مجموعات صغيرة لا تتجاوز 4 متدربين.",
  "Swimming and water-confidence coaching at Relax Fix Swimming Academy with Coach Ayman, inside a warm indoor pool with lane ropes at ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi, in small groups of up to 4 learners.",
]) {
  assert.ok(publicSeo.includes(safeMetadata), `Approved safe metadata is missing: ${safeMetadata}`);
}
assert.ok(publicSeo.includes('"@type": "FAQPage"'), "Homepage FAQPage schema is missing");
assert.ok(publicSeo.includes("mainEntity: FAQ_KEYS.map"), "FAQPage questions are not bound to homepage FAQs");

assert.ok(
  publicHome.includes("settings.openingOfferTextAr"),
  "Arabic public offer binding changed unexpectedly",
);
assert.ok(
  publicHome.includes("settings.openingOfferTextEn"),
  "English public offer binding changed unexpectedly",
);
assert.ok(publicHome.includes('id="book"'), "Public booking section changed unexpectedly");
assert.ok(publicHome.includes("submitBookingRequest"), "Booking flow changed unexpectedly");
assert.ok(publicHome.includes("freeAssessmentHref"), "Free-assessment WhatsApp CTA is missing");
assert.ok(
  publicHome.includes("buildWhatsAppMessage(booking, lang)"),
  "Post-booking WhatsApp message is not localized",
);
assert.ok(
  !publicHome.includes('["People of Determination"'),
  "Unapproved public booking category remains in the booking form",
);
assert.ok(!publicSeo.includes("founder:"), "Unverified founder claim remains in public schema");
assert.ok(
  !publicSeo.includes('"Adaptive aquatic coaching"'),
  "Adaptive claim remains in Person knowsAbout",
);

for (const source of [revenueSections, chatbotKnowledge]) {
  assert.ok(
    source.includes("للأطفال من أصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم."),
    "Approved People of Determination wording is missing",
  );
}

console.log("Public claims safety, approved free-assessment CTA, price hiding and sanitizer boundary contracts passed.");
