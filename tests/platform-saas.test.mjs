import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { platformContact, platformCopy } from "../src/lib/platform-saas-content.ts";

test("platform demo and management contacts stay separate", () => {
  assert.deepEqual(platformContact, {
    company: "Relax Fix Global Trading FZC LLC",
    demo: "https://wa.me/971588219130",
    management: "+971 56 229 0270",
    email: "ayman@relaxfixuae.com",
  });
});

for (const [language, path, quote] of [
  ["ar", "/platform", "تواصل للحصول على السعر"],
  ["en", "/en/platform", "Custom Quote"],
]) {
  test(`${path} uses localized, quote-only content and stays out of search`, () => {
    const route = readFileSync(new URL(`../src/routes${path}.tsx`, import.meta.url), "utf8");
    assert.ok(route.includes(`createFileRoute("${path}")`));
    assert.ok(route.includes(`<PlatformSaasPage language="${language}"`));
    assert.match(route, /name: "robots", content: "noindex, nofollow"/);
    const copy = platformCopy[language];
    assert.equal(copy.quote, quote);
    assert.deepEqual(
      copy.tiers.map(([name]) => name),
      ["Starter", "Growth", "Enterprise / Multi-Branch"],
    );
    assert.doesNotMatch(JSON.stringify(copy), /[0-9٠-٩%٪$]|\bAED\b|درهم/);
  });
}
