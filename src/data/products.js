// The shop reads this file and nothing else for product details.
// To add a piece later, copy one object and change its fields.
// `art` must match a picture name in ProductVisual.jsx.

export const categories = [
  {
    id: 'clothing',
    name: 'Hand-painted Clothing',
    blurb: 'Cotton, colour, and brush marks you can wear.',
    tone: 'coral',
  },
  {
    id: 'decor',
    name: 'Art & Decor',
    blurb: 'Prints, vessels, and textiles for walls that want company.',
    tone: 'cobalt',
  },
  {
    id: 'accessories',
    name: 'Handmade Accessories',
    blurb: 'Small objects with a lot of personality.',
    tone: 'butter',
  },
  {
    id: 'custom',
    name: 'Custom Creations',
    blurb: 'Something made for one person, from scratch.',
    tone: 'lavender',
  },
]

export const products = [
  {
    id: 'coral-shirt',
    name: 'Coral Brushstroke Shirt',
    price: 2800,
    category: 'Hand-painted Clothing',
    description:
      'A relaxed cotton shirt with a single coral sweep that will never be repeated.',
    art: 'shirt',
  },
  {
    id: 'butter-kurta',
    name: 'Butter Bloom Kurta',
    price: 3600,
    category: 'Hand-painted Clothing',
    description:
      'Long, easy, and scattered with hand-painted blooms in butter and lavender.',
    art: 'kurta',
  },
  {
    id: 'cobalt-tee',
    name: 'Cobalt Dot Tee',
    price: 1650,
    category: 'Hand-painted Clothing',
    description: 'A soft tee covered in cobalt dots, each one placed by hand.',
    art: 'tee',
  },
  {
    id: 'moon-print',
    name: 'Moon Over The Studio',
    price: 1400,
    category: 'Art & Decor',
    description: 'A small print of a butter moon on a deep blue evening.',
    art: 'print',
  },
  {
    id: 'lavender-vase',
    name: 'Lavender Garden Vase',
    price: 2400,
    category: 'Art & Decor',
    description: 'A rounded clay vase glazed the colour of a late lilac.',
    art: 'vase',
  },
  {
    id: 'sunpatch-hanging',
    name: 'Sunpatch Wall Hanging',
    price: 3200,
    category: 'Art & Decor',
    description: 'Woven stripes and a row of tassels, made to warm a quiet wall.',
    art: 'hanging',
  },
  {
    id: 'sunthread-hoops',
    name: 'Sunthread Hoops',
    price: 950,
    category: 'Handmade Accessories',
    description: 'Light handmade hoops wrapped in sunny thread.',
    art: 'hoops',
  },
  {
    id: 'market-tote',
    name: 'Cream Market Tote',
    price: 1800,
    category: 'Handmade Accessories',
    description: 'A sturdy cotton tote with a painted patch on the pocket.',
    art: 'tote',
  },
  {
    id: 'river-scarf',
    name: 'River Silk Scarf',
    price: 2100,
    category: 'Handmade Accessories',
    description: 'A light scarf brushed with coral and cream, like water in the sun.',
    art: 'scarf',
  },
  {
    id: 'portrait',
    name: 'A Portrait, Just For You',
    price: 7500,
    category: 'Custom Creations',
    description: 'A painted portrait made from your photo, in the studio palette.',
    art: 'portrait',
  },
  {
    id: 'name-in-paint',
    name: 'Your Name In Paint',
    price: 2800,
    category: 'Custom Creations',
    description: 'Your name written as one original brush-lettered piece.',
    art: 'letters',
  },
]
