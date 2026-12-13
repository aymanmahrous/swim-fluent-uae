import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import {
  BOOKING_WHATSAPP_NUMBER,
  MANAGEMENT_WHATSAPP_DISPLAY,
  OPERATIONAL_EMAIL,
  PUBLIC_BRAND,
  TRAINING_LOCATIONS,
} from "./public-business-config";

const BusinessSettingsRowSchema = z.object({
  id: z.literal("primary"),
  business_name: z.string().min(1),
  coach_name: z.string().min(1),
  whatsapp_number: z.string().regex(/^9715\d{8}$/),
  public_phone: z.string().min(1),
  public_email: z.string().email(),
  booking_price: z.coerce.number().nonnegative(),
  currency: z.string().min(1),
  session_duration_minutes: z.number().int().positive(),
  timezone: z.string().min(1),
  locations: z.array(z.string().min(1)),
  booking_enabled: z.boolean(),
  opening_offer_text_ar: z.string().nullable(),
  opening_offer_text_en: z.string().nullable(),
  instagram_url: z.string().url().nullable(),
  facebook_url: z.string().url().nullable(),
  tiktok_url: z.string().url().nullable(),
  website_url: z.string().url().nullable(),
});

export interface BusinessSettings {
  businessName: string;
  coachName: string;
  whatsappNumber: string;
  publicPhone: string;
  publicEmail: string;
  bookingPrice: number;
  currency: string;
  sessionDurationMinutes: number;
  timezone: string;
  locations: string[];
  bookingEnabled: boolean;
  openingOfferTextAr: string | null;
  openingOfferTextEn: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  websiteUrl: string | null;
}

const approvedOpeningOffer = {
  ar: "احجز تقييمك الأولي المجاني عبر واتساب",
  en: "Book your free initial assessment via WhatsApp",
} as const;

// Static prices must stay off public pages; free assessment wording is approved.
const staticPricePattern = /(?:\d|\bAED\b|درهم)/iu;

export function sanitizePublicOpeningOffer(value: string | null, language: "ar" | "en"): string {
  const trimmed = value?.trim();
  if (!trimmed || staticPricePattern.test(trimmed)) {
    return approvedOpeningOffer[language];
  }
  return trimmed;
}

export const fallbackBusinessSettings: BusinessSettings = {
  businessName: PUBLIC_BRAND.en,
  coachName: "Coach Ayman",
  whatsappNumber: BOOKING_WHATSAPP_NUMBER,
  publicPhone: MANAGEMENT_WHATSAPP_DISPLAY,
  publicEmail: OPERATIONAL_EMAIL,
  bookingPrice: 0,
  currency: "AED",
  sessionDurationMinutes: 45,
  timezone: "Asia/Dubai",
  locations: TRAINING_LOCATIONS.map((location) => location.displayName),
  bookingEnabled: false,
  openingOfferTextAr: approvedOpeningOffer.ar,
  openingOfferTextEn: approvedOpeningOffer.en,
  instagramUrl: null,
  facebookUrl: null,
  tiktokUrl: null,
  websiteUrl: null,
};

export async function fetchBusinessSettings(): Promise<BusinessSettings> {
  const response = await fetch("/api/business-settings", {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Business settings request failed (${response.status}).`);
  }

  const rows: unknown = await response.json();
  const parsed = z.array(BusinessSettingsRowSchema).safeParse(rows);
  if (!parsed.success || parsed.data.length !== 1) {
    throw new Error("Invalid business settings response.");
  }

  const row = parsed.data[0];
  return {
    businessName: row.business_name,
    coachName: row.coach_name,
    // Public contact details are owner-approved and must not drift with database rows.
    whatsappNumber: BOOKING_WHATSAPP_NUMBER,
    publicPhone: MANAGEMENT_WHATSAPP_DISPLAY,
    publicEmail: OPERATIONAL_EMAIL,
    bookingPrice: row.booking_price,
    currency: row.currency,
    sessionDurationMinutes: row.session_duration_minutes,
    timezone: row.timezone,
    locations: TRAINING_LOCATIONS.map((location) => location.displayName),
    bookingEnabled: row.booking_enabled,
    openingOfferTextAr: sanitizePublicOpeningOffer(row.opening_offer_text_ar, "ar"),
    openingOfferTextEn: sanitizePublicOpeningOffer(row.opening_offer_text_en, "en"),
    instagramUrl: row.instagram_url,
    facebookUrl: row.facebook_url,
    tiktokUrl: row.tiktok_url,
    websiteUrl: row.website_url,
  };
}

export function useBusinessSettings() {
  return useQuery({
    queryKey: ["business-settings", "public"],
    queryFn: fetchBusinessSettings,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}

export function businessWhatsAppUrl(_settings: BusinessSettings, encodedMessage?: string): string {
  const base = `https://wa.me/${BOOKING_WHATSAPP_NUMBER}`;
  return encodedMessage ? `${base}?text=${encodedMessage}` : base;
}
