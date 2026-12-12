import { useEffect } from "react";
import { denyAnalyticsConsent, grantAnalyticsConsent } from "../platform/public-analytics";
import {
  capturePublicAttributionAfterConsent,
  clearPublicAttribution,
} from "../platform/public-attribution";

export const ANALYTICS_CONSENT_EVENT = "relaxfix:analytics-consent";
export const ANALYTICS_CONSENT_OPEN_EVENT = "relaxfix:open-analytics-consent";
export const ANALYTICS_CONSENT_STORAGE_KEY = "relaxfix:analytics-consent";

export type AnalyticsConsentDecision = "accepted" | "rejected";

function isConsentDecision(value: string | null): value is AnalyticsConsentDecision {
  return value === "accepted" || value === "rejected";
}

export function readStoredAnalyticsConsentDecision(): AnalyticsConsentDecision | null {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    return isConsentDecision(value) ? value : null;
  } catch {
    return null;
  }
}

function storeAnalyticsConsentDecision(decision: AnalyticsConsentDecision): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, decision);
  } catch {
    // The choice still applies to this page view when storage is unavailable.
  }
}

export function publishAnalyticsConsentDecision(decision: AnalyticsConsentDecision): void {
  if (typeof window === "undefined") return;

  storeAnalyticsConsentDecision(decision);
  window.dispatchEvent(
    new CustomEvent<AnalyticsConsentDecision>(ANALYTICS_CONSENT_EVENT, {
      detail: decision,
    }),
  );
}

export function openAnalyticsConsentSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_OPEN_EVENT));
}

export function AnalyticsConsentBridge() {
  useEffect(() => {
    const storedDecision = readStoredAnalyticsConsentDecision();

    if (storedDecision === "accepted") {
      grantAnalyticsConsent();
    } else {
      denyAnalyticsConsent();
    }

    const handleDecision = (event: Event) => {
      const decision = (event as CustomEvent<AnalyticsConsentDecision>).detail;

      if (decision === "accepted") {
        capturePublicAttributionAfterConsent(window.location.search);
        grantAnalyticsConsent();
        return;
      }

      clearPublicAttribution();
      denyAnalyticsConsent();
    };

    window.addEventListener(ANALYTICS_CONSENT_EVENT, handleDecision);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, handleDecision);
  }, []);

  return null;
}
