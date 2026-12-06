/**
 * Central image configuration for Appu Aari Studio.
 *
 * To replace a placeholder with a real photograph:
 * 1. Add your image file to `public/images/` (e.g. `public/images/hero-embroidery.jpg`).
 * 2. Update the path below to `/images/your-file.jpg`.
 * 3. Update `alt` text as needed.
 *
 * `asset()` prefixes files with Vite's base path so images keep working when
 * the site is hosted from a sub-folder (e.g. GitHub Pages).
 */

const BASE = import.meta.env.BASE_URL || '/'

export function asset(path) {
  if (!path) return path
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const clean = path.replace(/^\//, '')
  if (clean.startsWith(BASE.replace(/^\//, ''))) return `/${clean}`
  return `${BASE}${clean}`
}

export const images = {
  hero: {
    src: asset('/images/hero-embroidery.svg'),
    alt: 'Hand-embroidered floral Aari motif in vermilion and gold',
  },
  handmadeDetail: {
    src: asset('/images/handmade-detail.svg'),
    alt: 'Close-up of hand-stitched Aari embroidery on lilac fabric',
  },
  studioDetail: {
    src: asset('/images/studio-detail.svg'),
    alt: 'A row of hand-stitched floral motifs on cream fabric',
  },
  threadwork: {
    src: asset('/images/threadwork-detail.svg'),
    alt: 'Fine circular threadwork on golden fabric',
  },
  appuPortrait: {
    src: asset('/images/appu-portrait.svg'),
    alt: 'Illustrated portrait of Appu wearing a floral dupatta',
  },
  gallery: [
    {
      id: 'gallery-01',
      src: asset('/images/gallery-01.svg'),
      alt: 'Hand-embroidered floral Aari motif in vermilion',
      caption: 'Floral Aari motif',
      tag: 'Florals',
      tone: 'paper',
    },
    {
      id: 'gallery-02',
      src: asset('/images/gallery-02.svg'),
      alt: 'Embroidered border in cream thread on vermilion',
      caption: 'Border embroidery',
      tag: 'Borders',
      tone: 'tomato',
    },
    {
      id: 'gallery-03',
      src: asset('/images/gallery-03.svg'),
      alt: 'Blouse neckline with Aari threadwork on lilac',
      caption: 'Blouse embroidery',
      tag: 'Blouses',
      tone: 'lilac',
    },
    {
      id: 'gallery-04',
      src: asset('/images/gallery-04.svg'),
      alt: 'Gold pipe and threadwork border on deep ink',
      caption: 'Gold pipe border',
      tag: 'Borders',
      tone: 'ink',
    },
    {
      id: 'gallery-05',
      src: asset('/images/gallery-05.svg'),
      alt: 'Scattered floral thread motifs on sage fabric',
      caption: 'Thread detail',
      tag: 'Threadwork',
      tone: 'sage',
    },
    {
      id: 'gallery-06',
      src: asset('/images/gallery-06.svg'),
      alt: 'Aari embroidery neckline with hanging bead detail',
      caption: 'Neckline embroidery',
      tag: 'Blouses',
      tone: 'paper',
    },
  ],
}

export default images
