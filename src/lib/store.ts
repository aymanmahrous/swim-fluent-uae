export interface Booking {
  id: string;
  createdAt: string;
  fearOfWater: boolean;
  name: string;
  phone: string;
  gender: string;
  category: string;
  location: string;
  otherLocation?: string;
  swamBefore: boolean;
  trainingType: string;
  requestedDate: string;
  slot: string;
  status: "pending" | "confirmed" | "completed";
}

function slotsForDay(day: number, duration: number): string[] {
  const hours = generalHoursForWeekday(day);
  const [startHour, startMinute] = hours.start.split(":").map(Number);
  const [endHour, endMinute] = hours.end.split(":").map(Number);

  const slots: string[] = [];
  let minutes = startHour * 60 + startMinute;
  const endMinutes = endHour * 60 + endMinute;
  while (minutes + duration <= endMinutes) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    slots.push(`${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
    minutes += duration;
  }

  return slots;
}

export function generateSlots(date: Date, duration = 45): string[] {
  return slotsForDay(date.getDay(), duration);
}

export function generateSlotsForDubaiDate(dateString: string, duration = 45): string[] {
  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day) return [];
  const weekday = new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay();
  return slotsForDay(weekday, duration);
}

export function buildWhatsAppMessage(booking: Booking, language: "ar" | "en" = "en"): string {
  const location =
    booking.location === "Other" ? `${booking.otherLocation}` : booking.location;

  const message =
    language === "ar"
      ? `طلب تقييم جديد - Relax Fix UAE\n\n` +
        `الخوف من الماء: ${booking.fearOfWater ? "نعم" : "لا"}\n` +
        `الاسم: ${booking.name}\n` +
        `الهاتف: ${booking.phone}\n` +
        `الجنس: ${booking.gender}\n` +
        `الفئة: ${booking.category}\n` +
        `الموقع: ${location}\n` +
        `سبح من قبل: ${booking.swamBefore ? "نعم" : "لا"}\n` +
        `نوع التدريب: ${booking.trainingType}\n` +
        `التاريخ المطلوب: ${booking.requestedDate}\n` +
        `الوقت المبدئي: ${booking.slot}\n`
      : `New Assessment Request - Relax Fix UAE\n\n` +
        `Fear of water: ${booking.fearOfWater ? "Yes" : "No"}\n` +
        `Name: ${booking.name}\n` +
        `Phone: ${booking.phone}\n` +
        `Gender: ${booking.gender}\n` +
        `Category: ${booking.category}\n` +
        `Location: ${location}\n` +
        `Swam before: ${booking.swamBefore ? "Yes" : "No"}\n` +
        `Training: ${booking.trainingType}\n` +
        `Requested date: ${booking.requestedDate}\n` +
        `Preliminary time: ${booking.slot}\n`;

  return encodeURIComponent(message);
}
import { generalHoursForWeekday } from "../platform/public-business-config.ts";
