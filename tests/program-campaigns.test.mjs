import assert from "node:assert/strict";
import test from "node:test";
import {
  PROGRAM_CAMPAIGNS,
  buildProgramAssessmentWhatsAppMessage,
  programAssessmentWhatsAppUrl,
  programRecommendation,
} from "../src/platform/program-campaigns.ts";
import { MANAGEMENT_WHATSAPP_NUMBER } from "../src/platform/public-business-config.ts";

const campaignIds = Object.keys(PROGRAM_CAMPAIGNS);
const forbiddenClaims =
  /rehabilitation|therapy|treatment|diagnosis|adaptive|mobility support|التأهيل|إعادة تأهيل|علاج|تشخيص/iu;

test("the program campaigns expose bilingual paths and a three-step assessment", () => {
  assert.deepEqual(campaignIds, [
    "kids-swimming-al-mushrif",
    "adults-swimming-abu-dhabi",
    "people-of-determination-swimming",
    "private-swimming-al-mushrif",
    "parent-swim-guide-abu-dhabi",
    "al-mushrif-heated-pool",
  ]);

  const paths = new Set();
  for (const campaignId of campaignIds) {
    const campaign = PROGRAM_CAMPAIGNS[campaignId];

    assert.ok(campaign.paths.ar.startsWith("/"));
    assert.ok(!campaign.paths.ar.startsWith("/en/"));
    assert.ok(campaign.paths.en.startsWith("/en/"));
    assert.ok(campaign.seo.ar.title.length > 0);
    assert.ok(campaign.seo.en.title.length > 0);
    assert.ok(campaign.seo.ar.description.length > 0);
    assert.ok(campaign.seo.en.description.length > 0);

    assert.equal(campaign.assessment.steps.length, 3);
    assert.deepEqual(
      campaign.assessment.steps.map((step) => step.key),
      ["age", "comfort", "goal"],
    );
    for (const step of campaign.assessment.steps) {
      assert.equal(step.options.length, 3);
      for (const option of step.options) {
        assert.ok(option.label.ar.length > 0);
        assert.ok(option.label.en.length > 0);
      }
    }

    for (const path of [campaign.paths.ar, campaign.paths.en]) {
      assert.ok(!paths.has(path), `duplicate program path: ${path}`);
      paths.add(path);
    }
  }
});

test("every campaign answer combination produces a safe bilingual recommendation", () => {
  for (const campaignId of campaignIds) {
    const { steps } = PROGRAM_CAMPAIGNS[campaignId].assessment;

    for (const age of steps[0].options) {
      for (const comfort of steps[1].options) {
        for (const goal of steps[2].options) {
          const answers = {
            age: age.value,
            comfort: comfort.value,
            goal: goal.value,
          };

          for (const language of ["ar", "en"]) {
            const recommendation = programRecommendation(campaignId, answers, language);
            assert.ok(recommendation.title.length > 0);
            assert.ok(recommendation.summary.length > 0);
            assert.doesNotMatch(recommendation.title, forbiddenClaims);
            assert.doesNotMatch(recommendation.summary, forbiddenClaims);
          }
        }
      }
    }
  }
});

test("WhatsApp URLs use the booking number and carry all three answers", () => {
  for (const campaignId of campaignIds) {
    const { steps } = PROGRAM_CAMPAIGNS[campaignId].assessment;
    const answers = {
      age: steps[0].options[0].value,
      comfort: steps[1].options[0].value,
      goal: steps[2].options[0].value,
    };

    for (const language of ["ar", "en"]) {
      const url = programAssessmentWhatsAppUrl(campaignId, answers, language);
      const parsed = new URL(url);

      assert.equal(parsed.origin, "https://wa.me");
      assert.equal(parsed.pathname, "/971588219130");
      assert.ok(!url.includes(MANAGEMENT_WHATSAPP_NUMBER));

      const message = parsed.searchParams.get("text");
      assert.ok(message);
      assert.equal(message, buildProgramAssessmentWhatsAppMessage(campaignId, answers, language));
      assert.match(message, language === "ar" ? /الفئة العمرية:/ : /Age group:/);
      assert.match(message, language === "ar" ? /الراحة في الماء:/ : /Comfort in water:/);
      assert.match(message, language === "ar" ? /الهدف:/ : /Goal:/);
      assert.match(message, language === "ar" ? /البرنامج المقترح:/ : /Recommended program:/);
    }
  }
});

test("the People of Determination Arabic flow uses only the approved service wording", () => {
  const answers = { age: "child", comfort: "new", goal: "structured" };
  const url = programAssessmentWhatsAppUrl("people-of-determination-swimming", answers, "ar");
  const message = new URL(url).searchParams.get("text");

  assert.ok(message);
  assert.match(message, /لتدريب مائي ورياضي لأصحاب الهمم/);
  assert.match(message, /الفئة العمرية: طفل/);
  assert.match(message, /الراحة في الماء: أول تجربة في الماء/);
  assert.match(message, /الهدف: تدريب مائي منظم/);
  assert.match(message, /تدريب مائي ورياضي فردي آمن ومنظّم/);
  assert.doesNotMatch(message, forbiddenClaims);
});

test("the new Al Mushrif conversion pages use the approved paths and parent FAQ", () => {
  assert.deepEqual(PROGRAM_CAMPAIGNS["private-swimming-al-mushrif"].paths, {
    ar: "/private-swimming-al-mushrif",
    en: "/en/private-swimming-al-mushrif",
  });
  assert.deepEqual(PROGRAM_CAMPAIGNS["parent-swim-guide-abu-dhabi"].paths, {
    ar: "/parent-swim-guide-abu-dhabi",
    en: "/en/parent-swim-guide-abu-dhabi",
  });
  assert.equal("faq" in PROGRAM_CAMPAIGNS["private-swimming-al-mushrif"], false);

  const faq = PROGRAM_CAMPAIGNS["parent-swim-guide-abu-dhabi"].faq;
  assert.ok(faq);
  assert.ok(faq.length >= 5);
  for (const item of faq) {
    assert.ok(item.question.ar.length > 0);
    assert.ok(item.question.en.length > 0);
    assert.ok(item.answer.ar.length > 0);
    assert.ok(item.answer.en.length > 0);
  }
});

test("campaigns keep the two Mushrif pages specific and the parent guide covers all active branches", () => {
  const newCampaignIds = [
    "private-swimming-al-mushrif",
    "parent-swim-guide-abu-dhabi",
    "al-mushrif-heated-pool",
  ];
  const forbiddenClaims =
    /rehabilitation|therapy|treatment|diagnosis|adaptive|mobility support|التأهيل|إعادة تأهيل|علاج|تشخيص/iu;
  const staticPrice = /(?:AED\s*\d|\d+\s*(?:AED|درهم))/iu;

  for (const campaignId of newCampaignIds) {
    const campaign = PROGRAM_CAMPAIGNS[campaignId];
    const copy = JSON.stringify(campaign);

    assert.match(copy, /ICS Al Mushrif/);
    assert.doesNotMatch(copy, /Khalifa|Najda|خليفة|النجدة/i);
    if (campaignId === "parent-swim-guide-abu-dhabi") {
      assert.match(copy, /Al Mushrif, Al Danah and Al Falah/);
      assert.match(copy, /المشرف والدانة والفلاح/);
      assert.doesNotMatch(copy, /Mushrif only|المشرف فقط/i);
    } else {
      assert.doesNotMatch(copy, /Al Falah|Al Danah|الفلاح|الدانة/);
    }
    assert.doesNotMatch(copy, forbiddenClaims);
    assert.doesNotMatch(copy, staticPrice);
    assert.doesNotMatch(copy, /testimonial|شهادة عميل/iu);
  }
});

test("the heated pool page carries the approved pool, hours and contact facts", () => {
  const campaign = PROGRAM_CAMPAIGNS["al-mushrif-heated-pool"];
  const copy = JSON.stringify(campaign);

  assert.deepEqual(campaign.paths, {
    ar: "/al-mushrif-heated-pool",
    en: "/en/al-mushrif-heated-pool",
  });
  assert.match(copy, /warm, covered, heated semi-Olympic pool with clear lane ropes/);
  assert.match(copy, /مسبح نصف أولمبي مغطى ومدفأ مع حبال مسارات واضحة/);
  assert.match(copy, /10:00 AM to 10:00 PM/);
  assert.match(copy, /10:00 صباحًا إلى 10:00 مساءً/);
  assert.match(copy, /0588 219 130/);
  assert.match(copy, /056 229 0270/);
  assert.ok(campaign.standards);
  assert.ok(campaign.standards.items.length >= 4);
  assert.equal(campaign.managementPhone, true);
});
