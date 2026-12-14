# Otomo Solutions — otomosolutions.com

Modern static rebuild of [otomosolutions.com](https://otomosolutions.com). No build step, no dependencies — just open or deploy.

## Run locally
```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## Deploy
Drop the folder on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) or replace the WordPress theme files on current hosting.

## SEO
Optimized title/meta (TR/DE equivalents in `i18n.js`), canonical, robots meta, Open Graph + Twitter large cards (`assets/og-image.png` 1200×630), JSON-LD (Organization, WebSite, WebPage, product ItemList, FAQPage), `robots.txt`, `sitemap.xml`, favicon set + web manifest, and `.htaccess` (HTTPS/non-www canonical redirect, gzip, caching, security headers). After deploy: submit `https://otomosolutions.com/sitemap.xml` in Google Search Console and use URL Inspection → Request Indexing. Note: TR/DE are browser-language rendered, so Google primarily indexes the English source — separate `/tr/` and `/de/` URLs would be the next step for ranking in those languages.

## Languages
Auto-detected from the browser (`i18n.js`): `tr-*` → Turkish, `de-*` → German, everything else → English (source). Covers all copy incl. form placeholders, marketplace tab mock, and form success/error messages. Review quotes stay authentic (the German GeoBuddy review keeps its original text with a translated caption).

## Structure
- `index.html` — landing page (hero, products, marketplaces, Otomo AI, values, process, FAQ, contact)
- `styles.css` / `script.js` — design system & interactions (reveal, counters, filters, tabs, mobile menu)
- `assets/logo.svg` — logo icon recreated as vector from the original mark (navy + concentric arcs)
- `assets/logo-original.jpg` — original logo file from the live site (kept as source / og:image)

## Live links wired in
- Contact: form posts to `send-mail.php` (PHP `mail()` on cPanel) → support@otomosolutions.com, with honeypot + header-injection protection. For best deliverability, make sure the domain has SPF/DKIM set in cPanel → Email Deliverability.
- UiPath: [SAP Scripting](https://marketplace.uipath.com/listings/sap-scripting-basic?searchId=323e5896-9f41-4bac-a7a4-9e3990f0a219) · [Otomo Excel Activities](https://marketplace.uipath.com/listings/otomo-excel-activities)
- monday.com: [GeoBuddy — Location Tools](https://monday.com/marketplace/listing/10000945/geobuddy-location-tools) · [Translate Document](https://monday.com/marketplace/listing/10000965/translate-document)
- Reviews section uses the 3 real Marketplace reviews (Marcel Heller / SAP, 2× GeoBuddy) — no fabricated testimonials
