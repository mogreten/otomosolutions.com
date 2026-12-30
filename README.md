# Otomo Solutions — otomosolutions.com

Modern static rebuild of [otomosolutions.com](https://otomosolutions.com). No build step, no dependencies — just open or deploy.

## Run locally
```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## Deploy
Use the cPanel deployment configuration (`.cpanel.yml`) for production. The static preview does not process contact submissions; `send-mail.php` needs PHP with mail support.

## SEO
- Static localized homepages: `/` (EN), `/tr/` (TR), `/de/` (DE) with `hreflang` and `og:locale:alternate`.
- Focused service landing pages: `/uipath-automation/`, `/monday-com-integrations/`, `/sap-automation/`, `/web-design/`.
- Self-hosted Inter & Sora fonts (`assets/fonts/*.woff2`), WebP screenshots, canonical URLs, Open Graph + Twitter large cards (`assets/og-image.png` 1200×630), JSON-LD (`Organization`, `WebSite`, `WebPage`, product `ItemList`, `FAQPage`, `Service`, `BreadcrumbList`), `robots.txt`, `sitemap.xml`, favicon set + web manifest, and `.htaccess` (HTTPS/non-www redirect, HSTS, CSP, gzip, caching, security headers).
- After deploy: submit `https://otomosolutions.com/sitemap.xml` in Google Search Console and request indexing for updated pages.

## Structure
- `index.html`, `tr/index.html`, `de/index.html` — static localized homepages
- `uipath-automation/`, `monday-com-integrations/`, `sap-automation/`, `web-design/` — service landing pages
- `support/`, `privacy/` — site support and privacy/KVKK/GDPR notice
- `monday-com-*/`, `how-to-use-json-export-integration/`, `terms-of-service-*/`, `privacy-policy-*/` — monday.com app guides and legal pages (embeddable via `frame-ancestors`)
- `styles.css`, `doc.css`, `script.js` — responsive UI, mobile nav, example conversations, AJAX contact form
- `assets/logo.svg`, `assets/wordmark.svg`, `assets/favicon.svg` — Akış 45° branding and icons
- `assets/geobuddy/` — WebP user-guide screenshots

## Live links wired in
- Contact: form submits via `fetch` (with non-JS redirect fallback) to `send-mail.php` → support@otomosolutions.com, using pure-PHP authenticated SMTP (SSL 465 / STARTTLS 587) with credentials stored outside `public_html` at `~/otomo-mail.php` (safe `mail()` fallback if missing), honeypot, per-IP rate limiting, header-injection protection, and failure logging.
  Example `~/otomo-mail.php` (outside `public_html`, chmod `600`):
  ```php
  <?php
  return [
      'host' => 'mail.otomosolutions.com',
      'port' => 465,
      'encryption' => 'ssl',
      'username' => 'support@otomosolutions.com',
      'password' => 'YOUR_EMAIL_PASSWORD',
      'from' => 'support@otomosolutions.com',
      'from_name' => 'Otomo Website',
      'to' => 'support@otomosolutions.com',
  ];
  ```
- UiPath: [SAP Scripting](https://marketplace.uipath.com/listings/sap-scripting-basic) · [Otomo Excel Activities](https://marketplace.uipath.com/listings/otomo-excel-activities)
- monday.com: [GeoBuddy — Location Tools](https://monday.com/marketplace/listing/10000945/geobuddy-location-tools) · [Translate Document](https://monday.com/marketplace/listing/10000965/translate-document)
- Reviews section uses the 3 real Marketplace reviews (Marcel Heller / SAP, 2× GeoBuddy) — no fabricated testimonials
