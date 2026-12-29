# Multi-calendar

A lightweight, installable Progressive Web App that shows today's local date in thirteen calendar systems. Each card shows an English date alongside a native-language/script rendering where available. It opens in dark mode, supports a light/dark toggle, and works offline after the app shell has been cached.

## Calendar coverage

| Calendar | Implementation |
| --- | --- |
| Gregorian, Chinese, Persian, Jewish, Buddhist, Ethiopian, Indian National (Saka), Japanese era | Browser `Intl.DateTimeFormat` calendar support |
| Islamic | Browser `Intl.DateTimeFormat`, preferring Umm al-Qura; other Islamic traditions can differ |
| Bahá’í (Badí‘) | Tehran equinox date is selected by its nearest midnight; sunset-based dates include Váḥid and Kull-i-S͟hayʼ cycle information |
| Julian | Proleptic Julian conversion |
| ISO week date | ISO 8601 week-year, week, and weekday |
| Buddhist | Thai civil, Myanmar lunisolar, and Sri Lankan, Cambodian, and Lao civil Buddhist Era forms |
| Hindu (Pañcāṅga) | Drik Amānta and Pūrṇimānta dates for the New Delhi reference location |

The browser determines which `Intl` calendars and native locales are available. If a calendar or locale is missing, the app says so rather than presenting a Gregorian date as a conversion. Native renderings include Chinese, Farsi, Arabic, Hebrew, Thai, Burmese, Sinhala, Khmer, Lao, Amharic, Hindi, Japanese, and Latin.

Badí‘ Naw-Rúz uses the Tehran civil date whose midnight is nearest the vernal equinox (equivalent to a local-noon cutoff); the Badí‘ day itself begins at Tehran sunset. Hindu dates use Drik sunrise-based calculations at New Delhi, chosen as the reference for the requested India variant; exact Pañcāṅga observance can differ by location. The Buddhist civil forms show the Buddhist Era over Gregorian month/day; they do not calculate Sri Lankan, Cambodian, or Lao lunisolar observances. Islamic dates use Umm al-Qura when available and can differ in other traditions.

## Run locally

Run `npm install` and `npm run build`, then serve the repository root over HTTP (for example, `python3 -m http.server 8000`) and open `http://localhost:8000`. The service worker and install prompt require localhost or HTTPS.

Run the focused conversion tests with `npm test`.

## Calculation dependencies

The app bundles `@ishubhamx/panchangam-js` for Drik Pañcāṅga calculations, `astronomy-engine` for equinox and sunset calculations, and `myanmar-calendar` for Myanmar dates. Third-party attribution and license references are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Deploy with GitHub Pages

Enable **Settings → Pages → Deploy from a branch**, choose `main` and `/(root)`, then open the published Pages URL. Relative app paths support project subpaths.

## License

This project is licensed under the [MIT License](LICENSE).
