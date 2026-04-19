// Full ManMade product catalog — single source of truth.
// Shopify integrator: replace variant IDs with real GIDs.

const PRODUCTS = {
  'trimmer': {
    key: 'trimmer',
    variantKey: 'trimmer-single',
    name: 'Precision Trimmer',
    fullName: 'ManMade™ Precision Trimmer',
    tagline: 'Skin-safe. Waterproof. Under two minutes.',
    category: 'Trimmer',
    price: 99.00,
    sale: 64.99,
    rating: 4.7,
    reviewCount: 4638,
    href: 'ManMade Precision Trimmer PDP.html',
    color: 'warm',
    shortBenefits: [
      'Skin Safe Edge Technology',
      'Wife Approved Look',
      'Smooth Results in One Pass',
    ],
    hero: 'Every Guy Learns The Hard Way.',
    lede: 'Razors weren\'t built for this part of your body. Nothing was — until we built it.',
  },

  'body-buffer': {
    key: 'body-buffer',
    variantKey: 'body-buffer',
    name: 'Body Buffer',
    fullName: 'ManMade™ Body Buffer',
    tagline: 'Silicone scrubber. Cleans deeper. Dries faster.',
    category: 'Skincare',
    price: 29.00,
    sale: 19.99,
    rating: 4.8,
    reviewCount: 1247,
    href: 'ManMade Body Buffer PDP.html',
    color: 'cool',
    shortBenefits: [
      'Antibacterial Silicone',
      'Dries In Seconds — No Mildew',
      'Lasts 10x Longer Than Loofah',
    ],
    hero: 'Your Loofah Is A Bacteria Farm.',
    lede: 'Cotton traps moisture. Silicone doesn\'t. Science is on your side.',
  },

  'face-buffer': {
    key: 'face-buffer',
    variantKey: 'face-buffer',
    name: 'Face Buffer',
    fullName: 'ManMade™ Face Buffer',
    tagline: 'Same silicone. Gentler bristles. Built for skin that breaks out.',
    category: 'Skincare',
    price: 24.00,
    sale: 16.99,
    rating: 4.8,
    reviewCount: 892,
    href: 'ManMade Face Buffer PDP.html',
    color: 'sand',
    shortBenefits: [
      'Ultra-Fine Bristles',
      'Unclogs Pores Without Irritation',
      'Dermatologist Tested',
    ],
    hero: 'Your Hands Aren\'t Cleaning Anything.',
    lede: 'The dirt is in your pores. Fingers don\'t reach it. A washcloth is too rough. This is the tool in between.',
  },

  'nose-trimmer': {
    key: 'nose-trimmer',
    variantKey: 'nose-trimmer',
    name: 'Nose Trimmer',
    fullName: 'ManMade™ Nose Trimmer',
    tagline: 'Rotary blade. Zero pulling. The one everyone else ignores.',
    category: 'Trimmer',
    price: 39.00,
    sale: 24.99,
    rating: 4.6,
    reviewCount: 683,
    href: 'ManMade Nose Trimmer PDP.html',
    color: 'dark',
    shortBenefits: [
      'Painless Rotary Blade',
      'Waterproof & Washable',
      'No More Tweezing',
    ],
    hero: 'Don\'t Pluck It. Don\'t Ignore It.',
    lede: 'You notice it on other guys. Other guys notice it on you. Two minutes, once a week.',
  },

  'aftershave': {
    key: 'aftershave',
    variantKey: 'aftershave',
    name: 'Aftershave Lotion',
    fullName: 'ManMade™ Aftershave Lotion',
    tagline: 'No burn. No shine. No scent that announces itself.',
    category: 'Skincare',
    price: 34.00,
    sale: 22.99,
    rating: 4.9,
    reviewCount: 2103,
    href: 'ManMade Aftershave PDP.html',
    color: 'warm',
    shortBenefits: [
      'Zero Alcohol Formula',
      'Calms Razor Bumps in Minutes',
      'Absorbs Matte — No Greasy Finish',
    ],
    hero: 'Your Aftershave Was Built For Your Face.',
    lede: 'Sensitive skin needs a sensitive formula. We built one. Everywhere. Anywhere.',
  },

  'travel-bag': {
    key: 'travel-bag',
    variantKey: 'travel-bag',
    name: 'Travel Bag',
    fullName: 'ManMade™ Travel Bag',
    tagline: 'Waxed canvas. Water-resistant. The grown-up dopp kit.',
    category: 'Accessory',
    price: 49.00,
    sale: 34.99,
    rating: 4.7,
    reviewCount: 541,
    href: 'ManMade Travel Bag PDP.html',
    color: 'mid',
    shortBenefits: [
      'Fits Every ManMade Product',
      'Water-Resistant Canvas',
      'Quiet, Dignified Hardware',
    ],
    hero: 'Your Dopp Kit Is Falling Apart.',
    lede: 'The zipper is broken. There\'s toothpaste on the inside. It\'s been six years. Replace it with this.',
  },

  'kit': {
    key: 'kit',
    variantKey: 'trimmer-kit',
    name: 'The ManMade Kit',
    fullName: 'The ManMade™ Kit',
    tagline: 'Trimmer. Aftershave. Body Buffer. Travel Bag. $51 off.',
    category: 'Bundle',
    price: 159.97,
    sale: 109.00,
    rating: 4.8,
    reviewCount: 1892,
    href: 'ManMade Precision Trimmer PDP.html',  // main PDP acts as kit PDP when bundle mode is kit
    color: 'dark',
    shortBenefits: [
      'All four essentials',
      '$51 bundle savings',
      'Free travel bag + free shipping',
    ],
    hero: 'Everything You Need. Nothing You Don\'t.',
    lede: 'Built to be owned together. Priced like you bought one.',
  },
};

const SHIPPING_PROTECTION = {
  key: 'shipping-protection',
  name: 'Shipping Protection',
  sub: 'Lost / stolen / damaged — we replace free.',
  price: 2.99,
};

// All upsell candidates (everything that isn't the currently-viewed product)
function getUpsellsExcept(currentKey) {
  return Object.values(PRODUCTS)
    .filter(p => p.key !== currentKey && p.key !== 'kit');
}

Object.assign(window, { PRODUCTS, SHIPPING_PROTECTION, getUpsellsExcept });
