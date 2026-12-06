/**
 * Shop collections.
 *
 * These are placeholder categories so the shop layout is ready to go.
 * Replace the names, descriptions and images with Appu's real product
 * categories whenever they are finalised. Keep `enquire` in sync with the
 * "Type of Work or Garment" field on the enquiry form — it pre-fills the
 * form when a visitor taps "Enquire".
 */

export const collections = [
  {
    id: 'blouses',
    name: 'Blouses',
    description: 'Statement necklines, sleeves and back designs, finished by hand.',
    image: '/images/shop-blouses.svg',
    alt: 'Hand-embroidered blouse with an Aari neckline',
    tag: 'Made to order',
    tone: 'tomato',
    enquire: 'Blouse',
  },
  {
    id: 'sarees-lehengas',
    name: 'Sarees & Lehengas',
    description: 'Borders, pallus and bridal detailing drawn in thread.',
    image: '/images/shop-sarees.svg',
    alt: 'Draped saree with a hand-embroidered border',
    tag: 'Bespoke',
    tone: 'lilac',
    enquire: 'Saree / Lehenga',
  },
  {
    id: 'accessories',
    name: 'Dupattas & Accessories',
    description: 'Small pieces, big detail — pouches, dupattas and keepsakes.',
    image: '/images/shop-accessories.svg',
    alt: 'Embroidered pouch with a floral motif',
    tag: 'Small batch',
    tone: 'butter',
    enquire: 'Dupatta / Accessory',
  },
  {
    id: 'bespoke',
    name: 'Something Bespoke',
    description: 'Bring an idea, a reference or a family heirloom. Let’s make it yours.',
    image: '/images/shop-bespoke.svg',
    alt: 'Abstract gold embroidery sketch on deep ink',
    tag: 'By conversation',
    tone: 'ink',
    enquire: 'Bespoke piece',
  },
]

export const workFilters = ['All', 'Florals', 'Blouses', 'Borders', 'Threadwork']

export default collections
