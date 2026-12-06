# Appu Aari Studio

Handmade Aari embroidery, made to order in Pune, Maharashtra, India.

A small, one-person studio site for Arpita ("Appu"): hand-embroidered blouses, sarees, lehengas, dupattas and bespoke pieces. The design is a modern heritage editorial look — warm paper tones, an expressive serif, pill buttons, marquees, sticker badges and a grain overlay — built with plain React + CSS and no UI framework.

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, studio statement, collections preview, process teaser, gallery, CTA |
| `/shop` | Shop | Placeholder collections that pre-fill the enquiry form |
| `/our-story` | Our Story | The studio and the craft |
| `/our-work` | Our Work | Filterable editorial gallery with lightbox |
| `/the-process` | The Process | Step-by-step order journey |
| `/contact` | Contact | Enquiry form with availability notice |
| `*` | Not Found | Custom 404 page |

`/shop` cards link to `/contact?category=Blouse` (and similar), which pre-selects the garment type on the enquiry form.

## Tech Stack

- React 19 + Vite
- React Router (`HashRouter`, so deep links survive static hosting)
- Lucide React (minimal icons)
- Plain CSS with custom properties — no CSS framework, no animation library

## Project Structure

```
appu-aari-studio/
├── scripts/
│   └── generate-art.mjs      # Regenerates the SVG placeholder artwork
├── public/
│   ├── images/               # Placeholder SVG artwork (replace with photos)
│   └── favicon.svg
├── src/
│   ├── components/           # Reusable UI
│   │   ├── AvailabilityNotice.jsx
│   │   ├── Button.jsx
│   │   ├── CTASection.jsx
│   │   ├── ComplimentaryPickupBanner.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── ImageGallery.jsx
│   │   ├── ImageLightbox.jsx
│   │   ├── Logo.jsx
│   │   ├── Marquee.jsx
│   │   ├── MobileNav.jsx
│   │   ├── ScrollManager.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   ├── collections.js    # Shop categories + work filters
│   │   └── images.js         # Central image config + asset() base-path helper
│   ├── pages/                # Route components
│   ├── styles/
│   │   ├── main.css          # Tokens, typography, global layout, marquee, reveals
│   │   ├── components.css    # Header, cards, gallery, forms, footer
│   │   └── pages.css         # Page-specific layouts
│   ├── App.jsx               # Router & app shell
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Design System

- **Palette** — paper `#f3ede2`, ink `#1b1713`, tomato `#e4502a`, butter `#f0d27c`, lilac `#d7c4ee`, sage `#aebfa3`
- **Type** — Fraunces (display serif), DM Sans (body), DM Mono (labels)
- **Devices** — pill buttons, rounded 24–36px cards, marquees, sticker badges, grain overlay, scroll reveals, editorial bento gallery, oversized footer wordmark
- **Accessibility** — semantic landmarks, visible focus states, labelled form fields, keyboard-closable lightbox and mobile menu, `prefers-reduced-motion` respected
- **No fake claims** — no invented prices, reviews, ratings, social links or attributed personal quotes

## Images

All images are configured in `src/data/images.js`. To use a real photograph:

1. Add the file to `public/images/` (e.g. `public/images/hero-embroidery.jpg`).
2. Point the `src` in `src/data/images.js` at `/images/hero-embroidery.jpg`.
3. Update the `alt` text.

Every path goes through the `asset()` helper, which prefixes Vite's `base` so images keep working when the site is served from a sub-folder (GitHub Pages).

The current artwork is generated placeholder SVG. Regenerate it with:

```bash
npm run art
```

## Shop Categories

Edit `src/data/collections.js` to replace the placeholder categories. Keep each `enquire` value in sync with the options in the "Type of Work or Garment" field in `src/components/EnquiryForm.jsx` — that value pre-fills the form.

## Enquiry Form

The contact form validates name, phone, garment type and design description, then shows a success message. There is **no backend connected**; the submission logic lives in `handleSubmit` in `src/components/EnquiryForm.jsx`. Replace the demo block there with a real API call, email service or WhatsApp redirect.

## Getting Started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run art      # regenerate placeholder SVG artwork
```

## Deployment

The site deploys to GitHub Pages via `.github/workflows/deploy.yml` on every push to `master`.

- `vite.config.js` sets `base: '/appu-aari-studio/'`, so the site lives at `https://<user>.github.io/appu-aari-studio/`.
- `HashRouter` is used deliberately: GitHub Pages has no server-side rewrites, so hash routes keep deep links and refreshes working.
- If you rename the repository or use a custom domain, update `base` in `vite.config.js` (and the favicon/asset paths resolve automatically).

## Availability & Pickup

- New orders are accepted according to Appu's availability — no fake urgency.
- Complimentary pickup and drop-off is offered within Pune only.
- No delivery is promised outside Pune.
