export const ANALYTICS_CONSENT_EVENT = "relaxfix:analytics-consent";
export const ANALYTICS_CONSENT_UI_EVENT = "relaxfix:analytics-consent-ui";

const ANALYTICS_CONSENT_STORAGE_KEY = "relaxfix:analytics-consent";

export type AnalyticsConsentDecision = "accepted" | "rejected";

export function readAnalyticsConsentDecision(): AnalyticsConsentDecision | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    return stored === "accepted" || stored === "rejected" ? stored : null;
  } catch {
    return null;
  }
}

export function publishAnalyticsConsentDecision(decision: AnalyticsConsentDecision): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, decision);
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }

  window.dispatchEvent(
    new CustomEvent<AnalyticsConsentDecision>(ANALYTICS_CONSENT_EVENT, {
      detail: decision,
    }),
  );
}
