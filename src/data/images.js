/**
 * Feature imagery for Appu Aari Studio.
 *
 * Product photography lives in `src/data/catalog.js`, which is the place to
 * edit when swapping in the studio's own photos. This file only holds the
 * larger editorial images used in page heroes and feature blocks.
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
    src: asset('/images/products/sleeveless-kurta.jpg'),
    alt: 'Lilac sleeveless kurta with a hand-embroidered hydrangea',
  },
  heroDetail: {
    src: asset('/images/products/aari-blouse.jpg'),
    alt: 'Close-up of a pearl and zari Aari blouse neckline',
  },
  studioDetail: {
    src: asset('/images/products/fabric-painting.jpg'),
    alt: 'Hand painting a white floral border on green fabric',
  },
  threadwork: {
    src: asset('/images/products/half-sleeve-kurta.jpg'),
    alt: 'Beaded dragonfly embroidery on a purple kurta',
  },
  dupatta: {
    src: asset('/images/products/dupatta.jpg'),
    alt: 'Cream dupatta with embroidered autumn leaves',
  },
  jewellery: {
    src: asset('/images/products/jewellery-set.jpg'),
    alt: 'Navy and pearl pendant necklace with matching earrings',
  },
  tote: {
    src: asset('/images/products/tote-bag.jpg'),
    alt: 'Canvas tote bag with a hand-painted ghungroo motif',
  },
}

export default images
