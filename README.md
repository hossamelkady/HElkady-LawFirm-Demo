# Sanad Law Office — bilingual demo site

A demo corporate law-firm website (Arabic / English) built as a work sample.
**The firm, its people, address and testimonials are fictional.**

- `index.html` — Arabic (RTL, default language)
- `en.html` — English
- `assets/style.css` — all styling (no framework, no build step)
- `assets/app.js` — mobile menu, scroll reveal, contact-form handoff
- `assets/og-image.png` — Open Graph / social preview image
- `robots.txt`, `sitemap.xml` — indexing basics
- `og.html` — the source used to render the OG image

## What it includes

- Bilingual with an AR/EN switch in the header, Arabic RTL as the default
- Sections: about the firm, practice areas, how we work, team, client quotes, contact
- Mobile-first responsive layout (single column under 640px, 3–4 column grids on desktop)
- Per-page titles, meta descriptions, canonical + hreflang, Open Graph and Twitter cards,
  `LegalService` JSON-LD, sitemap and robots.txt
- Contact form layout with client-side validation; no backend — it opens the visitor's
  mail app addressed to the firm (swap the `action` for a real endpoint when going live)

## Running locally

Any static server works, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/

## Deploying

Static files only. On GitHub: **Settings → Pages → Deploy from branch → main / root**.
