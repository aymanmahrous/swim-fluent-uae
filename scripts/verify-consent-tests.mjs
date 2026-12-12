import { readFileSync } from "node:fs";

const bannerSource = readFileSync("src/components/consent-banner.tsx", "utf8");
const bridgeSource = readFileSync("src/components/analytics-consent-bridge.tsx", "utf8");
const rootSource = readFileSync("src/routes/__root.tsx", "utf8");

// 1. Verify bilingual copy exists
for (const fragment of ["ar:", "en:"]) {
  if (!bannerSource.includes(fragment)) {
    throw new Error(`consent-tests: missing language key "${fragment}" in copy object`);
  }
}

// 2. Verify Accept and Reject are present in both languages
const requiredCopy = [
  '"السماح بالقياس"',
  '"رفض القياس"',
  '"Accept measurement"',
  '"Reject measurement"',
];
for (const fragment of requiredCopy) {
  if (!bannerSource.includes(fragment)) {
    throw new Error(`consent-tests: missing required copy ${JSON.stringify(fragment)}`);
  }
}

// 3. Verify accept/reject handlers call publishAnalyticsConsentDecision
if (!bannerSource.includes('choose("accepted")')) {
  throw new Error('consent-tests: accept handler must call choose("accepted")');
}
if (!bannerSource.includes('choose("rejected")')) {
  throw new Error('consent-tests: reject handler must call choose("rejected")');
}
if (!bannerSource.includes("publishAnalyticsConsentDecision(nextDecision)")) {
  throw new Error("consent-tests: publishAnalyticsConsentDecision must be called on decision");
}

// 4. Verify reject does not block website (banner closes, page remains accessible)
if (!bannerSource.includes("setOpen(false)")) {
  throw new Error("consent-tests: rejection must dismiss the banner (setOpen(false))");
}
if (bannerSource.includes("window.location") || bannerSource.includes("router.navigate")) {
  throw new Error("consent-tests: reject must not redirect or block navigation");
}

// 5. Verify privacy link exists in both languages
if (!bannerSource.includes('lang === "ar" ? "/privacy" : "/en/privacy"')) {
  throw new Error("consent-tests: bilingual privacy link is missing");
}

// 6. Verify banner can be reopened after close (settings button)
if (!bannerSource.includes("setOpen(true)")) {
  throw new Error("consent-tests: consent settings must be reopenable (setOpen(true))");
}

// 7. Verify the saved choice is read on page load
if (!bridgeSource.includes("readStoredAnalyticsConsentDecision();")) {
  throw new Error("consent-tests: bridge must read the saved consent choice on mount");
}
if (!bridgeSource.includes('storedDecision === "accepted"')) {
  throw new Error("consent-tests: bridge must apply a saved accepted choice");
}
if (!bridgeSource.includes("denyAnalyticsConsent();")) {
  throw new Error("consent-tests: bridge must deny analytics consent when not accepted");
}
if (!bannerSource.includes("readStoredAnalyticsConsentDecision();")) {
  throw new Error("consent-tests: banner must read the saved consent choice before opening");
}

// 8. Verify the choice is persisted and the bridge grants/denies it
if (!bridgeSource.includes("ANALYTICS_CONSENT_STORAGE_KEY")) {
  throw new Error("consent-tests: durable consent storage key is missing");
}
if (!bridgeSource.includes("window.localStorage.getItem")) {
  throw new Error("consent-tests: saved consent choice is not read from localStorage");
}
if (!bridgeSource.includes("window.localStorage.setItem")) {
  throw new Error("consent-tests: consent choice is not saved to localStorage");
}
if (!bridgeSource.includes('decision === "accepted"')) {
  throw new Error('consent-tests: bridge must check for "accepted" decision');
}
if (!bridgeSource.includes("grantAnalyticsConsent();")) {
  throw new Error("consent-tests: bridge must grant analytics consent on accepted");
}

// 9. Verify both components are mounted in root
if (!rootSource.includes("<AnalyticsConsentBridge />")) {
  throw new Error("consent-tests: AnalyticsConsentBridge is not mounted in root");
}
if (!rootSource.includes("<ConsentBanner />")) {
  throw new Error("consent-tests: ConsentBanner is not mounted in root");
}

// 10. Verify only the approved preference storage is used
const forbidden = ["sessionStorage", "document.cookie", "cookieStore", "indexedDB"];
for (const term of forbidden) {
  if (bannerSource.includes(term) || bridgeSource.includes(term)) {
    throw new Error(`consent-tests: forbidden persistence pattern found: ${JSON.stringify(term)}`);
  }
}

// 11. Verify the footer owns the reopen control instead of a floating pill
if (!rootSource.includes("openAnalyticsConsentSettings")) {
  throw new Error("consent-tests: footer measurement-settings control is missing");
}
if (!rootSource.includes('tr("measurementSettings")')) {
  throw new Error("consent-tests: footer measurement-settings label is missing");
}
if (bannerSource.includes("fixed bottom-[calc(5.75rem")) {
  throw new Error("consent-tests: floating consent settings pill must not remain");
}

console.log("Consent tests verification passed.");
