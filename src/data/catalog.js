/**
 * Product catalogue — Appu Aari Studio.
 *
 * This is the single source of truth for the shop. Each category has a cover
 * image and each product belongs to one category. Each category's `enquire`
 * value is what pre-fills the "Type of work or garment" field on the enquiry
 * form, so keep it in sync with the quick-pick chips there. Product-level
 * `enquire` labels name the specific piece.
 *
 * These are reference photographs for now. Replace the image files in
 * public/images/products/ with the studio's own photography when it is ready.
 */

import { asset } from './images'

export const categories = [
  {
    id: 'kurtas',
    name: 'Kurtas & Kurtis',
    short: 'Kurtas',
    group: 'Apparel',
    description:
      'Long, short and sleeveless silhouettes — each finished with hand-worked detail.',
    image: '/images/products/sleeveless-kurta.jpg',
    alt: 'Lilac sleeveless kurta with a hand-embroidered hydrangea',
    tag: 'Made to order',
    tone: 'lilac',
    enquire: 'Kurta / Kurti',
  },
  {
    id: 'blouses',
    name: 'Aari Blouses',
    short: 'Blouses',
    group: 'Apparel',
    description:
      'Statement necklines, sleeves and backs, worked in pearl, zari and thread.',
    image: '/images/products/aari-blouse.jpg',
    alt: 'Olive silk blouse with a pearl and zari Aari neckline',
    tag: 'Signature',
    tone: 'tomato',
    enquire: 'Aari Blouse',
  },
  {
    id: 'co-ords',
    name: 'Co-ord Sets',
    short: 'Co-ords',
    group: 'Apparel',
    description:
      'Easy matching sets with a little hand-worked detail for everyday.',
    image: '/images/products/co-ord-set.jpg',
    alt: 'White embroidered co-ord set with a floral top and wide trousers',
    tag: 'Two-piece',
    tone: 'paper',
    enquire: 'Co-ord Set',
  },
  {
    id: 'crop-tops',
    name: 'Crop Tops',
    short: 'Crop tops',
    group: 'Apparel',
    description:
      'Light, wearable tops with scattered florals and fine threadwork.',
    image: '/images/products/crop-top.jpg',
    alt: 'White linen crop top with small yellow embroidered daisies',
    tag: 'Summer',
    tone: 'butter',
    enquire: 'Crop Top',
  },
  {
    id: 'dupattas',
    name: 'Dupattas',
    short: 'Dupattas',
    group: 'Apparel',
    description: 'Feather-light drapes with a single motif, finished by hand.',
    image: '/images/products/dupatta.jpg',
    alt: 'Cream dupatta with an embroidered autumn leaf branch',
    tag: 'One of one',
    tone: 'sage',
    enquire: 'Dupatta',
  },
  {
    id: 'jewellery',
    name: 'Jewellery & Accessories',
    short: 'Jewellery',
    group: 'Accessories',
    description: 'Pearl, zari and stone pieces to finish the look.',
    image: '/images/products/jewellery-set.jpg',
    alt: 'Navy and pearl pendant necklace with matching earrings',
    tag: 'Finishing touch',
    tone: 'ink',
    enquire: 'Jewellery / Accessory',
  },
  {
    id: 'kids',
    name: 'Kids Wear',
    short: 'Kids',
    group: 'Apparel',
    description:
      'Little festive pieces, made with the same care as the grown-up ones.',
    image: '/images/products/kids-wear.jpg',
    alt: 'Red and gold children’s festive dress with a bow headband',
    tag: 'Little ones',
    tone: 'tomato',
    enquire: 'Kids Wear',
  },
  {
    id: 'totes',
    name: 'Tote Bags',
    short: 'Tote bags',
    group: 'Accessories',
    description: 'Hand-painted canvas totes for everyday carrying.',
    image: '/images/products/tote-bag.jpg',
    alt: 'Canvas tote bag with a hand-painted ghungroo motif',
    tag: 'Everyday',
    tone: 'paper',
    enquire: 'Tote Bag',
  },
  {
    id: 'craft',
    name: 'Pipe Cleaner Flowers',
    short: 'Craft',
    group: 'Art & Keepsakes',
    description:
      'Velvet-soft blooms that never wilt — a small forever bouquet.',
    image: '/images/products/pipe-cleaner-flowers.jpg',
    alt: 'Bouquet of deep red pipe cleaner tulips on a wooden base',
    tag: 'Keepsake',
    tone: 'lilac',
    enquire: 'Pipe Cleaner Flowers',
  },
  {
    id: 'painting',
    name: 'Fabric Painting',
    short: 'Painting',
    group: 'Art & Keepsakes',
    description:
      'Hand-painted florals and borders on fabric, worked to order.',
    image: '/images/products/fabric-painting.jpg',
    alt: 'Hand painting a white floral border on green fabric',
    tag: 'Custom',
    tone: 'sage',
    enquire: 'Fabric Painting',
  },
]

export const products = [
  {
    id: 'long-sleeveless-kurta',
    name: 'Long Sleeveless Kurta',
    category: 'kurtas',
    categoryName: 'Kurtas & Kurtis',
    group: 'Apparel',
    image: '/images/products/sleeveless-kurta.jpg',
    alt: 'Lilac long sleeveless kurta with a large embroidered hydrangea',
    tag: 'Sleeveless',
    description:
      'A long, easy kurta with a single hydrangea worked across the front. Wear it over trousers or on its own.',
    enquire: 'Long Sleeveless Kurta',
    tone: 'lilac',
  },
  {
    id: 'short-kurta',
    name: 'Short Kurta',
    category: 'kurtas',
    categoryName: 'Kurtas & Kurtis',
    group: 'Apparel',
    image: '/images/products/short-kurta.jpg',
    alt: 'Coral short kurta with gathered fabric and floral embroidery on the yoke',
    tag: 'Short',
    description:
      'A softly gathered short kurta with a little garden of threadwork on the yoke.',
    enquire: 'Short Kurta',
    tone: 'tomato',
  },
  {
    id: 'half-sleeve-kurta',
    name: 'Half-Sleeve Kurta',
    category: 'kurtas',
    categoryName: 'Kurtas & Kurtis',
    group: 'Apparel',
    image: '/images/products/half-sleeve-kurta.jpg',
    alt: 'Purple half-sleeve kurta with beaded dragonfly embroidery',
    tag: 'Half sleeve',
    description:
      'A cropped half-sleeve kurti with two beaded dragonflies, stitched bead by bead.',
    enquire: 'Half-Sleeve Kurta',
    tone: 'lilac',
  },
  {
    id: 'aari-blouse',
    name: 'Aari Blouse',
    category: 'blouses',
    categoryName: 'Aari Blouses',
    group: 'Apparel',
    image: '/images/products/aari-blouse.jpg',
    alt: 'Olive silk blouse with a pearl and zari Aari neckline',
    tag: 'Signature',
    description:
      'A silk blouse with a pearl-and-zari neckline — the piece that started the studio.',
    enquire: 'Aari Blouse',
    tone: 'tomato',
  },
  {
    id: 'co-ord-set',
    name: 'Embroidered Co-ord Set',
    category: 'co-ords',
    categoryName: 'Co-ord Sets',
    group: 'Apparel',
    image: '/images/products/co-ord-set.jpg',
    alt: 'White co-ord set with a floral embroidered top and wide trousers',
    tag: 'Two-piece',
    description:
      'A sleeveless top and relaxed trousers, scattered with a meadow of hand embroidery.',
    enquire: 'Co-ord Set',
    tone: 'paper',
  },
  {
    id: 'daisy-crop-top',
    name: 'Daisy Crop Top',
    category: 'crop-tops',
    categoryName: 'Crop Tops',
    group: 'Apparel',
    image: '/images/products/crop-top.jpg',
    alt: 'White linen crop top with small yellow embroidered daisies',
    tag: 'Summer',
    description:
      'White linen, cut easy, with little daisies worked across the front.',
    enquire: 'Crop Top',
    tone: 'butter',
  },
  {
    id: 'autumn-dupatta',
    name: 'Autumn Leaf Dupatta',
    category: 'dupattas',
    categoryName: 'Dupattas',
    group: 'Apparel',
    image: '/images/products/dupatta.jpg',
    alt: 'Cream dupatta with an embroidered autumn leaf branch',
    tag: 'One of one',
    description:
      'A feather-light dupatta with an autumn branch worked in warm thread.',
    enquire: 'Dupatta',
    tone: 'sage',
  },
  {
    id: 'pearl-jewellery-set',
    name: 'Pearl & Zari Jewellery Set',
    category: 'jewellery',
    categoryName: 'Jewellery & Accessories',
    group: 'Accessories',
    image: '/images/products/jewellery-set.jpg',
    alt: 'Navy and pearl pendant necklace with matching earrings',
    tag: 'Accessory',
    description:
      'A navy pendant and earrings, finished with pearls and gold zari.',
    enquire: 'Jewellery Set',
    tone: 'ink',
  },
  {
    id: 'little-festive-set',
    name: 'Little Festive Set',
    category: 'kids',
    categoryName: 'Kids Wear',
    group: 'Apparel',
    image: '/images/products/kids-wear.jpg',
    alt: 'Red and gold children’s festive dress with a bow headband',
    tag: 'Kids',
    description:
      'A bow-tied festive dress for little ones, made to match the occasion.',
    enquire: 'Kids Wear',
    tone: 'tomato',
  },
  {
    id: 'painted-tote',
    name: 'Hand-Painted Tote',
    category: 'totes',
    categoryName: 'Tote Bags',
    group: 'Accessories',
    image: '/images/products/tote-bag.jpg',
    alt: 'Canvas tote bag with a hand-painted ghungroo motif',
    tag: 'Everyday',
    description:
      'A sturdy canvas tote with a hand-painted ghungroo motif and a little doll charm.',
    enquire: 'Tote Bag',
    tone: 'paper',
  },
  {
    id: 'pipe-cleaner-blooms',
    name: 'Pipe Cleaner Blooms',
    category: 'craft',
    categoryName: 'Pipe Cleaner Flowers',
    group: 'Art & Keepsakes',
    image: '/images/products/pipe-cleaner-flowers.jpg',
    alt: 'Bouquet of deep red pipe cleaner tulips on a wooden base',
    tag: 'Keepsake',
    description:
      'A bouquet of velvet-soft tulips, made to last far longer than fresh flowers.',
    enquire: 'Pipe Cleaner Flowers',
    tone: 'lilac',
  },
  {
    id: 'hand-painted-fabric',
    name: 'Hand-Painted Fabric',
    category: 'painting',
    categoryName: 'Fabric Painting',
    group: 'Art & Keepsakes',
    image: '/images/products/fabric-painting.jpg',
    alt: 'Hand painting a white floral border on green fabric',
    tag: 'Custom',
    description:
      'Hand-painted florals and borders on fabric — for a dupatta, a blouse or a panel of your own.',
    enquire: 'Fabric Painting',
    tone: 'sage',
  },
]

/** Categories with a live count of how many pieces each contains. */
export const categoriesWithCounts = categories.map((category) => ({
  ...category,
  count: products.filter((product) => product.category === category.id).length,
}))

/** Products shaped for the editorial ImageGallery component. */
export const galleryItems = products.map((product) => ({
  id: product.id,
  src: asset(product.image),
  alt: product.alt,
  caption: product.name,
  tag: categories.find((category) => category.id === product.category)?.short,
  tone: product.tone,
}))

export const categoryFilters = [
  { id: 'all', label: 'All pieces' },
  ...categories.map((category) => ({ id: category.id, label: category.short })),
]

export default categories
