const products = [
  {
    name: '3M Safety Goggles',
    category: 'Eye Protection',
    priority: 'high',
    description: 'Chemical splash and impact resistant safety goggles with anti-fog coating',
    features: [
      'Anti-fog coating',
      'Chemical splash protection',
      'Impact resistant',
      'Adjustable strap'
    ],
    specifications: {
      'Material': 'Polycarbonate',
      'Standards': 'ANSI Z87.1',
      'Weight': '85g'
    },
    price: 1200, // KES
    bulkPricing: [
      { quantity: 10, price: 1100 },
      { quantity: 50, price: 950 }
    ],
    countInStock: 200,
    images: ['/images/eye-protection-goggles.jpg'],
    certifications: ['ANSI Z87.1', 'CE EN166'],
    brand: '3M',
    manufacturer: '3M',
    rating: 4.5,
    numReviews: 12,
    weight: 0.085, // kg
    dimensions: {
      length: 18,
      width: 8,
      height: 7,
      unit: 'cm'
    }
  },
  {
    name: 'Nitrile Examination Gloves (Box of 100)',
    category: 'Hand Protection',
    priority: 'high',
    description: 'Powder-free nitrile examination gloves for medical and laboratory use',
    features: [
      'Powder-free',
      'Latex-free',
      'Chemical resistant',
      'Textured fingertips for grip'
    ],
    specifications: {
      'Material': 'Nitrile',
      'Size': 'Medium',
      'Color': 'Blue',
      'Count': '100 gloves/box'
    },
    price: 950, // KES
    bulkPricing: [
      { quantity: 10, price: 900 },
      { quantity: 50, price: 850 }
    ],
    countInStock: 500,
    images: ['/images/nitrile-gloves.jpg'],
    certifications: ['FDA', 'CE EN455'],
    brand: 'Top Glove',
    manufacturer: 'Top Glove',
    rating: 4.8,
    numReviews: 25,
    weight: 0.5, // kg
    dimensions: {
      length: 24,
      width: 12,
      height: 8,
      unit: 'cm'
    }
  },
  {
    name: '3M N95 Respirator Mask (Box of 20)',
    category: 'Respiratory Protection',
    priority: 'high',
    description: 'N95 respirator mask for protection against airborne particles',
    features: [
      '95% filtration efficiency',
      'Adjustable nose clip',
      'Comfortable design',
      'Meets NIOSH standards'
    ],
    specifications: {
      'Filtration': 'N95',
      'Standards': 'NIOSH',
      'Count': '20 masks/box'
    },
    price: 1500, // KES
    bulkPricing: [
      { quantity: 10, price: 1400 },
      { quantity: 50, price: 1300 }
    ],
    countInStock: 300,
    images: ['/images/n95-mask.jpg'],
    certifications: ['NIOSH N95'],
    brand: '3M',
    manufacturer: '3M',
    rating: 4.7,
    numReviews: 18,
    weight: 0.3, // kg
    dimensions: {
      length: 20,
      width: 15,
      height: 10,
      unit: 'cm'
    }
  },
  {
    name: '3M Earmuffs Hearing Protection',
    category: 'Hearing Protection',
    priority: 'high',
    description: 'Professional grade hearing protection earmuffs with noise reduction rating of 28dB',
    features: [
      '28dB noise reduction rating',
      'Lightweight and comfortable design',
      'Adjustable headband',
      'Soft ear cushions'
    ],
    specifications: {
      'NRR': '28dB',
      'Material': 'ABS plastic, foam padding',
      'Weight': '240g'
    },
    price: 1800, // KES
    bulkPricing: [
      { quantity: 10, price: 1700 },
      { quantity: 50, price: 1600 }
    ],
    countInStock: 150,
    images: ['/images/earmuffs.jpg'],
    certifications: ['ANSI S3.19', 'CE EN352'],
    brand: '3M',
    manufacturer: '3M',
    rating: 4.6,
    numReviews: 14,
    weight: 0.24, // kg
    dimensions: {
      length: 18,
      width: 13,
      height: 10,
      unit: 'cm'
    }
  },
  {
    name: 'Safety Steel Toe Work Boots',
    category: 'Foot Protection',
    priority: 'high',
    description: 'Oil-resistant steel toe work boots with slip-resistant sole',
    features: [
      'Steel toe cap protection',
      'Oil and slip resistant sole',
      'Water resistant upper',
      'Shock absorbing heel'
    ],
    specifications: {
      'Material': 'Leather upper, rubber sole',
      'Safety Rating': 'ASTM F2413-18',
      'Size Range': '38-46 EU'
    },
    price: 3500, // KES
    bulkPricing: [
      { quantity: 5, price: 3300 },
      { quantity: 20, price: 3100 }
    ],
    countInStock: 100,
    images: ['/images/safety-boots.jpg'],
    certifications: ['ASTM F2413-18', 'CE EN ISO 20345'],
    brand: 'Caterpillar',
    manufacturer: 'Caterpillar',
    rating: 4.5,
    numReviews: 22,
    weight: 1.2, // kg
    dimensions: {
      length: 32,
      width: 20,
      height: 12,
      unit: 'cm'
    }
  },
  {
    name: 'Disposable Coveralls (Pack of 5)',
    category: 'Disposable',
    priority: 'high',
    description: 'Protective disposable coveralls with hood for general purpose use',
    features: [
      'Full body protection',
      'Elasticated hood, wrists and ankles',
      'Front zipper closure',
      'Breathable material'
    ],
    specifications: {
      'Material': 'SMS Polypropylene',
      'Size': 'XL',
      'Color': 'White',
      'Count': '5 coveralls/pack'
    },
    price: 1200, // KES
    bulkPricing: [
      { quantity: 10, price: 1100 },
      { quantity: 50, price: 1000 }
    ],
    countInStock: 250,
    images: ['/images/coveralls.jpg'],
    certifications: ['CE Category I', 'EN ISO 13688'],
    brand: 'DuPont',
    manufacturer: 'DuPont',
    rating: 4.3,
    numReviews: 15,
    weight: 0.6, // kg
    dimensions: {
      length: 30,
      width: 25,
      height: 5,
      unit: 'cm'
    }
  },
  {
    name: 'Chemical Resistant Suit',
    category: 'Chemical Suits',
    priority: 'high',
    description: 'Full body chemical resistant suit for protection against hazardous chemicals',
    features: [
      'Chemical splash protection',
      'Taped seams for extra protection',
      'Elasticated hood, wrists and ankles',
      'Double zipper with storm flap'
    ],
    specifications: {
      'Material': 'Tychem',
      'Size': 'XXL',
      'Color': 'Yellow',
      'Protection Level': 'Type 3/4/5/6'
    },
    price: 5500, // KES
    bulkPricing: [
      { quantity: 5, price: 5200 },
      { quantity: 20, price: 4900 }
    ],
    countInStock: 80,
    images: ['/images/chemical-suit.jpg'],
    certifications: ['CE EN 14605', 'EN 13982', 'EN 13034'],
    brand: 'DuPont',
    manufacturer: 'DuPont',
    rating: 4.9,
    numReviews: 10,
    weight: 0.8, // kg
    dimensions: {
      length: 35,
      width: 28,
      height: 8,
      unit: 'cm'
    }
  },
  {
    name: '6kg ABC Dry Powder Fire Extinguisher',
    category: 'Fire Protection',
    priority: 'high',
    description: 'Multi-purpose ABC dry powder fire extinguisher for Class A, B and C fires',
    features: [
      'Suitable for Class A, B and C fires',
      'Easy to use pressure gauge',
      'Includes wall bracket',
      '5-year warranty'
    ],
    specifications: {
      'Capacity': '6kg',
      'Fire Rating': '27A 183B C',
      'Discharge Time': '~15 seconds',
      'Range': '4-6 meters'
    },
    price: 3800, // KES
    bulkPricing: [
      { quantity: 5, price: 3600 },
      { quantity: 20, price: 3400 }
    ],
    countInStock: 120,
    images: ['/images/fire-extinguisher.jpg'],
    certifications: ['KEBS', 'EN3', 'CE'],
    brand: 'FireShield',
    manufacturer: 'FireShield',
    rating: 4.7,
    numReviews: 8,
    weight: 9.5, // kg
    dimensions: {
      length: 23,
      width: 16,
      height: 53,
      unit: 'cm'
    }
  },
  {
    name: 'Chemical Spill Kit (30L)',
    category: 'Environment & Spill Protection',
    priority: 'high',
    description: 'Complete kit for containing and cleaning up chemical spills up to 30 liters',
    features: [
      '30L absorption capacity',
      'Chemical resistant pads and socks',
      'Personal protection equipment included',
      'Portable carry bag'
    ],
    specifications: {
      'Absorption Capacity': '30L',
      'Contents': 'Pads, socks, gloves, goggles, disposal bags',
      'Suitable for': 'Acids, bases, solvents, oils'
    },
    price: 8500, // KES
    bulkPricing: [
      { quantity: 3, price: 8000 },
      { quantity: 10, price: 7500 }
    ],
    countInStock: 50,
    images: ['/images/spill-kit.jpg'],
    certifications: ['ISO 9001:2015'],
    brand: 'SpillTech',
    manufacturer: 'SpillTech',
    rating: 4.8,
    numReviews: 6,
    weight: 5.5, // kg
    dimensions: {
      length: 60,
      width: 40,
      height: 30,
      unit: 'cm'
    }
  },
  {
    name: 'Full Face Shield',
    category: 'Face Protection',
    priority: 'secondary',
    description: 'Clear polycarbonate face shield for protection against splashes and impacts',
    features: [
      'Full face coverage',
      'Anti-fog treatment',
      'Adjustable headband',
      'Flip-up design'
    ],
    specifications: {
      'Material': 'Polycarbonate visor, ABS frame',
      'Standards': 'ANSI Z87.1',
      'Weight': '320g'
    },
    price: 950, // KES
    bulkPricing: [
      { quantity: 10, price: 900 },
      { quantity: 50, price: 850 }
    ],
    countInStock: 180,
    images: ['/images/face-shield.jpg'],
    certifications: ['ANSI Z87.1', 'CE EN166'],
    brand: 'Uvex',
    manufacturer: 'Uvex',
    rating: 4.4,
    numReviews: 12,
    weight: 0.32, // kg
    dimensions: {
      length: 25,
      width: 20,
      height: 8,
      unit: 'cm'
    }
  }
];

module.exports = products;
