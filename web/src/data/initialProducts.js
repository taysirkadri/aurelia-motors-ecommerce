/**
 * Initial curated ORÉA MAISON collection — mirrors backend/seed.js so the
 * storefront renders cleanly immediately and is ready for live API hydration.
 * All imageUrl values are verified high-resolution Unsplash photography.
 */
export const CATEGORIES = [
  'All',
  'Rings',
  'Necklaces',
  'Bracelets',
  'Earrings',
  'Timepieces',
];

export const INITIAL_PRODUCTS = [
  {
    _id: 'orea-01',
    name: 'Solitaire Lumière Diamond Ring',
    category: 'Rings',
    description:
      'An architectural solitaire forged in recycled platinum, crowning a GIA-certified 1.85-carat emerald-cut diamond of VVS1 clarity with knife-edge precision.',
    price: 14800,
    stock: 4,
    material: 'Platinum & Natural Diamond',
    purity: '950 Platinum · 1.85ct D/VVS1',
    imageUrl:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    _id: 'orea-02',
    name: 'Trilogie Pavé Stack Ring Set',
    category: 'Rings',
    description:
      'A sculptural trio of interlocking bands hand-set with micro-pavé brilliant diamonds, calibrated to catch ambient light from every geometric angle.',
    price: 6400,
    stock: 7,
    material: 'Yellow Gold & Diamonds',
    purity: '18K Solid Gold (750) · 0.92ct TW',
    imageUrl:
      'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    _id: 'orea-03',
    name: 'Atelier Aura Cushion Band',
    category: 'Rings',
    description:
      'Low-profile cathedral setting in brushed satin gold framing a luminous cushion-cut diamond. Engineered for effortless daily wear and heirloom permanence.',
    price: 8950,
    stock: 5,
    material: 'Yellow Gold & Cushion Diamond',
    purity: '18K Solid Gold (750) · 1.20ct E/VS1',
    imageUrl:
      'https://images.unsplash.com/photo-1611955167811-4711904bb9f8?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    _id: 'orea-04',
    name: 'Médaillon Oréa Oval Pendant',
    category: 'Necklaces',
    description:
      'A hand-burnished oval medallion suspended from a diamond-cut cable chain, finished with an engraved maison hallmark on the reverse facet.',
    price: 3850,
    stock: 11,
    material: 'Yellow Gold',
    purity: '18K Solid Gold (750)',
    imageUrl:
      'https://images.unsplash.com/photo-1783541507490-edb026e2a961?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    _id: 'orea-05',
    name: 'Noir Atelier Fine Chain Necklace',
    category: 'Necklaces',
    description:
      'Fluid serpent-inspired gold links engineered to drape like liquid metal along the collarbone, anchored by an invisible box clasp with double safety.',
    price: 4920,
    stock: 8,
    material: 'Yellow Gold',
    purity: '18K Solid Gold (750)',
    imageUrl:
      'https://images.unsplash.com/photo-1771734065116-61e16b353ded?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    _id: 'orea-06',
    name: 'Maillon Sculpté Link Bracelet',
    category: 'Bracelets',
    description:
      'Bold articulated oval links individually soldered and mirror-polished by master goldsmiths in Place Vendôme tradition.',
    price: 5750,
    stock: 6,
    material: 'Yellow Gold',
    purity: '18K Solid Gold (750)',
    imageUrl:
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    _id: 'orea-07',
    name: 'Ligne Pure Minimalist Cuff',
    category: 'Bracelets',
    description:
      'A whisper-thin open architectural cuff balanced for weightless tension around the wrist. Finished with chamfered internal edges for silky comfort.',
    price: 2980,
    stock: 14,
    material: 'Rose & Yellow Gold Alloy',
    purity: '18K Solid Gold (750)',
    imageUrl:
      'https://images.unsplash.com/photo-1633810543462-77c4a3b13f07?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    _id: 'orea-08',
    name: 'Prisme Hexagonal Diamond Studs',
    category: 'Earrings',
    description:
      'Architectural six-sided bezel settings cradling matched round brilliant diamonds, offering stark geometric clarity with locking La Poussette backs.',
    price: 4400,
    stock: 9,
    material: 'White Gold & Natural Diamonds',
    purity: '18K White Gold (750) · 1.00ct TW',
    imageUrl:
      'https://images.unsplash.com/photo-1769151591224-2eee6793b885?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    _id: 'orea-09',
    name: 'Sculpture Nocturne Drop Earrings',
    category: 'Earrings',
    description:
      'High-contrast contoured drops that frame the jawline with quiet movement, cast in solid precious metal and hand-finished to a mirror luster.',
    price: 3650,
    stock: 10,
    material: 'Sterling Silver & 18K Gold Vermeil',
    purity: '925 Sterling · 18K Heavy Vermeil',
    imageUrl:
      'https://images.unsplash.com/photo-1693212793204-bcea856c75fe?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    _id: 'orea-10',
    name: 'Chronographe Bleu Imperial 40mm',
    category: 'Timepieces',
    description:
      'In-house automatic caliber housed in a brushed gold and steel case with a deep sunburst midnight-blue dial, sapphire exhibition caseback, and 72-hour reserve.',
    price: 22400,
    stock: 3,
    material: '18K Gold, Steel & Sapphire Crystal',
    purity: '18K Gold (750) / 316L Steel',
    imageUrl:
      'https://images.unsplash.com/photo-1670404160620-a3a86428560e?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    _id: 'orea-11',
    name: 'Calibre Argenté Dress Chronograph',
    category: 'Timepieces',
    description:
      'Minimalist silver-sunray chronograph with applied baton indices, domed anti-reflective sapphire glass, and a hand-stitched full-grain alligator leather strap.',
    price: 16200,
    stock: 5,
    material: 'Brushed Stainless Steel & Leather',
    purity: '904L Stainless Steel · COSC Certified',
    imageUrl:
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    _id: 'orea-12',
    name: 'Souverain Two-Tone Perpetual',
    category: 'Timepieces',
    description:
      'Dual-metal architectural bracelet uniting satin-brushed steel with mirror-finished yellow gold center links, water-resistant to 100 meters.',
    price: 18900,
    stock: 4,
    material: '18K Yellow Gold & Stainless Steel',
    purity: '18K Gold (750) / 904L Steel',
    imageUrl:
      'https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
];

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
