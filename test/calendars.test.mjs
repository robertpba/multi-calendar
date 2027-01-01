import test from "node:test";
import assert from "node:assert/strict";
import { CALENDAR_IDS, calendarInternals, formatCalendarDates } from "../calendars.mjs";

const {
  bahaiNewYearDate,
  currentBahaiDate,
  formatBahaiDate,
  formatIsoWeekDate,
  formatJulianDate,
  tehranSunset,
} = calendarInternals;

test("exposes thirteen calendar cards without a separate Gregorian card", () => {
  const rows = formatCalendarDates(new Date(2026, 11, 26), "en");
  assert.deepEqual(rows.map(({ id }) => id), CALENDAR_IDS);
  assert.equal(rows.some(({ id }) => id === "gregorian"), false);
  assert.ok(rows.some(({ id }) => id === "taiwanese"));
  assert.ok(rows.every(({ nativeDate, nativeLabel, nativeLocale }) => (
    nativeDate && nativeLabel && nativeLocale
  )));
});

test("renders native-script date lines for calendars with established locales", () => {
  const rows = new Map(formatCalendarDates(new Date(2026, 11, 26), "en").map((row) => [row.id, row]));
  assert.match(rows.get("chinese").date, /\s\(/u);
  assert.doesNotMatch(rows.get("chinese").date, /\s{2,}\(/u);
  assert.match(rows.get("chinese").nativeDate, /年.*月.*日，星期/u);
  assert.match(rows.get("taiwanese").nativeDate, /^民國\d+年\d+月\d+日，星期/u);
  assert.match(rows.get("persian").date, /^[A-Z][a-z]+, \d+ \w+ \d+ SH$/u);
  assert.match(rows.get("persian").nativeDate, /^[\u0600-\u06FF]+، \p{Number}+/u);
  assert.match(rows.get("islamic").date, /^[A-Z][a-z]+, \d+ .+ \d+ AH$/u);
  assert.match(rows.get("islamic").nativeDate, /^[\u0600-\u06FF]+، \p{Number}+/u);
  assert.match(rows.get("jewish").date, /^[A-Z][a-z]+, \d+ .+ \d+ AM$/u);
  assert.match(rows.get("jewish").nativeDate, /^יום .+, \d+ .+ \d+ AM$/u);
  assert.match(rows.get("persian").nativeDate, /[\u0600-\u06FF]/u);
  assert.match(rows.get("bahai").nativeDate, /[\u0600-\u06FF]/u);
  assert.match(rows.get("islamic").nativeDate, /[\u0600-\u06FF]/u);
  assert.match(rows.get("chinese").nativeDate, /[\u4E00-\u9FFF]/u);
  assert.match(rows.get("jewish").nativeDate, /[\u0590-\u05FF]/u);
  assert.match(rows.get("buddhist").nativeDate, /[\u0E00-\u0E7F]/u);
  assert.match(rows.get("ethiopian").nativeDate, /[\u1200-\u137F]/u);
  assert.match(rows.get("saka").nativeDate, /[\u0900-\u097F]/u);
  assert.match(rows.get("japanese").nativeDate, /[\u3040-\u30FF\u4E00-\u9FFF]/u);
  assert.match(rows.get("hindu").nativeDate, /[\u0900-\u097F]/u);
  assert.match(rows.get("julian").nativeDate, /Decembris/u);
});

test("orders the Badí‘, Persian, Chinese, and Taiwanese cards as requested", () => {
  const rows = formatCalendarDates(new Date(2027, 0, 1, 12), "en");
  assert.deepEqual(rows.slice(0, 4).map(({ id }) => id), [
    "bahai", "persian", "chinese", "taiwanese",
  ]);
  assert.equal(rows[1].date, "Friday, 11 Dey 1405 SH");
  assert.equal(rows[0].date.startsWith("Istiqlál"), true);
  assert.equal(rows[1].nativeDate, "جمعه، ۱۱ دی ۱۴۰۵ ه‍.ش.");
  assert.equal(rows[2].date, "Friday, 24 Eleventh Month, 2026 (bing-wu)");
  assert.equal(rows[2].nativeDate, "2026丙午年十一月二十四日，星期五");
  assert.equal(rows[3].date, "Friday, 1 January, 116 Minguo");
  assert.equal(rows[3].nativeDate, "民國116年1月1日，星期五");
  assert.equal(rows.find(({ id }) => id === "islamic").date, "Friday, 23 Rajab 1448 AH");
  assert.equal(rows.find(({ id }) => id === "islamic").nativeDate, "الجمعة، ٢٣ رجب ١٤٤٨ هـ");
  assert.equal(rows.find(({ id }) => id === "jewish").date, "Friday, 22 Tevet 5787 AM");
  assert.equal(rows.find(({ id }) => id === "jewish").nativeDate, "יום שישי, 22 בטבת 5787 AM");
});

test("shows the requested regional Buddhist and Hindu variants", () => {
  const rows = new Map(formatCalendarDates(new Date(2026, 11, 26), "en").map((row) => [row.id, row]));
  assert.deepEqual(
    rows.get("buddhist").variants.map(({ label }) => label.split(" · ")[0]),
    ["Thailand", "Myanmar", "Sri Lanka", "Cambodia", "Laos"],
  );
  assert.match(rows.get("buddhist").variants[1].nativeDate, /[\u1000-\u109F]/u);
  assert.deepEqual(
    rows.get("hindu").variants.map(({ label }) => label.split(" · ")[0]),
    ["Amānta", "Pūrṇimānta"],
  );
  assert.ok(rows.get("hindu").variants.every(({ date, nativeDate }) => date && nativeDate));
  assert.ok(rows.get("hindu").variants.every(({ nativeDate }) => /[\u0900-\u097F]/u.test(nativeDate)));
});

test("uses the device locale when no locale is supplied", () => {
  assert.equal(formatCalendarDates(new Date(2026, 11, 26)).length, 13);
});

test("formats Julian dates using the proleptic Julian calendar", () => {
  assert.equal(formatJulianDate(2000, 1, 1), "December 19, 1999");
  assert.equal(formatJulianDate(2024, 3, 1), "February 17, 2024");
});

test("formats ISO week dates across week-year boundaries", () => {
  assert.equal(formatIsoWeekDate(2021, 1, 1), "2020-W53-5");
  assert.equal(formatIsoWeekDate(2021, 1, 4), "2021-W01-1");
});

test("formats Badí‘ month, intercalary, and year-boundary dates", () => {
  assert.equal(formatBahaiDate(2026, 3, 21), "Jalál, 1 Bahá 183 B.E.");
  assert.equal(formatBahaiDate(2026, 2, 26), "Istijlál, 1 Ayyám-i-Há 182 B.E.");
  assert.equal(formatBahaiDate(2026, 3, 20), "Istiqlál, 19 ‘Alá’ 182 B.E.");
  assert.equal(bahaiNewYearDate(2024).toISOString().slice(0, 10), "2024-03-20");
  assert.equal(bahaiNewYearDate(2025).toISOString().slice(0, 10), "2025-03-21");
  assert.equal(bahaiNewYearDate(2026).toISOString().slice(0, 10), "2026-03-21");
  assert.equal(bahaiNewYearDate(2027).toISOString().slice(0, 10), "2027-03-21");
  assert.equal(bahaiNewYearDate(2029).toISOString().slice(0, 10), "2029-03-20");
  assert.equal(bahaiNewYearDate(2030).toISOString().slice(0, 10), "2030-03-21");
});

test("formats Badí‘ weekdays with English and Persian names", () => {
  assert.equal(
    formatBahaiDate(2026, 12, 29),
    "Fiḍál, 18 Masá’il 183 B.E.",
  );
  assert.equal(
    formatBahaiDate(2026, 12, 29, "fa-IR"),
    "فضال، ۱۸ مَسائل ۱۸۳ بهائی",
  );
  assert.deepEqual(
    Array.from({ length: 7 }, (_, offset) => {
      const date = new Date(Date.UTC(2026, 11, 26 + offset));
      return formatBahaiDate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()).split(",")[0];
    }),
    ["Jalál", "Jamál", "Kamál", "Fiḍál", "ʻIdál", "Istijlál", "Istiqlál"],
  );
});

test("shows the current Badí‘ year and cycle names in the card footnote", () => {
  const bahai = formatCalendarDates(new Date(2026, 11, 29, 12), "en")
    .find(({ id }) => id === "bahai");
  assert.equal(
    bahai.detail,
    "183\u00a0BE is the 12th year (Javáb) of the 10th Váḥid of the 1st Kull-i-S͟hayʼ",
  );

  const january = formatCalendarDates(new Date(2027, 0, 1, 12), "en")
    .find(({ id }) => id === "bahai");
  assert.match(january.date, /183 B\.E\.$/u);
  assert.equal(
    january.detail,
    "183\u00a0BE is the 12th year (Javáb) of the 10th Váḥid of the 1st Kull-i-S͟hayʼ",
  );

  const cycleStarts = [
    [2024, 3, 20, "181\u00a0BE is the 10th year (Ḥubb) of the 10th Váḥid of the 1st Kull-i-S͟hayʼ"],
    [2026, 3, 21, "183\u00a0BE is the 12th year (Javáb) of the 10th Váḥid of the 1st Kull-i-S͟hayʼ"],
  ];
  for (const [year, month, day, expected] of cycleStarts) {
    const row = formatCalendarDates(new Date(year, month - 1, day, 12), "en")
      .find(({ id }) => id === "bahai");
    assert.equal(row.detail, expected);
  }
});

test("advances the Badí‘ date at Tehran sunset", () => {
  const sunset = tehranSunset(2026, 3, 20);
  assert.ok(sunset instanceof Date);
  const beforeSunset = currentBahaiDate(new Date(sunset.getTime() - 60_000));
  const afterSunset = currentBahaiDate(new Date(sunset.getTime() + 60_000));
  assert.equal(beforeSunset.toISOString().slice(0, 10), "2026-03-20");
  assert.equal(afterSunset.toISOString().slice(0, 10), "2026-03-21");
  assert.equal(
    formatBahaiDate(beforeSunset.getUTCFullYear(), beforeSunset.getUTCMonth() + 1, beforeSunset.getUTCDate()),
    "Istiqlál, 19 ‘Alá’ 182 B.E.",
  );
  assert.equal(
    formatBahaiDate(afterSunset.getUTCFullYear(), afterSunset.getUTCMonth() + 1, afterSunset.getUTCDate()),
    "Jalál, 1 Bahá 183 B.E.",
  );
});

test("identifies invalid input rather than returning misleading dates", () => {
  assert.throws(() => formatCalendarDates(new Date(Number.NaN)), TypeError);
});
