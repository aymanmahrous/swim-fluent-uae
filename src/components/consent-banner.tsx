import { BarChart3, Settings2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useBookingFormEngaged } from "../hooks/use-booking-form-engaged";
import { useLang } from "../lib/i18n";
import {
  ANALYTICS_CONSENT_UI_EVENT,
  publishAnalyticsConsentDecision,
  readAnalyticsConsentDecision,
  type AnalyticsConsentDecision,
} from "../platform/analytics-consent";

export type ConsentChoice = AnalyticsConsentDecision;

// DRAFT COPY — PENDING LEGAL APPROVAL, do not treat as final.
// This banner copy has not been reviewed or approved as final legal wording
// (see docs/privacy/PRIVACY_ANALYTICS_OWNER_DECISION_PACK.md, D12).
const copy = {
  ar: {
    title: "قياس استخدام الموقع",
    description:
      "القياس اختياري، ومرفوض افتراضيًا، ولا يؤثر رفضه في استخدام الموقع أو الحجز.",
    accept: "السماح بالقياس",
    acceptShort: "سماح",
    reject: "رفض القياس",
    rejectShort: "رفض",
    privacy: "سياسة الخصوصية",
    settings: "إعدادات القياس",
    close: "إغلاق إعدادات القياس",
  },
  en: {
    title: "Website measurement",
    description:
      "Measurement is optional, denied by default, and rejecting it does not affect website or booking access.",
    accept: "Accept measurement",
    acceptShort: "Accept",
    reject: "Reject measurement",
    rejectShort: "Reject",
    privacy: "Privacy policy",
    settings: "Measurement settings",
    close: "Close measurement settings",
  },
} as const;

export function ConsentBanner() {
  const { lang } = useLang();
  const bookingFormEngaged = useBookingFormEngaged();
  const [decision, setDecision] = useState<ConsentChoice | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const text = copy[lang];
  const privacyHref = lang === "ar" ? "/privacy" : "/en/privacy";

  useEffect(() => {
    const storedDecision = readAnalyticsConsentDecision();
    setDecision(storedDecision);
    setOpen(storedDecision === null);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.dispatchEvent(
      new CustomEvent<boolean>(ANALYTICS_CONSENT_UI_EVENT, { detail: open }),
    );
  }, [open, ready]);

  const choose = (nextDecision: ConsentChoice) => {
    setDecision(nextDecision);
    publishAnalyticsConsentDecision(nextDecision);
    setOpen(false);
  };

  if (!ready || bookingFormEngaged) return null;

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] start-3 z-[70] inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-black shadow-xl transition hover:border-primary md:bottom-4 md:start-4"
        aria-label={text.settings}
      >
        <Settings2 className="h-4 w-4" />
        {text.settings}
      </button>
    );
  }

  return (
    <section
      className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-[70] mx-auto max-w-xl rounded-2xl border border-border bg-background/97 p-1 shadow-2xl backdrop-blur-xl sm:p-3 md:inset-x-auto md:bottom-24 md:end-3 md:mx-0 md:max-w-md"
      aria-label={text.title}
      aria-describedby="analytics-consent-description"
      role="region"
    >
      <div className="flex flex-row items-center gap-2">
        <BarChart3 className="hidden h-4 w-4 shrink-0 text-primary sm:block" aria-hidden="true" />
        <h2 className="min-w-0 flex-1 truncate text-[11px] font-black sm:text-sm">
          {text.title}
        </h2>
        <a
          href={privacyHref}
          className="shrink-0 whitespace-nowrap text-[10px] font-bold text-primary underline-offset-4 hover:underline sm:hidden"
        >
          {text.privacy}
        </a>
        {decision && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full p-1 text-muted-foreground transition hover:bg-muted"
            aria-label={text.close}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5 sm:flex-row">
          <button
            type="button"
            onClick={() => choose("accepted")}
            aria-label={text.accept}
            className="min-h-11 rounded-xl bg-deep px-2.5 py-2 text-[11px] font-black text-white transition hover:-translate-y-0.5 sm:text-xs"
          >
            <span className="sm:hidden">{text.acceptShort}</span>
            <span className="hidden sm:inline">{text.accept}</span>
          </button>
          <button
            type="button"
            onClick={() => choose("rejected")}
            aria-label={text.reject}
            className="min-h-11 rounded-xl border border-border px-2.5 py-2 text-[11px] font-black transition hover:border-primary hover:bg-primary/5 sm:text-xs"
          >
            <span className="sm:hidden">{text.rejectShort}</span>
            <span className="hidden sm:inline">{text.reject}</span>
          </button>
        </div>
      </div>
      <p
        id="analytics-consent-description"
        className="sr-only mt-1.5 text-[11px] leading-4 text-muted-foreground sm:not-sr-only sm:block sm:text-xs sm:leading-5"
      >
        {text.description}{" "}
        <a
          href={privacyHref}
          className="hidden whitespace-nowrap font-bold text-primary underline-offset-4 hover:underline sm:inline"
        >
          {text.privacy}
        </a>
      </p>
    </section>
  );
}
