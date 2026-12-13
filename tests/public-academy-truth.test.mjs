import assert from "node:assert/strict";
import test from "node:test";
import {
  BOOKING_WHATSAPP_DISPLAY,
  BOOKING_WHATSAPP_NUMBER,
  MANAGEMENT_WHATSAPP_DISPLAY,
  MANAGEMENT_WHATSAPP_E164,
  MANAGEMENT_WHATSAPP_NUMBER,
  OPERATIONAL_EMAIL,
  PUBLIC_BRAND,
  TRAINING_LOCATIONS,
  operationalWhatsAppUrl,
} from "../src/platform/public-business-config.ts";
import { buildWhatsAppMessage } from "../src/lib/store.ts";

const booking = {
  id: "00000000-0000-4000-8000-000000000001",
  createdAt: "2026-08-01T00:00:00.000Z",
  fearOfWater: true,
  name: "Test Learner",
  phone: "+971500000000",
  gender: "Female",
  category: "Girl",
  location: "ICS Al Mushrif",
  swamBefore: false,
  trainingType: "Private",
  requestedDate: "2026-08-09",
  slot: "17:00",
  status: "pending",
};

test("only ICS Al Mushrif is public and bookable", () => {
  assert.deepEqual(
    TRAINING_LOCATIONS.map((location) => location.id),
    ["ics-mushrif"],
  );
  assert.equal(TRAINING_LOCATIONS[0].displayName, "ICS Al Mushrif");
  assert.equal(TRAINING_LOCATIONS[0].bookingEnabled, true);
  assert.equal(TRAINING_LOCATIONS[0].localSeoEnabled, true);
});

test("booking and management WhatsApp numbers remain separated", () => {
  assert.equal(BOOKING_WHATSAPP_NUMBER, "971588219130");
  assert.equal(BOOKING_WHATSAPP_DISPLAY, "0588 219 130");
  assert.equal(MANAGEMENT_WHATSAPP_NUMBER, "971562290270");
  assert.equal(MANAGEMENT_WHATSAPP_DISPLAY, "056 229 0270");
  assert.equal(MANAGEMENT_WHATSAPP_E164, "+971562290270");
  assert.equal(OPERATIONAL_EMAIL, "ayman@relaxfixuae.com");

  assert.equal(operationalWhatsAppUrl(), "https://wa.me/971588219130");
  assert.ok(operationalWhatsAppUrl("مرحبًا").startsWith("https://wa.me/971588219130?text="));
  assert.ok(!operationalWhatsAppUrl("مرحبًا").includes(MANAGEMENT_WHATSAPP_NUMBER));
});

test("post-booking WhatsApp message follows the active language", () => {
  const arabic = decodeURIComponent(buildWhatsAppMessage(booking, "ar"));
  const english = decodeURIComponent(buildWhatsAppMessage(booking, "en"));

  assert.match(arabic, new RegExp(`طلب تقييم جديد - ${PUBLIC_BRAND.ar}`));
  assert.match(arabic, /الاسم: Test Learner/);
  assert.match(arabic, /الموقع: ICS Al Mushrif/);
  assert.match(arabic, /الخوف من الماء: نعم/);

  assert.match(english, new RegExp(`New Assessment Request - ${PUBLIC_BRAND.en}`));
  assert.match(english, /Name: Test Learner/);
  assert.match(english, /Location: ICS Al Mushrif/);
  assert.match(english, /Fear of water: Yes/);
});
