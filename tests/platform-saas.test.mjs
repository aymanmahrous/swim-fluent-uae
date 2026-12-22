import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { platformContact, platformCopy, platformPlans } from "../src/lib/platform-saas-content.ts";

test("platform demo and management contacts stay separate", () => {
  assert.deepEqual(platformContact, {
    company: "Relax Fix Global Trading FZC LLC",
    demo: "https://wa.me/971588219130",
    management: "+971 56 229 0270",
    email: "ayman@relaxfixuae.com",
  });
});

const source = (path) => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");

test("no retired UAE contacts appear in either platform page", () => {
  for (const file of [
    "lib/platform-saas-content.ts",
    "components/platform-saas-page.tsx",
    "routes/platform.tsx",
    "routes/en/platform.tsx",
  ]) {
    assert.doesNotMatch(source(file).replace(/[\s()+.-]/g, ""), /(?:971|0)(?:551378660|588259848)/);
  }
});

test("only Starter and Growth have introductory AED rates", () => {
  assert.deepEqual(platformPlans, [
    { name: "Starter", monthly: "990", founding: "690" },
    { name: "Growth", monthly: "1,890", founding: "1,290" },
    { name: "Multi-Branch", monthly: "3,490", founding: null },
  ]);
});

for (const [language, path] of [
  ["ar", "/platform"],
  ["en", "/en/platform"],
]) {
  const copy = platformCopy[language];
  test(`${path} has a self-canonical and reciprocal language links`, () => {
    const route = source(`routes${path}.tsx`);
    assert.ok(route.includes(`createFileRoute("${path}")`));
    assert.ok(route.includes(`<PlatformSaasPage language="${language}"`));
    assert.match(route, /name: "robots", content: "index, follow"/);
    assert.ok(route.includes(`rel: "canonical", href: "https://www.relaxfixuae.com${path}"`));
    for (const [locale, url] of [
      ["ar", "/platform"],
      ["en", "/en/platform"],
    ]) {
      assert.ok(
        route.includes(
          `rel: "alternate", hrefLang: "${locale}", href: "https://www.relaxfixuae.com${url}"`,
        ),
      );
    }
  });
  test(`${path} describes founding eligibility, setup and plan deliverables`, () => {
    assert.equal(copy.currency, language === "ar" ? "درهم" : "AED");
    assert.match(copy.terms, /3 .*3 /);
    assert.match(copy.setup, /750.*1,000.*3 /);
    assert.match(copy.features.Starter.join(" "), /8–10.*1 |8–10.*فرع واحد/);
    assert.match(copy.features.Growth.join(" "), /14–20.*4 .*WhatsApp|14–20.*4 .*واتساب/);
    assert.match(copy.features["Multi-Branch"].join(" "), /Coach Brain/);
    assert.match(copy.inquiry, /Command Center Hub/);
  });
  test(`${path} answers setup, approval, review time and billing questions`, () => {
    assert.equal(copy.faq.length, 4);
    const [setup, approval, time, billing] = copy.faq.map(([, answer]) => answer);
    assert.match(setup, /weekly|الأسبوعي/);
    assert.match(approval, /owner must approve|اعتماد مالك الأكاديمية/);
    assert.match(time, /10 (minutes|دقائق)/);
    assert.ok(billing.includes(platformContact.company));
    assert.match(billing, /Week 1|الأسبوع الأول/);
    assert.match(billing, /No self-serve|دون الحاجة/);
    assert.equal(copy.stages.length, 4);
  });
}
