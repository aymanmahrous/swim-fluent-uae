import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  platformContact,
  platformCopy,
  platformPlans,
  platformSeo,
} from "../src/lib/platform-saas-content.ts";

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

test("public plans list names without rates", () => {
  assert.deepEqual(platformPlans, ["Starter", "Growth", "Multi-Branch"]);
});

for (const [language, path] of [
  ["ar", "/platform"],
  ["en", "/en/platform"],
]) {
  const copy = platformCopy[language];
  test(`${path} distinguishes the software developer from the first academy customer`, () => {
    const seo = platformSeo[language];
    assert.match(seo.title, /^Command Center Hub/);
    assert.match(seo.description, /^Command Center Hub.*B2B SaaS/);
    assert.ok(seo.description.includes(platformContact.company));
    assert.match(copy.headline, /Subscription software|اشتراك شهري/);
    assert.match(copy.summary, /B2B SaaS/);
    assert.match(copy.audience, /Early access|وصول مبكر/);
    assert.match(copy.caseLabel, /Customer #1|العميل الأول/);
    assert.match(copy.academy, /Relax Fix Swimming Academy|أكاديمية ريلاكس فيكس للسباحة/);
    assert.match(copy.example, /first production deployment.*daily|أول جهة.*اليومية/);
    assert.ok(copy.example.includes(platformContact.company));
    assert.match(copy.onboarding, /Optional Assisted Onboarding|مساعدة اختيارية/);
    assert.doesNotMatch(
      JSON.stringify([copy, seo]),
      /done.for.you|agency|managed (content|service)|services company|خدمة مُدارة/i,
    );
  });
  test(`${path} describes five working modules and publishing safeguards`, () => {
    assert.equal(copy.modules.length, 5);
    const modules = copy.modules.map((parts) => parts.join(" "));
    assert.match(modules[0], /AI.*Arabic and English|بالعربية والإنجليزية.*الذكاء الاصطناعي/);
    assert.match(modules[1], /4:5.*(brand and compliance|الهوية البصرية والامتثال)/);
    assert.match(modules[2], /consent status|حالة الموافقة/);
    assert.match(modules[3], /manual owner approval.*audit trail|موافقة المالك يدويًا.*سجل/);
    assert.match(modules[4], /automated pulse.*Meta|دوريًا.*Meta/);
  });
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
  test(`${path} directs price questions to WhatsApp without public rates or discounts`, () => {
    assert.doesNotMatch(
      JSON.stringify([copy, platformSeo[language]]),
      /AED|درهم|خصم|تُعفى|عرض الأكاديميات|discount|waived|founding (rate|offer)|990|690|1,890|1,290|3,490|750|1,000/i,
    );
    assert.match(copy.ask, /WhatsApp.*pricing|واتساب.*سعر/);
    assert.match(copy.inquiry, /pricing|أسعار/);
    assert.match(source("components/platform-saas-page.tsx"), /href=\{inquiryLink\(name\)\}/);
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
    assert.match(time, /number of posts|عدد المنشورات/);
    assert.ok(billing.includes(platformContact.company));
    assert.match(billing, /Early access|الوصول المبكر/);
    assert.match(billing, /No online card payment|لا يلزم الدفع بالبطاقة/);
    assert.equal(copy.stages.length, 4);
  });
}
