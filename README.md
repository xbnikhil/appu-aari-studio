# Appu Aari Studio

Handmade Aari embroidery, made to order in Pune, Maharashtra, India.

A small, one-person studio site for Arpita ("Appu"): hand-embroidered blouses, kurtas, co-ord sets, dupattas, jewellery, kids wear, bags and keepsakes. The design is a modern heritage editorial look — warm paper tones, an expressive serif, pill buttons, marquees, sticker badges and a grain overlay — built with plain React + CSS and no UI framework.

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, category shop, kurta edit, studio story, gallery, process |
| `/shop` | Shop | Category tiles, filterable catalogue, product detail modal |
| `/our-story` | Our Story | The studio, the craft and what it makes |
| `/our-work` | Our Work | Filterable editorial gallery with lightbox |
| `/the-process` | The Process | Step-by-step order journey |
| `/contact` | Contact | Enquiry form with quick-pick categories and availability notice |
| `*` | Not Found | Custom 404 page |

Catalogue links pre-fill the enquiry form, e.g. `/contact?category=Kurta%20%2F%20Kurti&piece=Long%20Sleeveless%20Kurta` selects the category and mentions the piece in the design field.

## Tech Stack

- React 19 + Vite
- React Router (`HashRouter`, so deep links survive static hosting)
- Lucide React (minimal icons)
- Plain CSS with custom properties — no CSS framework, no animation library

## Project Structure

```
appu-aari-studio/
├── scripts/
│   └── compress-images.ps1   # Compress /img into public/images/products
├── public/
│   ├── images/products/      # Optimised product photography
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
│   │   ├── ProductCard.jsx
│   │   ├── ProductModal.jsx
│   │   ├── ScrollManager.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   ├── catalog.js        # Categories, products and shop filters
│   │   └── images.js         # Feature imagery + asset() base-path helper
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
- **Accessibility** — semantic landmarks, visible focus states, labelled form fields, keyboard-closable lightbox, product modal and mobile menu, `prefers-reduced-motion` respected
- **No fake claims** — no invented prices, reviews, ratings, social links or attributed personal quotes

## Catalogue

`src/data/catalog.js` is the single source of truth for the shop. It exports:

- `categories` — ten categories, each with a cover image, short label, description and an `enquire` value used by the contact form.
- `products` — one entry per piece, linked to a category by `id`.
- `categoriesWithCounts`, `galleryItems`, `categoryFilters` — derived data used by the pages.

To add a piece:

1. Add an image to `public/images/products/`.
2. Copy an existing product object in `products`, update `id`, `name`, `category`, `image`, `alt` and the description.
3. The category tile counts, shop filters, gallery and footer update automatically.

All images are references for the kind of work made in the studio. Prices are deliberately "on enquiry" because every piece is quoted after the fabric, motif and finish are agreed.

## Images

Source photos live in `img/` (not committed). The site uses compressed copies from `public/images/products/`.

```bash
npm run images
```

The script (`scripts/compress-images.ps1`) crops out the two internet watermarks, resizes each image so its longest side is at most 1100px, re-encodes it as JPEG at quality 78 and strips metadata. When adding a new source photo:

1. Put it in `img/`.
2. Add its filename and target name to `$map` in the script.
3. Run `npm run images`.

If a source needs cropping, add a fraction to `$crops` — for example `@{ Left = 0.31 }` trims 31% off the left edge.

Feature imagery used in page heroes and editorial blocks is configured in `src/data/images.js`. Every path goes through the `asset()` helper, which prefixes Vite's `base` so images keep working when the site is served from a sub-folder (GitHub Pages).

## Enquiry Form

The contact form validates name, phone, garment type and design description, then shows a success message. There is **no backend connected**; the submission logic lives in `handleSubmit` in `src/components/EnquiryForm.jsx`. Replace the demo block there with a real API call, email service or WhatsApp redirect.

The quick-pick chips on the contact page use the category `enquire` values from `catalog.js` — keep those in sync when renaming categories.

## Getting Started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run images   # rebuild product images from img/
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
