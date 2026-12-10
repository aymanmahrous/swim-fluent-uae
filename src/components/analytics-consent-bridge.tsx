import { useEffect } from "react";
import {
  denyAnalyticsConsent,
  grantAnalyticsConsent,
} from "../platform/public-analytics";
import {
  capturePublicAttributionAfterConsent,
  clearPublicAttribution,
} from "../platform/public-attribution";
import {
  ANALYTICS_CONSENT_EVENT,
  readAnalyticsConsentDecision,
  type AnalyticsConsentDecision,
} from "../platform/analytics-consent";

export function AnalyticsConsentBridge() {
  useEffect(() => {
    const storedDecision = readAnalyticsConsentDecision();

    if (storedDecision === "accepted") {
      capturePublicAttributionAfterConsent(window.location.search);
      grantAnalyticsConsent();
    } else {
      clearPublicAttribution();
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
