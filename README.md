# Otomo Solutions — otomosolutions.com

Modern static rebuild of [otomosolutions.com](https://otomosolutions.com). No build step, no dependencies — just open or deploy.

## Run locally
```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## Deploy
Use the cPanel deployment configuration (`.cpanel.yml`) for production. The static preview does not process contact submissions; `send-mail.php` needs PHP on cPanel.

## SEO
- 30 static pages in `sitemap.xml` with reciprocal `hreflang` and `og:locale:alternate`:
  - Homepages: `/`, `/tr/`, `/de/`
  - Service landing pages (EN/TR/DE): `/uipath-automation/`, `/monday-com-integrations/`, `/sap-automation/`, `/web-design/`
  - Support & privacy pages (EN/TR/DE): `/support/`, `/privacy/`
  - monday.com app guides & legal pages (embeddable via `frame-ancestors`): GeoBuddy, Translate Document, JSON Export
- Self-hosted Inter & Sora fonts (`assets/fonts/*.woff2`), WebP screenshots, canonical URLs, Open Graph + Twitter large cards (`assets/og-image.png` 1200×630), JSON-LD (`Organization`, `WebSite`, `WebPage`, product `ItemList`, `FAQPage`, `Service`, `BreadcrumbList`), `robots.txt`, favicon set + web manifest, and `.htaccess` (HTTPS/non-www redirect, HSTS, CSP, gzip, caching, security headers).

## Contact Form (SMTP)
- Form submits via `fetch` (with non-JS redirect fallback) to `send-mail.php` → `support@otomosolutions.com`, using pure-PHP authenticated SMTP (SSL 465 / STARTTLS 587) with credentials stored outside `public_html` at `~/otomo-mail.php` (safe `mail()` fallback if missing), honeypot, per-IP rate limiting, header-injection protection, and failure logging.
- Example `~/otomo-mail.php` (outside `public_html`, chmod `600`):
  ```php
  <?php
  return [
      'host' => 'mail.otomosolutions.com',
      'port' => 465,
      'encryption' => 'ssl',
      'username' => 'noreply@otomosolutions.com',
      'password' => 'YOUR_NOREPLY_PASSWORD',
      'from' => 'noreply@otomosolutions.com',
      'from_name' => 'Otomo Website',
      'to' => 'support@otomosolutions.com',
  ];
  ```

## Live links wired in
- UiPath: [SAP Scripting](https://marketplace.uipath.com/listings/sap-scripting-basic) · [Otomo Excel Activities](https://marketplace.uipath.com/listings/otomo-excel-activities)
- monday.com: [GeoBuddy — Location Tools](https://monday.com/marketplace/listing/10000945/geobuddy-location-tools) · [Translate Document](https://monday.com/marketplace/listing/10000965/translate-document)
- Reviews section uses the 3 real Marketplace reviews (Marcel Heller / SAP, 2× GeoBuddy) — no fabricated testimonials
