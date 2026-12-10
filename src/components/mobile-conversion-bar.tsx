import { CalendarCheck2, MessageCircle } from "lucide-react";
import { useLang } from "../lib/i18n";
import {
  BOOKING_WHATSAPP_DISPLAY,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";

export function MobileConversionBar() {
  const { lang } = useLang();
  const isArabic = lang === "ar";
  const message = isArabic
    ? "مرحبًا، أريد حجز تقييم أولي مجاني ومراجعة البرنامج المناسب."
    : "Hello, I would like to book a free initial assessment and review the suitable program.";

  return (
    <>
      <div aria-hidden="true" className="h-20 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 p-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(15,23,42,.14)] backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
          <a
            href={operationalWhatsAppUrl(message)}
            target="_blank"
            rel="noreferrer"
            onClick={() => emitPublicCtaClick("floating_whatsapp", lang)}
            aria-label={
              isArabic
                ? `تقييم مجاني عبر واتساب ${BOOKING_WHATSAPP_DISPLAY}`
                : `Free assessment via WhatsApp ${BOOKING_WHATSAPP_DISPLAY}`
            }
            className="inline-flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-700 px-3 py-2.5 text-center text-xs font-black text-white transition hover:bg-emerald-800 sm:text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {isArabic ? "تقييم مجاني" : "Free assessment"}
            </span>
            <span dir="ltr" className="text-[10px] font-bold text-white/85">
              {BOOKING_WHATSAPP_DISPLAY}
            </span>
          </a>
          <a
            href="#book"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-deep px-3 py-3 text-center text-xs font-black text-white sm:text-sm"
          >
            <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            {isArabic ? "نموذج الطلب" : "Request form"}
          </a>
        </div>
      </div>
    </>
  );
}
