# Otomo Solutions — otomosolutions.com

Modern static rebuild of [otomosolutions.com](https://otomosolutions.com). No build step, no dependencies — just open or deploy.

## Run locally
```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## Deploy
Use the cPanel deployment configuration for production. The static preview does not process contact submissions; `send-mail.php` needs PHP with mail support.

## SEO
Optimized title/meta (TR/DE equivalents in `i18n.js`), canonical, robots meta, Open Graph + Twitter large cards (`assets/og-image.png` 1200×630), JSON-LD (Organization, WebSite, WebPage, product ItemList, FAQPage), `robots.txt`, `sitemap.xml`, favicon set + web manifest, and `.htaccess` (HTTPS/non-www canonical redirect, gzip, caching, security headers). After deploy: submit `https://otomosolutions.com/sitemap.xml` in Google Search Console and use URL Inspection → Request Indexing. Note: TR/DE are browser-language rendered, so Google primarily indexes the English source — separate `/tr/` and `/de/` URLs would be the next step for ranking in those languages.

## Languages
`i18n.js` uses the saved footer choice or the browser language: `tr-*` → Turkish, `de-*` → German, everything else → English. English text lives in `index.html`; keep `data-i18n` keys in sync with `i18n-tr.js` and `i18n-de.js`. Only the selected translation is loaded.

## Structure
- `index.html` — Otomo AI, setup, custom integrations, apps and guides, reviews, FAQ, contact
- `styles.css` / `script.js` — responsive UI, example conversations, mobile menu and contact form
- `assets/logo.svg` and `assets/wordmark.svg` — Akış 45° symbol and outlined Otomo Solutions lettering
- `assets/favicon.svg` — reversed symbol on navy for browser tabs and the assistant avatar; PNG and ICO fallbacks use the same mark

## Live links wired in
- Contact: form posts to `send-mail.php` (PHP `mail()` on cPanel) → support@otomosolutions.com, with honeypot + header-injection protection. For best deliverability, make sure the domain has SPF/DKIM set in cPanel → Email Deliverability.
- UiPath: [SAP Scripting](https://marketplace.uipath.com/listings/sap-scripting-basic?searchId=323e5896-9f41-4bac-a7a4-9e3990f0a219) · [Otomo Excel Activities](https://marketplace.uipath.com/listings/otomo-excel-activities)
- monday.com: [GeoBuddy — Location Tools](https://monday.com/marketplace/listing/10000945/geobuddy-location-tools) · [Translate Document](https://monday.com/marketplace/listing/10000965/translate-document)
- Reviews section uses the 3 real Marketplace reviews (Marcel Heller / SAP, 2× GeoBuddy) — no fabricated testimonials
