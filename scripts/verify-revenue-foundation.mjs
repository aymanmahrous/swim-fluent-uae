import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(path, "utf8");
const [
  config,
  revenueSections,
  chatbotKnowledge,
  salesAssistant,
  bookingAutomation,
  store,
  analytics,
  envExample,
  n8nSource,
  contentSchedule,
  gbpAudit,
] = await Promise.all([
  read("src/platform/public-business-config.ts"),
  read("src/components/revenue-sections.tsx"),
  read("src/platform/chatbot-knowledge.ts"),
  read("src/components/sales-assistant.tsx"),
  read("src/platform/booking-automation.ts"),
  read("src/lib/store.ts"),
  read("src/platform/public-analytics.ts"),
  read(".env.example"),
  read("automation/n8n/relax-fix-lead-preview-internal-alert.json"),
  read("docs/content/REVENUE_30_DAY_BILINGUAL_CONTENT_SCHEDULE_2026-07-20.md"),
  read("docs/seo/GBP_AUDIT_AND_DECISION_PACK_2026-07-20.md"),
]);

for (const value of [
  'OPERATIONAL_EMAIL = "ayman@relaxfixuae.com"',
  'BOOKING_WHATSAPP_NUMBER = "971588219130"',
  'BOOKING_WHATSAPP_DISPLAY = "0588 219 130"',
  'MANAGEMENT_WHATSAPP_NUMBER = "971562290270"',
  'MANAGEMENT_WHATSAPP_DISPLAY = "056 229 0270"',
  "groupMaxSize: 4",
  "groupChildPriceAED: 450",
  "siblingChildPriceAED: 400",
  "privateAquatic30MinutesAED: 150",
  "privateAquatic60MinutesAED: 250",
  "ICS Al Najda",
  "ICS Al Falah",
  "ICS Khalifa",
  "ICS Mushrif",
  "Rgu2vKH7JDigAQQx6",
  "isPublic: false",
  "bookingEnabled: false",
  "localSeoEnabled: false",
  'start: "10:00"',
  'end: "22:00"',
  'start: "16:00"',
  'end: "21:00"',
]) {
  assert.ok(config.includes(value), `Missing central revenue fact: ${value}`);
}
assert.ok(!config.includes("landSessionPriceAED"), "Superseded land-session price must not remain public");
assert.ok(!config.includes("aquaticSessionPriceAED"), "Superseded undifferentiated aquatic price must not remain public");

const registryMatch = config.match(/TRAINING_LOCATION_REGISTRY:[^=]+=[\s\S]*?\[([\s\S]*?)\]\s+as const;/);
assert.ok(registryMatch, "Training location registry could not be parsed");
const registry = Function(
  "DISPLAY_NAME_OWNER_APPROVED",
  "GOOGLE_MAPS_NAME",
  `return [${registryMatch[1]}]`,
)("ICS Al Najda", "ICS Al Danah - International Community School");
const publicLocations = registry.filter((location) => location.isPublic);
assert.equal(publicLocations.length, 1, "Exactly one location must be public");
assert.deepEqual(publicLocations.map((location) => location.displayName), ["ICS Al Mushrif"]);
assert.equal(new Set(publicLocations.map((location) => location.shortUrl)).size, publicLocations.length, "A public Maps short URL cannot be reused by another public location");
assert.equal(new Set(publicLocations.map((location) => location.resolvedUrl)).size, publicLocations.length, "A resolved Maps destination cannot be reused by another public location");
assert.ok(publicLocations.every((location) => !location.displayName.includes("Al Danah")), "Al Danah must not be a public display location");

for (const closedId of ["najda-street", "ics-al-falah", "ics-khalifa"]) {
  const closed = registry.find((location) => location.id === closedId);
  assert.ok(closed, `Missing closed branch record: ${closedId}`);
  assert.equal(closed.isPublic, false, `${closedId} must not be public`);
  assert.equal(closed.bookingEnabled, false, `${closedId} must not accept bookings`);
  assert.equal(closed.localSeoEnabled, false, `${closedId} must not publish local SEO pages`);
}
const mushrif = registry.find((location) => location.id === "ics-mushrif");
assert.equal(mushrif?.isPublic, true);
assert.equal(mushrif?.bookingEnabled, true);
assert.equal(mushrif?.localSeoEnabled, true);
const hiddenDanah = registry.find((location) => location.id === "ics-al-danah");
assert.equal(hiddenDanah?.isPublic, false);
assert.equal(hiddenDanah?.bookingEnabled, false);
assert.equal(hiddenDanah?.localSeoEnabled, false);
const najda = registry.find((location) => location.id === "najda-street");
assert.equal(najda?.displayName, "ICS Al Najda");
assert.equal(najda?.googleMapsObservedName, "ICS Al Danah - International Community School");
assert.equal(najda?.placeId, null, "Do not invent an unverified Google Place ID");

for (const value of [
  'id="pricing"',
  'id="locations"',
  'id="contact"',
  "احجز تقييمك الأولي المجاني عبر واتساب",
  "Book your free initial assessment via WhatsApp",
  "للأطفال من أصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم.",
  "For People of Determination: safe, structured one-to-one aquatic and sports training.",
  "PUBLIC_PRICING.groupMaxSize",
  "Sending a request does not mean the appointment is confirmed",
  "إرسال الطلب لا يعني أن الموعد أصبح مؤكدًا",
  "General information is not medical diagnosis or treatment",
  "MANAGEMENT_WHATSAPP_DISPLAY",
]) {
  assert.ok(revenueSections.includes(value), `Missing public conversion or approved-truth contract: ${value}`);
}
for (const forbidden of [
  "PUBLIC_PRICING.groupChildPriceAED",
  "PUBLIC_PRICING.siblingChildPriceAED",
  "PUBLIC_PRICING.privateAquatic30MinutesAED",
  "PUBLIC_PRICING.privateAquatic60MinutesAED",
  "AED 450",
  "AED 400",
  "AED 150",
  "AED 250",
  "450 درهم",
  "400 درهم",
  "150 درهم",
  "250 درهم",
  "التأهيل الحركي",
  "mobility support",
  "rehabilitation",
  "therapy",
]) {
  assert.ok(!revenueSections.includes(forbidden), `Static price or prohibited claim remains in revenue sections: ${forbidden}`);
}

for (const value of [
  "BOOKING_WHATSAPP_DISPLAY",
  "MANAGEMENT_WHATSAPP_DISPLAY",
  "OPERATIONAL_EMAIL",
  "PUBLIC_PRICING.groupMaxSize",
  "احجز تقييمك الأولي المجاني عبر واتساب",
  "Book your free initial assessment via WhatsApp",
  "للأطفال من أصحاب الهمم: تدريب مائي ورياضي فردي آمن ومنظّم.",
  "إرسال الطلب لا يعني أن الموعد أصبح مؤكدًا",
  "Submitting a request does not confirm an appointment",
]) {
  assert.ok(chatbotKnowledge.includes(value), `Missing chatbot approved-truth contract: ${value}`);
}
for (const forbidden of [
  "PUBLIC_PRICING.groupChildPriceAED",
  "PUBLIC_PRICING.siblingChildPriceAED",
  "PUBLIC_PRICING.privateAquatic30MinutesAED",
  "PUBLIC_PRICING.privateAquatic60MinutesAED",
  "450 درهم",
  "AED 450",
  "التأهيل الحركي",
  "mobility support",
  "النجدة",
  "خليفة",
  "Najda",
  "Khalifa",
]) {
  assert.ok(!chatbotKnowledge.includes(forbidden), `Static price, closed branch or prohibited claim remains in chatbot knowledge: ${forbidden}`);
}

for (const value of [
  "detectChatbotIntent",
  "CHATBOT_QUICK_REPLY_INTENTS",
  "businessWhatsAppUrl(settings)",
  "relaxfix:conversation-start",
  "fixed bottom-24 end-3 z-[80] inline-flex",
  "مساعد البرنامج",
  "Program assistant",
]) {
  assert.ok(salesAssistant.includes(value), `Missing chatbot UI contract: ${value}`);
}

for (const value of [
  "VITE_ENABLE_CALENDAR_BOOKING",
  "VITE_ENABLE_BOOKING_EMAIL",
  "VITE_ENABLE_N8N_BOOKING",
  "VITE_BOOKING_AUTOMATION_TEST_MODE",
  "preventDoubleBooking: true",
  "requireConflictCheckBeforeDisplay: true",
  "idempotencyRequired: true",
  "Initial Assessment — Booking",
  "calendar-failure",
  "n8n-failure",
]) {
  assert.ok(bookingAutomation.includes(value), `Missing booking automation control: ${value}`);
}

assert.ok(store.includes("generalHoursForWeekday"), "Slot generation does not use central hours");
assert.ok(store.includes('buildWhatsAppMessage(booking: Booking, language: "ar" | "en" = "en")'), "Post-booking WhatsApp message must accept the active language");
assert.ok(store.includes("طلب تقييم جديد - ${PUBLIC_BRAND.ar}"), "Arabic post-booking WhatsApp message is missing");
assert.ok(store.includes("New Assessment Request - ${PUBLIC_BRAND.en}"), "English post-booking WhatsApp message is missing");
assert.ok(store.includes("الاسم:"), "Arabic post-booking fields are incomplete");
assert.ok(analytics.includes("window.dataLayer?.push(arguments)"), "Verified gtag queue protocol fix is missing");
assert.ok(analytics.includes('"consent", "default"'), "Default denied Consent Mode is missing");

for (const flag of [
  "VITE_ENABLE_CALENDAR_BOOKING=false",
  "VITE_ENABLE_BOOKING_EMAIL=false",
  "VITE_ENABLE_N8N_BOOKING=false",
  "VITE_BOOKING_AUTOMATION_TEST_MODE=true",
]) {
  assert.ok(envExample.includes(flag), `Unsafe automation default: ${flag}`);
}

const workflow = JSON.parse(n8nSource);
assert.equal(workflow.active, false, "n8n workflow must remain inactive");
assert.equal(workflow.meta.relaxFixMode, "preview-only-fictional-data");
assert.equal(workflow.meta.testMode, true);
assert.equal(workflow.meta.externalWritesEnabled, false);
assert.equal(workflow.meta.technicalAccount, "swimmingayman@gmail.com");
assert.equal(workflow.meta.operationalAccount, "relaxfix2026@gmail.com");
assert.equal(workflow.meta.workflowSuite.length, 14);
assert.ok(!n8nSource.includes("ics-al-danah"));
assert.ok(n8nSource.includes("najda-street"));
assert.ok(n8nSource.includes("external_write_performed: false"));
assert.ok(n8nSource.includes("calendar_conflict_check_required"));
assert.ok(n8nSource.includes("idempotency_key"));
assert.ok(n8nSource.includes("maximum-2-after-idempotency-check"));

assert.ok(contentSchedule.includes("REVIEW_REQUIRED_BEFORE_PUBLISH = true"));
assert.ok(contentSchedule.includes("| 30 |"));
assert.ok(contentSchedule.includes("Najda Street"));
assert.ok(!contentSchedule.includes("ICS Al Danah"));
assert.ok(gbpAudit.includes("GBP_LIVE_WRITE_AUTHORIZED = false"));
assert.ok(gbpAudit.includes("Training locations"));
assert.ok(!gbpAudit.includes("Branches"));

for (const value of [
  "GOOGLE_CALENDAR_OPERATIONAL_ACCOUNT=relaxfix2026@gmail.com",
  "GOOGLE_CALENDAR_NAJDA_STREET_ID=server-config-only",
  "GOOGLE_CALENDAR_ICS_AL_FALAH_ID=server-config-only",
  "GOOGLE_CALENDAR_ICS_KHALIFA_ID=server-config-only",
  "GOOGLE_CALENDAR_ICS_MUSHRIF_ID=server-config-only",
  "N8N_TECHNICAL_ACCOUNT=swimmingayman@gmail.com",
]) {
  assert.ok(envExample.includes(value), `Missing account/resource separation: ${value}`);
}

console.log("Revenue, approved-truth, single-branch, free-assessment, localized WhatsApp and automation foundation verification passed.");
