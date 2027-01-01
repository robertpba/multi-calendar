import * as Astronomy from "astronomy-engine";
import { getPanchangam, Observer } from "@ishubhamx/panchangam-js";
import myanmarCalendar from "myanmar-calendar";

const DAY_MS = 86_400_000;
const TEHRAN_TIME_ZONE = "Asia/Tehran";
const TEHRAN_OBSERVER = new Astronomy.Observer(35.6892, 51.389, 1100);
const INDIA_OBSERVER = new Observer(28.6139, 77.209, 216);
const bahaiNewYearDates = new Map();
const tehranSunsets = new Map();
const bahaiCycleYearNames = [
  "Alif", "Bá’", "Ab", "Dál", "Báb", "Váv", "Abad", "Jád", "Bahá",
  "Ḥubb", "Bahháj", "Javáb", "Aḥad", "Vahháb", "Vidád", "Badíʿ", "Bahí",
  "Abhá", "Váḥid",
];

export const CALENDAR_IDS = Object.freeze([
  "bahai",
  "persian",
  "chinese",
  "taiwanese",
  "islamic",
  "jewish",
  "buddhist",
  "hindu",
  "ethiopian",
  "saka",
  "japanese",
  "julian",
  "iso-week",
]);

function utcDate(year, month, day) {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date;
}

function dayOfYear(year, month, day) {
  return Math.floor((utcDate(year, month, day) - utcDate(year, 1, 1)) / DAY_MS) + 1;
}

function formatIntlDate(date, calendars, locale) {
  for (const calendar of calendars) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, {
        calendar,
        day: "numeric",
        era: "short",
        month: "long",
        year: "numeric",
      });
      const resolved = formatter.resolvedOptions();
      if (
        resolved.calendar === calendar
        && resolved.locale.split("-")[0] === locale.split("-")[0]
      ) {
        const formatted = formatter.format(date).replace(/([^\s])\(/g, "$1 (");
        return { calendar, formatted, locale: resolved.locale };
      }
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
    }
  }
  return null;
}

function formatWeekdayDate(date, calendar, locale, eraOverride = null) {
  const formatter = new Intl.DateTimeFormat(locale, {
    calendar,
    day: "numeric",
    era: "short",
    month: "long",
    weekday: "long",
    year: "numeric",
  });
  const parts = formatter.formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const dayIndex = parts.findIndex((part) => part.type === "day");
  const dayLiteral = (parts.slice(dayIndex + 1).find((part) => part.type === "literal")?.value ?? " ")
    .replace(/,/g, "");
  const weekday = value("weekday");
  const era = eraOverride ?? value("era");
  const separator = locale.startsWith("fa") || locale.startsWith("ar") ? "،" : ",";
  return `${weekday}${separator} ${value("day")}${dayLiteral}${value("month")} ${value("year")} ${era}`.trim();
}

function formatChineseDay(day) {
  const digits = ["〇", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  if (day <= 10) return day === 10 ? "十" : digits[day];
  if (day < 20) return `十${digits[day % 10]}`;
  if (day === 20) return "二十";
  if (day < 30) return `二十${digits[day % 10]}`;
  return "三十";
}

function formatEnglishWeekdayDayMonth(date, calendar) {
  const parts = new Intl.DateTimeFormat("en", {
    calendar,
    day: "numeric",
    era: "short",
    month: "long",
    weekday: "long",
    year: "numeric",
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const year = value("relatedYear") || value("year");
  const yearName = value("yearName");
  const era = value("era");
  return `${value("weekday")}, ${value("day")} ${value("month")}, ${year}${yearName ? ` (${yearName})` : ""}${era ? ` ${era}` : ""}`;
}

function formatChineseCalendarDate(date) {
  const parts = new Intl.DateTimeFormat("zh-CN", {
    calendar: "chinese",
    day: "numeric",
    month: "long",
    weekday: "long",
    year: "numeric",
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const day = Number(value("day"));
  return `${value("relatedYear")}${value("yearName")}年${value("month")}${formatChineseDay(day)}日，${value("weekday")}`;
}

function formatTaiwaneseDate(date) {
  const parts = new Intl.DateTimeFormat("zh-TW", {
    calendar: "roc",
    day: "numeric",
    month: "numeric",
    weekday: "long",
    year: "numeric",
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("era")}${value("year")}年${value("month")}月${value("day")}日，${value("weekday")}`;
}

function zonedDateParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en", {
    day: "numeric",
    hour: "numeric",
    hourCycle: "h23",
    minute: "numeric",
    month: "numeric",
    second: "numeric",
    timeZone,
    year: "numeric",
  }).formatToParts(date);
  return Object.fromEntries(
    parts.filter((part) => part.type !== "literal")
      .map(({ type, value }) => [type, Number(value)]),
  );
}

function zonedMidnight(year, month, day, timeZone) {
  const target = utcDate(year, month, day).getTime();
  let timestamp = target;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const parts = zonedDateParts(new Date(timestamp), timeZone);
    const represented = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    );
    const correction = target - represented;
    timestamp += correction;
    if (correction === 0) break;
  }
  return new Date(timestamp);
}

function tehranSunset(year, month, day) {
  const key = `${year}-${month}-${day}`;
  if (tehranSunsets.has(key)) return tehranSunsets.get(key);
  const sunset = Astronomy.SearchRiseSet(
    Astronomy.Body.Sun,
    TEHRAN_OBSERVER,
    -1,
    utcDate(year, month, day),
    1,
  )?.date ?? null;
  tehranSunsets.set(key, sunset);
  return sunset;
}

function bahaiNewYearDate(year) {
  const cached = bahaiNewYearDates.get(year);
  if (cached) return new Date(cached);
  const equinox = Astronomy.SearchSunLongitude(0, utcDate(year, 3, 18), 5);
  if (!equinox) throw new RangeError(`Could not calculate the ${year} vernal equinox`);

  const parts = zonedDateParts(equinox.date, TEHRAN_TIME_ZONE);
  const dayStart = zonedMidnight(parts.year, parts.month, parts.day, TEHRAN_TIME_ZONE);
  const nextDay = utcDate(parts.year, parts.month, parts.day);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const nextDayStart = zonedMidnight(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth() + 1,
    nextDay.getUTCDate(),
    TEHRAN_TIME_ZONE,
  );
  const date = utcDate(parts.year, parts.month, parts.day);
  if (equinox.date.getTime() - dayStart.getTime() >= nextDayStart.getTime() - equinox.date.getTime()) {
    date.setUTCDate(date.getUTCDate() + 1);
  }
  bahaiNewYearDates.set(year, date.getTime());
  return date;
}

function currentBahaiDate(date) {
  const parts = zonedDateParts(date, TEHRAN_TIME_ZONE);
  const sunset = tehranSunset(parts.year, parts.month, parts.day);
  if (!sunset) throw new RangeError("Could not calculate the Tehran sunset for today's Badí‘ date");

  const effectiveDate = utcDate(parts.year, parts.month, parts.day);
  if (date >= sunset) effectiveDate.setUTCDate(effectiveDate.getUTCDate() + 1);
  return effectiveDate;
}

function formatJulianDate(year, month, day, locale = "en") {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const julianDay = day + Math.floor((153 * m + 2) / 5) + 365 * y
    + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  const c = julianDay + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor(1461 * d / 4);
  const julianMonth = Math.floor((5 * e + 2) / 153);
  const julianDayOfMonth = e - Math.floor((153 * julianMonth + 2) / 5) + 1;
  const outputMonth = julianMonth + 3 - 12 * Math.floor(julianMonth / 10);
  const outputYear = d - 4800 + Math.floor(julianMonth / 10);
  const months = locale === "la"
    ? [
      "Ianuarii", "Februarii", "Martii", "Aprilis", "Maii", "Iunii",
      "Iulii", "Augusti", "Septembris", "Octobris", "Novembris", "Decembris",
    ]
    : [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return locale === "en"
    ? `${months[outputMonth - 1]} ${julianDayOfMonth}, ${outputYear}`
    : `${julianDayOfMonth} ${months[outputMonth - 1]} ${outputYear}`;
}

function formatIsoWeekDate(year, month, day) {
  const date = utcDate(year, month, day);
  const weekday = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - weekday);
  const weekYear = date.getUTCFullYear();
  const week = Math.ceil(dayOfYear(weekYear, date.getUTCMonth() + 1, date.getUTCDate()) / 7);
  return `${weekYear}-W${String(week).padStart(2, "0")}-${weekday}`;
}

function bahaiStartYear(year, month, day) {
  const currentDate = utcDate(year, month, day);
  return currentDate >= bahaiNewYearDate(year) ? year : year - 1;
}

function formatBahaiDate(year, month, day, locale = "en") {
  const currentDate = utcDate(year, month, day);
  const startYear = bahaiStartYear(year, month, day);
  const start = bahaiNewYearDate(startYear);
  const nextStart = bahaiNewYearDate(startYear + 1);
  const dayOfYear = Math.floor((currentDate - start) / DAY_MS) + 1;
  const intercalaryDays = (nextStart - start) / DAY_MS === 366 ? 5 : 4;
  const yearNumber = startYear - 1843;
  const monthNames = [
    "Bahá", "Jalál", "Jamál", "‘Aẓamat", "Núr", "Raḥmat", "Kalimát",
    "Kamál", "Asmá’", "‘Izzat", "Mashíyyat", "‘Ilm", "Qudrat", "Qawl",
    "Masá’il", "Sharaf", "Sulṭán", "Mulk", "‘Alá’",
  ];
  const persianMonthNames = [
    "بهاء", "جلال", "جمال", "عظمت", "نور", "رحمت", "کلمات", "کمال",
    "اسماء", "عزة", "مشیت", "علم", "قدرت", "قول", "مَسائل", "شرف",
    "سلطان", "ملک", "علاء",
  ];
  const englishWeekdayNames = [
    "Jamál", "Kamál", "Fiḍál", "ʻIdál", "Istijlál", "Istiqlál", "Jalál",
  ];
  const persianWeekdayNames = [
    "جمال", "کمال", "فضال", "عدال", "استجلال", "استقلال", "جلال",
  ];
  const persianNumber = (value) => new Intl.NumberFormat(locale, { useGrouping: false }).format(value);
  const weekday = currentDate.getUTCDay();

  if (dayOfYear <= 342) {
    const monthNumber = Math.floor((dayOfYear - 1) / 19) + 1;
    const dayNumber = ((dayOfYear - 1) % 19) + 1;
    if (locale.startsWith("fa")) {
      return `${persianWeekdayNames[weekday]}، ${persianNumber(dayNumber)} ${persianMonthNames[monthNumber - 1]} ${persianNumber(yearNumber)} بهائی`;
    }
    return `${englishWeekdayNames[weekday]}, ${dayNumber} ${monthNames[monthNumber - 1]} ${yearNumber} B.E.`;
  }
  if (dayOfYear <= 342 + intercalaryDays) {
    if (locale.startsWith("fa")) {
      return `${persianWeekdayNames[weekday]}، ${persianNumber(dayOfYear - 342)} ایام هاء ${persianNumber(yearNumber)} بهائی`;
    }
    return `${englishWeekdayNames[weekday]}, ${dayOfYear - 342} Ayyám-i-Há ${yearNumber} B.E.`;
  }
  if (locale.startsWith("fa")) {
    return `${persianWeekdayNames[weekday]}، ${persianNumber(dayOfYear - 342 - intercalaryDays)} علاء ${persianNumber(yearNumber)} بهائی`;
  }
  return `${englishWeekdayNames[weekday]}, ${dayOfYear - 342 - intercalaryDays} ‘Alá’ ${yearNumber} B.E.`;
}

function ordinal(value) {
  const remainder = value % 100;
  const suffix = remainder >= 11 && remainder <= 13
    ? "th"
    : ({ 1: "st", 2: "nd", 3: "rd" }[value % 10] ?? "th");
  return `${value}${suffix}`;
}

function describeBahaiCycles(year) {
  const yearInVahid = ((year - 1) % 19) + 1;
  const vahid = Math.floor(((year - 1) % 361) / 19) + 1;
  const kull = Math.floor((year - 1) / 361) + 1;
  const yearName = bahaiCycleYearNames[yearInVahid - 1];
  return `${year}\u00a0BE is the ${ordinal(yearInVahid)} year (${yearName}) of the ${ordinal(vahid)} Váḥid of the ${ordinal(kull)} Kull-i-S͟hayʼ`;
}

function makeVariant(label, date, nativeDate, nativeLocale, nativeLabel, detail) {
  return { label, date, nativeDate, nativeLocale, nativeLabel, detail };
}

function formatBuddhistDate(date, locale) {
  return formatIntlDate(date, ["buddhist"], locale)?.formatted ?? "Not available in this browser";
}

function formatMyanmarDate(date, locale = "en") {
  const parts = {
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate(),
  };
  const localNoon = new Date(parts.year, parts.month, parts.day, 12);
  return myanmarCalendar.toMyanmar(localNoon, locale === "my" ? "mm" : locale);
}

function formatHinduPanchang(date, calendarType, locale) {
  const panchang = getPanchangam(date, INDIA_OBSERVER, {
    calendarType,
    locale,
    timeZone: "Asia/Kolkata",
  });
  const { names, samvat } = panchang;
  const year = new Intl.NumberFormat(locale, { useGrouping: false }).format(samvat.vikram);
  const yearLabel = locale === "hi" ? "विक्रम संवत" : "Vikram Samvat";
  return `${names.paksha} ${names.tithi} · ${names.masa} · ${yearLabel} ${year}`;
}

function makeRow(id, label, date, detail, nativeDate, nativeLocale, nativeLabel, variants = null) {
  return { id, label, date, detail, nativeDate, nativeLocale, nativeLabel, variants };
}

export function formatCalendarDates(date = new Date(), locale = undefined) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("Expected a valid Date");
  }

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const deviceLocale = locale ?? Intl.DateTimeFormat().resolvedOptions().locale;
  const bahaiCurrentDate = currentBahaiDate(date);
  const bahaiYear = bahaiCurrentDate.getUTCFullYear();
  const bahaiMonth = bahaiCurrentDate.getUTCMonth() + 1;
  const bahaiDay = bahaiCurrentDate.getUTCDate();
  const bahaiStartYearValue = bahaiStartYear(bahaiYear, bahaiMonth, bahaiDay);
  const persianRow = makeRow(
    "persian",
    "Persian",
    formatWeekdayDate(date, "persian", "en", "SH"),
    "Solar Hijri calendar",
    formatWeekdayDate(date, "persian", "fa-IR"),
    "fa-IR",
    "فارسی",
  );
  const bahaiRow = makeRow(
    "bahai",
    "Bahá’í (Badí‘)",
    formatBahaiDate(bahaiYear, bahaiMonth, bahaiDay),
    describeBahaiCycles(bahaiStartYearValue - 1843),
    formatBahaiDate(bahaiYear, bahaiMonth, bahaiDay, "fa-IR"),
    "fa-IR",
    "فارسی",
  );
  const chineseResult = formatIntlDate(date, ["chinese"], "en");
  const chineseRow = makeRow(
    "chinese",
    "Chinese",
    chineseResult ? formatEnglishWeekdayDayMonth(date, "chinese") : "Not available in this browser",
    "Traditional lunisolar calendar",
    formatChineseCalendarDate(date),
    "zh-CN",
    "简体中文",
  );
  const taiwaneseResult = formatIntlDate(date, ["roc"], "en");
  const taiwaneseRow = makeRow(
    "taiwanese",
    "Taiwanese (Minguo)",
    taiwaneseResult ? formatEnglishWeekdayDayMonth(date, "roc") : "Not available in this browser",
    "Republic of China calendar",
    formatTaiwaneseDate(date),
    "zh-TW",
    "繁體中文",
  );
  const islamicResult = formatIntlDate(date, ["islamic-umalqura", "islamic-civil"], "en");
  const islamicCalendar = islamicResult?.calendar;
  const islamicRow = makeRow(
    "islamic",
    "Islamic",
    formatWeekdayDate(date, islamicCalendar ?? "islamic-umalqura", "en"),
    islamicCalendar === "islamic-civil"
      ? "Islamic civil calendar; dates may differ in other Islamic traditions"
      : "Umm al-Qura; dates may differ in other Islamic traditions",
    formatWeekdayDate(date, islamicCalendar ?? "islamic-umalqura", "ar-SA-u-nu-arab"),
    "ar-SA-u-nu-arab",
    "العربية",
  );
  const jewishRow = makeRow(
    "jewish",
    "Jewish",
    formatWeekdayDate(date, "hebrew", "en"),
    "Hebrew calendar",
    formatWeekdayDate(date, "hebrew", "he-IL"),
    "he-IL",
    "עברית",
  );
  const intlCalendarRows = [
    ["ethiopian", "Ethiopian", ["ethiopic"], "Ethiopian calendar", "am-ET", "አማርኛ"],
    ["saka", "Indian National (Saka)", ["indian"], "Indian National calendar", "hi-IN", "हिन्दी"],
    ["japanese", "Japanese era", ["japanese"], "Japanese era year", "ja-JP", "日本語"],
  ].map(([id, label, calendars, detail, nativeLocale, nativeLabel]) => {
    const result = formatIntlDate(date, calendars, "en");
    const nativeResult = formatIntlDate(date, calendars, nativeLocale);
    return makeRow(
      id,
      label,
      result?.formatted ?? "Not available in this browser",
      result ? detail : `This browser does not provide the ${label} calendar through Intl.`,
      nativeResult?.formatted ?? "Native format unavailable",
      nativeResult?.locale ?? nativeLocale,
      nativeLabel,
    );
  });
  const rows = [bahaiRow, persianRow, chineseRow, taiwaneseRow, islamicRow, jewishRow, ...intlCalendarRows];
  const buddhistVariants = [
    makeVariant(
      "Thailand · Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "th-TH"),
      "th-TH",
      "ไทย",
      "Thai Buddhist Era over the Gregorian civil date.",
    ),
    makeVariant(
      "Myanmar · traditional lunisolar",
      formatMyanmarDate(date, "en"),
      formatMyanmarDate(date, "my"),
      "my-MM",
      "မြန်မာ",
      "Myanmar lunisolar calendar conversion.",
    ),
    makeVariant(
      "Sri Lanka · Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "si-LK"),
      "si-LK",
      "සිංහල",
      "Civil Buddhist Era date; local lunar observances are not represented.",
    ),
    makeVariant(
      "Cambodia · Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "km-KH"),
      "km-KH",
      "ខ្មែរ",
      "Civil Buddhist Era date; local lunar observances are not represented.",
    ),
    makeVariant(
      "Laos · Buddhist Era (civil)",
      formatBuddhistDate(date, "en"),
      formatBuddhistDate(date, "lo-LA"),
      "lo-LA",
      "ລາວ",
      "Civil Buddhist Era date; local lunar observances are not represented.",
    ),
  ];
  rows.splice(6, 0, makeRow(
    "buddhist",
    "Buddhist",
    "Multiple regional variants",
    "Country-specific Buddhist dates differ; civil-era formats and the Myanmar lunisolar calendar are shown separately.",
    "หลายรูปแบบตามภูมิภาค",
    "th-TH",
    "ไทย",
    buddhistVariants,
  ));
  const hinduVariants = ["amanta", "purnimanta"].map((calendarType) => {
    const name = calendarType === "amanta" ? "Amānta" : "Pūrṇimānta";
    return makeVariant(
      `${name} · Drik · New Delhi`,
      formatHinduPanchang(date, calendarType, "en"),
      formatHinduPanchang(date, calendarType, "hi"),
      "hi-IN",
      "हिन्दी",
      "Drik Pañcāṅga at New Delhi, India; day is anchored to local sunrise.",
    );
  });
  rows.splice(7, 0, makeRow(
    "hindu",
    "Hindu (Pañcāṅga)",
    "Amānta and Pūrṇimānta",
    "Two Drik month-reckoning variants are shown using New Delhi as the India reference location.",
    "अमान्त और पूर्णिमान्त",
    "hi-IN",
    "हिन्दी",
    hinduVariants,
  ));
  rows.push(makeRow(
    "julian",
    "Julian",
    formatJulianDate(year, month, day),
    "Proleptic Julian calendar.",
    formatJulianDate(year, month, day, "la"),
    "la",
    "Latin",
  ));
  rows.push(makeRow(
    "iso-week",
    "ISO week date",
    formatIsoWeekDate(year, month, day),
    "ISO 8601 week-year, week, and weekday.",
    formatIsoWeekDate(year, month, day),
    "en",
    "ISO 8601",
  ));

  return rows;
}

export const calendarInternals = Object.freeze({
  bahaiNewYearDate,
  currentBahaiDate,
  formatBahaiDate,
  formatHinduPanchang,
  formatIsoWeekDate,
  formatJulianDate,
  formatMyanmarDate,
  tehranSunset,
});
