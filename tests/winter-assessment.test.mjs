import assert from "node:assert/strict";
import test from "node:test";
import { MANAGEMENT_WHATSAPP_NUMBER } from "../src/platform/public-business-config.ts";
import {
  WINTER_AGE_OPTIONS,
  WINTER_COMFORT_OPTIONS,
  WINTER_GOAL_OPTIONS,
  buildWinterAssessmentWhatsAppMessage,
  winterAssessmentWhatsAppUrl,
  winterRecommendation,
} from "../src/platform/winter-assessment.ts";

const ageGroups = WINTER_AGE_OPTIONS.map((option) => option.value);
const comfortLevels = WINTER_COMFORT_OPTIONS.map((option) => option.value);
const goals = WINTER_GOAL_OPTIONS.map((option) => option.value);

test("the winter assessment exposes the approved three answer groups", () => {
  assert.deepEqual(ageGroups, ["child", "adult", "pod"]);
  assert.deepEqual(comfortLevels, ["fearful", "beginner", "basics"]);
  assert.deepEqual(goals, ["confidence", "skill_fitness", "structured"]);

  assert.equal(WINTER_AGE_OPTIONS[2].label.en, "People of Determination");
  assert.equal(WINTER_COMFORT_OPTIONS[0].label.en, "Fearful");
  assert.equal(WINTER_GOAL_OPTIONS[2].label.en, "Structured Individual Training");
});

test("every answer combination produces a bilingual recommendation without medical claims", () => {
  const forbidden =
    /rehabilitation|therapy|treatment|diagnosis|adaptive|mobility support|التأهيل|إعادة تأهيل|علاج|تشخيص/iu;

  for (const age of ageGroups) {
    for (const comfort of comfortLevels) {
      for (const goal of goals) {
        const answers = { age, comfort, goal };
        for (const language of ["ar", "en"]) {
          const recommendation = winterRecommendation(answers, language);
          assert.ok(recommendation.title.length > 0);
          assert.ok(recommendation.summary.length > 0);
          assert.doesNotMatch(recommendation.title, forbidden);
          assert.doesNotMatch(recommendation.summary, forbidden);
        }
      }
    }
  }
});

test("the WhatsApp message carries all three answers to the booking number", () => {
  const answers = { age: "child", comfort: "fearful", goal: "confidence" };
  const url = winterAssessmentWhatsAppUrl(answers, "en");
  const parsed = new URL(url);

  assert.equal(parsed.origin, "https://wa.me");
  assert.equal(parsed.pathname, "/971588219130");
  assert.ok(!url.includes(MANAGEMENT_WHATSAPP_NUMBER));

  const message = parsed.searchParams.get("text");
  assert.ok(message);
  assert.match(message, /Age group: Child/);
  assert.match(message, /Comfort in water: Fearful/);
  assert.match(message, /Goal: Confidence/);
  assert.match(message, /Recommended program: Kids Water Confidence Path/);
  assert.equal(message, buildWinterAssessmentWhatsAppMessage(answers, "en"));
});

test("the Arabic WhatsApp message is localized and includes the structured training recommendation", () => {
  const answers = { age: "pod", comfort: "beginner", goal: "structured" };
  const url = winterAssessmentWhatsAppUrl(answers, "ar");
  const parsed = new URL(url);

  assert.equal(parsed.pathname, "/971588219130");
  const message = parsed.searchParams.get("text");
  assert.ok(message);
  assert.match(message, /الفئة العمرية: من أصحاب الهمم/);
  assert.match(message, /الراحة في الماء: مبتدئ/);
  assert.match(message, /الهدف: تدريب فردي منظم/);
  assert.match(message, /تدريب مائي ورياضي فردي آمن ومنظّم/);
});
