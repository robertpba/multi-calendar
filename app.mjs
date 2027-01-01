import { formatCalendarDates } from "./calendars.mjs";

const THEME_KEY = "multi-calendar-theme";
const dateElement = document.querySelector("#gregorian-date");
const noteElement = document.querySelector("#today-note");
const calendarGrid = document.querySelector("#calendar-grid");
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function storageErrorIsExpected(error) {
  return error instanceof DOMException
    && ["QuotaExceededError", "SecurityError"].includes(error.name);
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.textContent = isDark ? "☀" : "☾";
  themeColor.content = isDark ? "#101827" : "#f3f5f8";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    if (!storageErrorIsExpected(error)) throw error;
  }
}

function renderCalendars(now = new Date()) {
  const locale = navigator.language || "en";
  dateElement.textContent = `${new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now)} · Gregorian · AD`;
  noteElement.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time";

  const fragment = document.createDocumentFragment();
  for (const calendar of formatCalendarDates(now, locale)) {
    const card = document.createElement("article");
    card.className = calendar.variants ? "calendar-card has-variants" : "calendar-card";

    const name = document.createElement("div");
    name.className = "calendar-name";
    name.textContent = calendar.label;

    if (!calendar.variants) {
      const date = document.createElement("div");
      date.className = "calendar-date";
      date.textContent = calendar.date;

      const nativeBlock = createNativeBlock(calendar.nativeDate, calendar.nativeLocale, calendar.nativeLabel);
      const detail = document.createElement("div");
      detail.className = "calendar-detail";
      detail.textContent = calendar.detail;
      card.append(name, date, nativeBlock, detail);
    } else {
      const intro = document.createElement("div");
      intro.className = "calendar-detail variant-intro";
      intro.textContent = calendar.detail;
      const variants = document.createElement("div");
      variants.className = "calendar-variants";

      for (const variant of calendar.variants) {
        const row = document.createElement("section");
        row.className = "calendar-variant";

        const label = document.createElement("div");
        label.className = "variant-name";
        label.textContent = variant.label;

        const date = document.createElement("div");
        date.className = "calendar-date";
        date.textContent = variant.date;

        const nativeBlock = createNativeBlock(variant.nativeDate, variant.nativeLocale, variant.nativeLabel);
        const detail = document.createElement("div");
        detail.className = "calendar-detail";
        detail.textContent = variant.detail;
        row.append(label, date, nativeBlock, detail);
        variants.append(row);
      }
      card.append(name, intro, variants);
    }
    fragment.append(card);
  }
  calendarGrid.replaceChildren(fragment);
}

function createNativeBlock(value, locale, label) {
  const block = document.createElement("div");
  block.className = "native-block";

  const nativeLabel = document.createElement("div");
  nativeLabel.className = "visually-hidden";
  nativeLabel.textContent = label;

  const native = document.createElement("div");
  native.className = "native-date";
  native.lang = locale;
  native.dir = "auto";
  native.textContent = value;
  block.append(nativeLabel, native);
  return block;
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(THEME_KEY);
} catch (error) {
  if (!storageErrorIsExpected(error)) throw error;
}
setTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

renderCalendars();
setInterval(renderCalendars, 60_000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed", error);
    });
  });
}
