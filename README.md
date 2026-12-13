# Otomo Solutions — otomosolutions.com

Modern static rebuild of [otomosolutions.com](https://otomosolutions.com). No build step, no dependencies — just open or deploy.

## Run locally
```bash
python3 -m http.server 8000   # → http://localhost:8000
```

## Deploy
Drop the folder on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) or replace the WordPress theme files on current hosting.

## Structure
- `index.html` — landing page (hero, products, marketplaces, Otomo AI, values, process, FAQ, contact)
- `styles.css` / `script.js` — design system & interactions (reveal, counters, filters, tabs, mobile menu)
- `assets/logo.svg` — logo icon recreated as vector from the original mark (navy + concentric arcs)
- `assets/logo-original.jpg` — original logo file from the live site (kept as source / og:image)

## Live links wired in
- Contact: support@otomosolutions.com (form opens a pre-filled email — point it at Formspree / Netlify Forms / CRM for silent submission)
- UiPath: [SAP Scripting](https://marketplace.uipath.com/listings/sap-scripting-basic?searchId=323e5896-9f41-4bac-a7a4-9e3990f0a219) · [Otomo Excel Activities](https://marketplace.uipath.com/listings/otomo-excel-activities)
- monday.com: [GeoBuddy — Location Tools](https://monday.com/marketplace/listing/10000945/geobuddy-location-tools) · [Translate Document](https://monday.com/marketplace/listing/10000965/translate-document)
- Reviews section uses the 3 real Marketplace reviews (Marcel Heller / SAP, 2× GeoBuddy) — no fabricated testimonials
