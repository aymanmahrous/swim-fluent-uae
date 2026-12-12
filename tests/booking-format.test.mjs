import assert from "node:assert/strict";
import test from "node:test";
import {
  bookingCategoryLabel,
  bookingDateLabel,
  bookingTimeLabel,
  bookingTrainingLabel,
  categoriesForGender,
  isCategoryCompatible,
} from "../src/lib/booking-format.ts";
import { buildWhatsAppMessage } from "../src/lib/store.ts";

test("Arabic booking labels replace raw category and training values", () => {
  assert.equal(bookingCategoryLabel("Boy", "ar"), "طفل");
  assert.equal(bookingCategoryLabel("Girl", "ar"), "طفلة");
  assert.equal(bookingCategoryLabel("Adult", "ar"), "بالغ");
  assert.equal(bookingTrainingLabel("Private", "ar"), "خاص 1 على 1");
  assert.equal(bookingTrainingLabel("Semi-Private", "ar"), "شبه خاص");
  assert.equal(bookingTrainingLabel("Group", "ar"), "جماعي صغير");
});

test("Arabic booking summary uses a formatted date and 12-hour time", () => {
  const date = bookingDateLabel("2026-08-09", "ar");
  const time = bookingTimeLabel("16:00", "ar");

  assert.match(date, /الأحد/);
  assert.match(date, /9 أغسطس 2026/);
  assert.notEqual(date, "2026-08-09");
  assert.match(time, /4:00 م/);
  assert.notEqual(time, "16:00");
});

test("gender and category combinations cannot contradict", () => {
  assert.equal(isCategoryCompatible("Male", "Boy"), true);
  assert.equal(isCategoryCompatible("Female", "Girl"), true);
  assert.equal(isCategoryCompatible("Male", "Adult"), true);
  assert.equal(isCategoryCompatible("Female", "Adult"), true);
  assert.equal(isCategoryCompatible("Male", "Girl"), false);
  assert.equal(isCategoryCompatible("Female", "Boy"), false);
  assert.deepEqual(categoriesForGender("Male"), ["Boy", "Adult"]);
  assert.deepEqual(categoriesForGender("Female"), ["Girl", "Adult"]);
});

test("Arabic WhatsApp request carries the localized booking summary", () => {
  const message = decodeURIComponent(
    buildWhatsAppMessage(
      {
        id: "00000000-0000-4000-8000-000000000001",
        createdAt: "2026-08-01T00:00:00.000Z",
        fearOfWater: false,
        name: "Test Learner",
        phone: "+971500000000",
        gender: "Male",
        category: "Boy",
        location: "ICS Al Mushrif",
        swamBefore: true,
        trainingType: "Private",
        requestedDate: "2026-08-09",
        slot: "16:00",
        status: "pending",
      },
      "ar",
    ),
  );

  assert.match(message, /الجنس: ذكر/);
  assert.match(message, /الفئة: طفل/);
  assert.match(message, /نوع التدريب: خاص 1 على 1/);
  assert.match(message, /التاريخ المطلوب: الأحد، 9 أغسطس 2026/);
  assert.match(message, /الوقت المبدئي: 4:00 م/);
  assert.ok(!message.includes("2026-08-09"));
  assert.ok(!message.includes("16:00"));
});
