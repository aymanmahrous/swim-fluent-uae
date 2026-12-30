import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
let checks = 0;

async function text(path) {
  return readFile(join(root, path), "utf8");
}

function requireText(source, needle, label) {
  checks += 1;
  if (!source.includes(needle)) {
    throw new Error(`${label}: missing ${JSON.stringify(needle)}`);
  }
}

function forbidText(source, needle, label) {
  checks += 1;
  if (source.includes(needle)) {
    throw new Error(`${label}: forbidden ${JSON.stringify(needle)}`);
  }
}

const seo = await text("src/platform/public-seo.ts");
for (const needle of [
  'SITE_URL = "https://www.relaxfixuae.com"',
  'INSTAGRAM_URL = "https://www.instagram.com/relaxfixuae/"',
  "publicHomeHead(lang: PublicLanguage)",
  'rel: "canonical"',
  'hrefLang: "ar-AE"',
  'hrefLang: "en-AE"',
  'hrefLang: "x-default"',
  'property: "og:image"',
  'property: "og:image:alt"',
  'property: "og:image:type"',
  'name: "twitter:image"',
  'name: "twitter:image:alt"',
  'rel: "preload"',
  'as: "image"',
  'type: "image/avif"',
  'fetchPriority: "high"',
  '"@type": "Organization"',
  '"@type": ["SportsActivityLocation", "LocalBusiness"]',
  'hasMap: location.shortUrl',
  'telephone: MANAGEMENT_WHATSAPP_E164',
  'telephone: BOOKING_WHATSAPP_E164',
  '"@type": "Person"',
  '"@type": "Service"',
  '"@type": "WebSite"',
  '"@type": "WebPage"',
  'name: "Abu Dhabi"',
  'name: "geo.region"',
  'content: "AE-AZ"',
  '"@type": "FAQPage"',
  "mainEntity: FAQ_KEYS.map",
  'contactType: "customer service"',
  'contactType: "reservations"',
  'type: "application/ld+json"',
]) {
  requireText(seo, needle, "public SEO contract");
}
for (const needle of [
  '"@type": "AggregateRating"',
  '"@type": "Review"',
  "streetAddress",
  "facebook.com/share/",
  "pixelandreel",
  "Business Bay",
  "971500000000",
  "971 50 000 0000",
  "استوديو تصميم",
  "Free quote",
  "info@pixelandreel",
]) {
  forbidText(seo, needle, "truthful and non-duplicated structured head data");
}

const arabicRoute = await text("src/routes/index.tsx");
requireText(arabicRoute, 'publicHomeHead("ar")', "Arabic public route");
requireText(arabicRoute, 'createFileRoute("/")', "Arabic public route");
requireText(arabicRoute, "<RevenueSections />", "Arabic revenue-first public sections");

const englishRoute = await text("src/routes/en.tsx");
requireText(englishRoute, 'publicHomeHead("en")', "English public route");
requireText(englishRoute, 'createFileRoute("/en")', "English public route");
requireText(englishRoute, "<RevenueSections />", "English revenue-first public sections");

const publicHomeText = await text("src/components/public-home.tsx");
requireText(publicHomeText, "submitBookingRequest", "preserved booking page");
requireText(publicHomeText, "generateSlotsForDubaiDate", "preserved booking page");
requireText(publicHomeText, 'id="book"', "preserved booking page");
requireText(publicHomeText, "src={heroImg}", "SSR hero image discovery");
requireText(publicHomeText, "srcSet={heroAvif}", "AVIF hero source");
requireText(publicHomeText, "srcSet={heroWebp}", "WebP hero source");
requireText(publicHomeText, "width={1024}", "hero intrinsic dimensions");
requireText(publicHomeText, "height={1024}", "hero intrinsic dimensions");
requireText(publicHomeText, 'fetchPriority="high"', "first hero fetch priority");
requireText(publicHomeText, 'loading="lazy"', "below-the-fold hero loading");
requireText(publicHomeText, 'htmlFor="booking-full-name"', "booking full-name label association");
requireText(publicHomeText, 'id="booking-full-name"', "booking full-name accessible name");
requireText(publicHomeText, 'htmlFor="booking-phone"', "booking phone label association");
requireText(publicHomeText, 'id="booking-phone"', "booking phone accessible name");
requireText(publicHomeText, 'className="relative scroll-mt-24 bg-muted/55 py-24"', "booking sticky-header scroll offset");
requireText(publicHomeText, 'htmlFor="booking-location"', "booking location label association");
requireText(publicHomeText, 'id="booking-location"', "booking location accessible name");
requireText(publicHomeText, 'htmlFor="booking-other-location"', "booking other-location label association");
requireText(publicHomeText, 'id="booking-other-location"', "booking other-location accessible name");
requireText(publicHomeText, "<fieldset>", "booking grouped controls semantics");
requireText(publicHomeText, "<legend className={labelClass}>", "booking grouped controls accessible name");
requireText(publicHomeText, "aria-pressed={form.requestedDate === date}", "booking date selection state");
requireText(publicHomeText, "aria-pressed={form.slot === slot}", "booking time selection state");

const styles = await text("src/styles.css");
requireText(styles, "@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2", "self-hosted Arabic Cairo");
requireText(styles, "@fontsource-variable/cairo/files/cairo-latin-wght-normal.woff2", "self-hosted Latin Cairo");
requireText(styles, "@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2", "self-hosted Playfair Display");
requireText(styles, "font-display: swap", "local font loading policy");
forbidText(styles, "fonts.googleapis.com", "local-only font source");
forbidText(styles, "fonts.gstatic.com", "local-only font source");

const packageLock = await text("package-lock.json");
for (const fontPackage of [
  '"node_modules/@fontsource-variable/cairo"',
  '"node_modules/@fontsource-variable/playfair-display"',
]) {
  requireText(packageLock, fontPackage, `${fontPackage} dependency`);
}
requireText(packageLock, '"license": "OFL-1.1"', "font license");

const rootShell = await text("src/routes/__root.tsx");
for (const origin of ["fonts.googleapis.com", "fonts.gstatic.com", "premium.css"]) {
  forbidText(rootShell, origin, "render-blocking root resources");
}

const revenueSections = await text("src/components/revenue-sections.tsx");
requireText(revenueSections, "text-deep", "Locations contrast");
requireText(revenueSections, "bg-emerald-700", "WhatsApp contrast");

const mobileConversionBar = await text("src/components/mobile-conversion-bar.tsx");
requireText(mobileConversionBar, "bg-emerald-700", "mobile WhatsApp contrast");

const publicConfig = await text("src/platform/public-business-config.ts");
for (const needle of [
  'OPERATIONAL_EMAIL = "ayman@relaxfixuae.com"',
  'BOOKING_WHATSAPP_NUMBER = "971588219130"',
  'BOOKING_WHATSAPP_DISPLAY = "0588 219 130"',
  'MANAGEMENT_WHATSAPP_NUMBER = "971562290270"',
  'MANAGEMENT_WHATSAPP_DISPLAY = "056 229 0270"',
  'MANAGEMENT_WHATSAPP_E164 = "+971562290270"',
  'BOOKING_WHATSAPP_INTERNATIONAL_DISPLAY = "+971 58 821 9130"',
  'MANAGEMENT_WHATSAPP_INTERNATIONAL_DISPLAY = "+971 56 229 0270"',
  'ar: "أكاديمية ريلاكس فيكس للسباحة"',
  'en: "Relax Fix Swimming Academy"',
  "PUBLIC_LOCATION = {",
  "PUBLIC_POOL = {",
  'ar: "ICS المشرف — فرع المشرف، أبوظبي"',
  'en: "ICS Al Mushrif — Al Mushrif Branch, Abu Dhabi"',
  'ar: "مسبح داخلي دافئ مع حبال مسارات"',
  'en: "Warm indoor pool with lane ropes"',
  "groupMaxSize: 4",
  "groupChildPriceAED: 450",
  "siblingChildPriceAED: 400",
  "privateAquatic30MinutesAED: 150",
  "privateAquatic60MinutesAED: 250",
  'DISPLAY_NAME_OWNER_APPROVED = "ICS Al Najda"',
  'displayName: "Al Falah"',
  'displayName: "ICS Khalifa"',
  'displayName: "ICS Al Mushrif"',
  "isPublic: false",
  'start: "10:00"',
  'end: "22:00"',
  'start: "16:00"',
  'end: "21:00"',
]) {
  requireText(publicConfig, needle, "central public business configuration");
}
for (const needle of ["971551378660", "0551 378 660"]) {
  forbidText(publicConfig, needle, "retired management contact number");
}
for (const needle of ["najda-street", "ics-khalifa"]) {
  const block = publicConfig.slice(publicConfig.indexOf(`id: "${needle}"`));
  const end = block.indexOf("  },");
  const locationBlock = block.slice(0, end);
  checks += 1;
  if (!locationBlock.includes("isPublic: false") || !locationBlock.includes("bookingEnabled: false") || !locationBlock.includes("localSeoEnabled: false")) {
    throw new Error(`${needle}: closed branch must remain non-public and non-bookable`);
  }
}
const activeBranches = ["ics-mushrif", "ics-al-danah", "ics-al-falah"];
for (const id of activeBranches) {
  const block = publicConfig.split(`id: "${id}"`)[1]?.split("  },")[0] ?? "";
  for (const flag of ["isPublic", "bookingEnabled", "localSeoEnabled"]) {
    requireText(block, `${flag}: true`, id);
  }
}

for (const source of [revenueSections, seo, await text("src/components/chatbot-preview.tsx"), await text("src/platform/booking-automation.ts")]) {
  for (const forbidden of ["ICS Al Najda", "najda-street", "ICS Khalifa", "ics-khalifa"]) {
    forbidText(source, forbidden, "inactive branches");
  }
}

const i18n = await text("src/lib/i18n.tsx");
for (const needle of [
  "initialLang?: Lang",
  "persistPreference?: boolean",
  'initialLang = "ar"',
  "useState<Lang>(initialLang)",
  "if (!persistPreference)",
]) {
  requireText(i18n, needle, "localized language state");
}

requireText(seo, "publicContactHead(lang: PublicLanguage)", "public contact SEO head");
requireText(seo, '"@type": "ContactPage"', "contact page structured data");
requireText(seo, "أكاديمية سباحة في أبوظبي", "Arabic contact title");
requireText(seo, "Swimming Academy Abu Dhabi", "English contact title");

requireText(seo, "publicWinterSwimmingHead(lang: PublicLanguage)", "winter swimming SEO head");
requireText(seo, "Winter Swimming in a Warm Indoor Pool — Al Mushrif", "winter swimming English title");
requireText(seo, "سباحة الشتاء في مسبح مغطى دافئ — المشرف", "winter swimming Arabic title");

const winterRoute = await text("src/routes/winter-swimming-al-mushrif.tsx");
requireText(winterRoute, 'publicWinterSwimmingHead("ar")', "Arabic winter swimming route head");
requireText(winterRoute, '<WinterSwimmingPage language="ar" />', "Arabic winter swimming route component");

const englishWinterRoute = await text("src/routes/en/winter-swimming-al-mushrif.tsx");
requireText(englishWinterRoute, 'publicWinterSwimmingHead("en")', "English winter swimming route head");
requireText(englishWinterRoute, '<WinterSwimmingPage language="en" />', "English winter swimming route component");

requireText(seo, "publicProgramHead(", "program campaign SEO head");
requireText(seo, "campaignId: ProgramCampaignId", "program campaign SEO id");
requireText(seo, "PROGRAM_CAMPAIGNS[campaignId]", "program campaign SEO lookup");
requireText(seo, "campaign.faq", "program FAQ schema input");
requireText(seo, '...(faqNode ? [faqNode] : [])', "program FAQ schema node");
const programCampaigns = `${await text("src/platform/program-campaigns.ts")}\n${await text("src/platform/heated-pool-campaign.ts")}`;
for (const needle of ["Kids Swimming in Al Mushrif | Kids Swimming Coaching Abu Dhabi", "سباحة الأطفال في المشرف | تدريب سباحة للأطفال في أبوظبي", "Adults Swimming & Fear of Water in Abu Dhabi", "سباحة البالغين والخوف من الماء في أبوظبي", "People of Determination Aquatic Training in Abu Dhabi", "تدريب مائي ورياضي لأصحاب الهمم في أبوظبي", "Private & Calm 1-on-1 Swim Coaching in Al Mushrif", "تدريب سباحة خاص وفردي 1 على 1 في المشرف", "Parent Guide & Pre-Assessment FAQ in Abu Dhabi", "دليل الأهل وأسئلة ما قبل التقييم لسباحة الأطفال في أبوظبي", "Al Mushrif Heated Indoor Pool & Safety Standards | Abu Dhabi", "مسبح المشرف الداخلي الدافئ ومعايير السلامة | أبوظبي"]) {
  requireText(programCampaigns, needle, "program campaign SEO title");
}
for (const [campaignId, path] of [["kids-swimming-al-mushrif", "kids-swimming-al-mushrif"], ["adults-swimming-abu-dhabi", "adults-swimming-abu-dhabi"], ["people-of-determination-swimming", "people-of-determination-swimming"], ["private-swimming-al-mushrif", "private-swimming-al-mushrif"], ["parent-swim-guide-abu-dhabi", "parent-swim-guide-abu-dhabi"], ["al-mushrif-heated-pool", "al-mushrif-heated-pool"]]) {
  const arabicCampaignRoute = await text(`src/routes/${path}.tsx`);
  requireText(arabicCampaignRoute, `publicProgramHead("${campaignId}", "ar")`, `Arabic ${campaignId} route head`);
  requireText(arabicCampaignRoute, `<ProgramLandingPage campaignId="${campaignId}" language="ar" />`, `Arabic ${campaignId} route component`);
  const englishCampaignRoute = await text(`src/routes/en/${path}.tsx`);
  requireText(englishCampaignRoute, `publicProgramHead("${campaignId}", "en")`, `English ${campaignId} route head`);
  requireText(englishCampaignRoute, `<ProgramLandingPage campaignId="${campaignId}" language="en" />`, `English ${campaignId} route component`);
}

const contactRoute = await text("src/routes/contact.tsx");
requireText(contactRoute, 'publicContactHead("ar")', "Arabic contact route head");
requireText(contactRoute, '<PublicContactPage language="ar" />', "Arabic contact route component");

const englishContactRoute = await text("src/routes/en/contact.tsx");
requireText(englishContactRoute, 'publicContactHead("en")', "English contact route head");
requireText(englishContactRoute, '<PublicContactPage language="en" />', "English contact route component");

const contactPage = await text("src/components/public-contact-page.tsx");
for (const needle of [
  "pixelandreel",
  "Business Bay",
  "971500000000",
  "971 50 000 0000",
  "استوديو تصميم",
  "Free quote",
  "info@pixelandreel",
]) {
  forbidText(contactPage, needle, "public contact page");
}

const rootRoute = await text("src/routes/__root.tsx");
for (const needle of [
  "useLocation",
  "localizedPublicLanguage(pathname: string)",
  "localizedPublicHome(language: Lang)",
  "localizedLanguageSwitchTarget(pathname: string)",
  'pathname === "/en"',
  'if (pathname === "/") return "/en"',
  'if (pathname === "/en") return "/"',
  'if (pathname === "/privacy") return "/en/privacy"',
  'if (pathname === "/en/privacy") return "/privacy"',
  'if (pathname === "/contact") return "/en/contact"',
  'if (pathname === "/en/contact") return "/contact"',
  "const publicHome = localizedPublicHome(lang)",
  "const languageSwitchTarget = localizedLanguageSwitchTarget(pathname)",
  "const languageSwitchHref = languageSwitchTarget",
  "to={publicHome}",
  'href={isPublicHome ? "#programs" : `${publicHome}#programs`}',
  'href={isPublicHome ? "#book" : `${publicHome}#book`}',
  "href={languageSwitchHref}",
  'setLang(lang === "ar" ? "en" : "ar")',
  '"/kids-swimming-al-mushrif": "/en/kids-swimming-al-mushrif"',
  '"/en/kids-swimming-al-mushrif": "/kids-swimming-al-mushrif"',
  '"/adults-swimming-abu-dhabi": "/en/adults-swimming-abu-dhabi"',
  '"/en/adults-swimming-abu-dhabi": "/adults-swimming-abu-dhabi"',
  '"/people-of-determination-swimming": "/en/people-of-determination-swimming"',
  '"/en/people-of-determination-swimming": "/people-of-determination-swimming"',
  '"/private-swimming-al-mushrif": "/en/private-swimming-al-mushrif"',
  '"/en/private-swimming-al-mushrif": "/private-swimming-al-mushrif"',
  '"/parent-swim-guide-abu-dhabi": "/en/parent-swim-guide-abu-dhabi"',
  '"/en/parent-swim-guide-abu-dhabi": "/parent-swim-guide-abu-dhabi"',
  '"/al-mushrif-heated-pool": "/en/al-mushrif-heated-pool"',
  '"/en/al-mushrif-heated-pool": "/al-mushrif-heated-pool"',
  'label: "kidsNav"',
  'label: "adultsNav"',
  'label: "podNav"',
  'label: "privateNav"',
  'label: "parentGuideNav"',
  'label: "heatedPoolNav"',
  "const programLinks = PROGRAM_LINKS.map",
  "href={link.href}",
  "<html lang={pageLang}",
  "initialLang={publicLang}",
  "persistPreference={!isLocalizedPublicPage}",
]) {
  requireText(rootRoute, needle, "localized document shell");
}
if (rootRoute.includes("DeferredChatbotPreview")) {
  throw new Error("localized document shell: legacy duplicate chatbot must not be mounted");
}
for (const routePath of ["src/routes/index.tsx", "src/routes/en.tsx"]) {
  const routeSource = await text(routePath);
  requireText(routeSource, "<SalesAssistant />", `${routePath} assistant mount`);
}

const robots = await text("public/robots.txt");
for (const needle of [
  "Allow: /",
  "Disallow: /api/",
  "Disallow: /os",
  "Disallow: /staff",
  "Disallow: /admin",
  "Sitemap: https://www.relaxfixuae.com/sitemap.xml",
]) {
  requireText(robots, needle, "robots policy");
}

const sitemap = await text("public/sitemap.xml");
for (const needle of [
  "https://www.relaxfixuae.com/</loc>",
  "https://www.relaxfixuae.com/en</loc>",
  "https://www.relaxfixuae.com/al-mushrif-heated-pool</loc>",
  "https://www.relaxfixuae.com/en/al-mushrif-heated-pool</loc>",
  "https://www.relaxfixuae.com/winter-swimming-al-mushrif</loc>",
  "https://www.relaxfixuae.com/en/winter-swimming-al-mushrif</loc>",
  "https://www.relaxfixuae.com/kids-swimming-al-mushrif</loc>",
  "https://www.relaxfixuae.com/en/kids-swimming-al-mushrif</loc>",
  "https://www.relaxfixuae.com/adults-swimming-abu-dhabi</loc>",
  "https://www.relaxfixuae.com/en/adults-swimming-abu-dhabi</loc>",
  "https://www.relaxfixuae.com/people-of-determination-swimming</loc>",
  "https://www.relaxfixuae.com/en/people-of-determination-swimming</loc>",
  "https://www.relaxfixuae.com/private-swimming-al-mushrif</loc>",
  "https://www.relaxfixuae.com/en/private-swimming-al-mushrif</loc>",
  "https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi</loc>",
  "https://www.relaxfixuae.com/en/parent-swim-guide-abu-dhabi</loc>",
  "https://www.relaxfixuae.com/locations/ics-mushrif</loc>",
  'hreflang="ar-AE"',
  'hreflang="en-AE"',
  'hreflang="x-default"',
]) {
  requireText(sitemap, needle, "public sitemap");
}
for (const needle of ["/os", "/staff", "/admin", "/api/", "/locations/najda-street", "/locations/ics-khalifa"]) {
  forbidText(sitemap, needle, "public sitemap");
}
const sitemapRoute = await text("src/routes/sitemap[.]xml.ts");
requireText(sitemapRoute, "https://www.relaxfixuae.com/winter-swimming-al-mushrif</loc>", "server winter sitemap");
requireText(sitemapRoute, "https://www.relaxfixuae.com/al-mushrif-heated-pool</loc>", "server heated pool sitemap");
for (const needle of ["https://www.relaxfixuae.com/kids-swimming-al-mushrif</loc>", "https://www.relaxfixuae.com/en/kids-swimming-al-mushrif</loc>", "https://www.relaxfixuae.com/adults-swimming-abu-dhabi</loc>", "https://www.relaxfixuae.com/en/adults-swimming-abu-dhabi</loc>", "https://www.relaxfixuae.com/people-of-determination-swimming</loc>", "https://www.relaxfixuae.com/en/people-of-determination-swimming</loc>", "https://www.relaxfixuae.com/private-swimming-al-mushrif</loc>", "https://www.relaxfixuae.com/en/private-swimming-al-mushrif</loc>", "https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi</loc>", "https://www.relaxfixuae.com/en/parent-swim-guide-abu-dhabi</loc>"]) {
  requireText(sitemapRoute, needle, "server program sitemap");
}
requireText(sitemapRoute, "https://www.relaxfixuae.com/locations/ics-mushrif</loc>", "server sitemap");
for (const needle of ["/locations/najda-street", "/locations/ics-khalifa"]) {
  forbidText(sitemapRoute, needle, "server sitemap");
}

const vercel = await text("vercel.json");
for (const needle of [
  '"source": "/(.*)"',
  '"key": "X-Content-Type-Options"',
  '"value": "nosniff"',
  '"key": "Referrer-Policy"',
  '"value": "strict-origin-when-cross-origin"',
  '"key": "Permissions-Policy"',
  '"key": "X-Frame-Options"',
  '"value": "DENY"',
  '"source": "/api/(.*)"',
  '"source": "/os/(.*)"',
  '"source": "/os"',
  '"source": "/staff"',
  '"source": "/admin"',
  '"key": "X-Robots-Tag"',
  '"value": "noindex, nofollow, noarchive"',
]) {
  requireText(vercel, needle, "security and private-route headers");
}
for (const source of ["/najda-street", "/locations/najda-street", "/locations/ics-khalifa"]) {
  const redirectBlock = vercel.slice(vercel.indexOf(`"source": "${source}"`));
  checks += 1;
  if (!redirectBlock.slice(0, 160).includes('"destination": "/locations/ics-mushrif"') || !redirectBlock.slice(0, 160).includes('"permanent": true')) {
    throw new Error(`closed branch redirect missing or not permanent: ${source}`);
  }
}

const gitignore = await text(".gitignore");
requireText(gitignore, ".env", "environment-file ignore rule");

const assistant = await text("src/components/sales-assistant.tsx");
for (const needle of ['className="fixed bottom-24 end-3 z-[80] inline-flex', 'aria-haspopup="dialog"', "مساعد البرنامج", "Program assistant"]) {
  requireText(assistant, needle, "visible public assistant");
}
forbidText(assistant, "hidden h-14 w-14", "visible public assistant");

const publicHome = await text("src/components/public-home.tsx");
requireText(publicHome, "freeAssessmentHref", "free assessment WhatsApp CTA");
requireText(publicHome, "buildWhatsAppMessage(booking, lang)", "localized post-booking WhatsApp message");

for (const prefix of ["", "en/"]) {
  const route = await text(`src/routes/${prefix}locations.$locationId.tsx`);
  requireText(route, `createFileRoute("/${prefix}locations/$locationId")`, "localized branch");
  for (const id of activeBranches) {
    const path = `/${prefix}locations/${id}`;
    requireText(sitemap, `${path}</loc>`, "active branch");
    forbidText(vercel, `"source": "${path}"`, "active branch must not redirect");
  }
}
const locationRoute = await text("src/components/local-location-page.tsx");
requireText(locationRoute, "otherLocations.length > 0", "location page avoids an empty other-locations section");

const publicHomeUx = await text("src/components/public-home.tsx");
for (const needle of [
  "missingLabels",
  "requiredHint",
  "completeRequired",
  "categoriesForGender",
  "isCategoryCompatible",
  "bookingCategoryLabel",
  "bookingTrainingLabel",
  "bookingDateLabel",
  "bookingTimeLabel",
  'aria-live="polite"',
]) {
  requireText(publicHomeUx, needle, "booking guidance and localization");
}
forbidText(publicHomeUx, 'SectionEyebrow>{tr("faqTitle")}', "duplicate FAQ eyebrow heading");
requireText(publicHomeUx, "text-[10px] font-bold leading-tight sm:text-xs", "mobile wizard step labels");
requireText(publicHomeUx, "دقيقة", "localized session duration");

const revenueUx = await text("src/components/revenue-sections.tsx");
requireText(revenueUx, "locationsEyebrow", "locations section eyebrow");
requireText(revenueUx, "TRAINING_LOCATIONS.length > 1", "single-location grid width");

for (const needle of [
  'aria-controls="public-mobile-menu"',
  "aria-expanded={mobileMenuOpen}",
  'tr("bookNow")',
  'tr("measurementSettings")',
  "openAnalyticsConsentSettings",
  "{programLinks.map((link) => (",
]) {
  requireText(rootRoute, needle, "mobile navigation and footer settings");
}

for (const [label, xml] of [
  ["static", sitemap],
  ["server", sitemapRoute],
]) {
  forbidText(xml, "https://relaxfixuae.com", `${label} sitemap non-canonical host`);
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    checks += 1;
    if (!match[1].startsWith("https://www.relaxfixuae.com/")) {
      throw new Error(`${label} sitemap contains a non-canonical or redirecting URL: ${match[1]}`);
    }
  }
}

console.log(`Public SEO verification passed (${checks} assertions).`);
