import { MessageCircle } from "lucide-react";
import { useLang } from "../lib/i18n";
import {
  BOOKING_WHATSAPP_DISPLAY,
  operationalWhatsAppUrl,
} from "../platform/public-business-config";
import { emitPublicCtaClick } from "../platform/public-cta-events";

type BookingWhatsAppNoteProps = {
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
};

export function BookingWhatsAppNote({
  tone = "light",
  align = "start",
  className = "",
}: BookingWhatsAppNoteProps) {
  const { lang, tr } = useLang();
  const palette =
    tone === "dark"
      ? {
          text: "text-white/75",
          number: "text-gold",
          muted: "text-white/60",
        }
      : {
          text: "text-muted-foreground",
          number: "text-deep",
          muted: "text-muted-foreground",
        };

  return (
    <div className={`${align === "center" ? "text-center" : "text-start"} ${className}`}>
      <p
        className={`inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs font-bold ${palette.text}`}
      >
        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{tr("bookingWhatsapp")}:</span>
        <a
          href={operationalWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          dir="ltr"
          onClick={() => emitPublicCtaClick("booking_section_whatsapp", lang)}
          className={`font-black underline-offset-4 hover:underline ${palette.number}`}
        >
          {BOOKING_WHATSAPP_DISPLAY}
        </a>
      </p>
      <p className={`mt-1 text-[11px] leading-5 ${palette.muted}`}>{tr("postSubmitNote")}</p>
    </div>
  );
}
