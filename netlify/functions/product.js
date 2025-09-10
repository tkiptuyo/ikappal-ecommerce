const products = [
  {
    _id: '1',
    name: 'Safety Helmet - Hard Hat with Chin Strap',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'ProSafe',
    category: 'Head Protection',
    priority: 'high',
    description: 'High-impact ABS safety helmet with adjustable suspension and chin strap. Meets ANSI Z89.1 standards.',
    rating: 4.8,
    numReviews: 124,
    price: 2500,
    countInStock: 50,
    specifications: {
      material: 'ABS Plastic',
      weight: '350g',
      certification: 'ANSI Z89.1, CSA Z94.1',
      colors: ['White', 'Yellow', 'Blue', 'Red']
    }
  },
  {
    _id: '2',
    name: 'Nitrile Gloves - Chemical Resistant',
    images: ['https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'ChemGuard',
    category: 'Hand Protection',
    priority: 'high',
    description: 'Premium nitrile gloves offering excellent chemical resistance and tactile sensitivity.',
    rating: 4.6,
    numReviews: 89,
    price: 1200,
    countInStock: 200,
    specifications: {
      material: '100% Nitrile',
      thickness: '0.12mm',
      length: '240mm',
      certification: 'EN 374, ASTM D6319'
    }
  },
  {
    _id: '3',
    name: 'Safety Goggles - Anti-Fog Protection',
    images: ['https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'VisionPro',
    category: 'Eye Protection',
    priority: 'high',
    description: 'Clear polycarbonate safety goggles with anti-fog coating and indirect ventilation.',
    rating: 4.7,
    numReviews: 156,
    price: 1800,
    countInStock: 75,
    specifications: {
      lens: 'Polycarbonate',
      coating: 'Anti-fog, Anti-scratch',
      certification: 'ANSI Z87.1, EN 166',
      features: ['Indirect ventilation', 'Adjustable strap']
    }
  },
  {
    _id: '4',
    name: 'N95 Respirator Mask - NIOSH Approved',
    images: ['https://images.unsplash.com/photo-1584634731339-252c581abfc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'BreatheSafe',
    category: 'Respiratory Protection',
    priority: 'high',
    description: 'NIOSH-approved N95 filtering facepiece respirator for protection against airborne particles.',
    rating: 4.9,
    numReviews: 203,
    price: 150,
    countInStock: 500,
    specifications: {
      filtration: '95% of airborne particles',
      certification: 'NIOSH 42CFR84',
      features: ['Comfortable nose foam', 'Adjustable nose clip'],
      shelf_life: '5 years'
    }
  },
  {
    _id: '5',
    name: 'Safety Boots - Steel Toe Cap',
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'SteelGuard',
    category: 'Foot Protection',
    priority: 'high',
    description: 'Durable leather safety boots with steel toe cap and slip-resistant sole.',
    rating: 4.5,
    numReviews: 178,
    price: 8500,
    countInStock: 30,
    specifications: {
      material: 'Full grain leather',
      toe_protection: 'Steel toe cap',
      sole: 'Slip-resistant rubber',
      certification: 'ASTM F2413, EN ISO 20345'
    }
  },
  {
    _id: '6',
    name: 'High-Visibility Safety Vest',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'VisAlert',
    category: 'Body Protection',
    priority: 'high',
    description: 'Class 2 high-visibility safety vest with reflective tape for enhanced visibility.',
    rating: 4.4,
    numReviews: 92,
    price: 1500,
    countInStock: 100,
    specifications: {
      class: 'Class 2',
      material: '100% Polyester mesh',
      reflective_tape: '2-inch silver reflective tape',
      certification: 'ANSI/ISEA 107'
    }
  },
  {
    _id: '7',
    name: 'Ear Plugs - Noise Reduction',
    images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'QuietZone',
    category: 'Hearing Protection',
    priority: 'medium',
    description: 'Foam ear plugs providing excellent noise reduction for industrial environments.',
    rating: 4.3,
    numReviews: 67,
    price: 50,
    countInStock: 1000,
    specifications: {
      nrr: '33 dB',
      material: 'Slow-recovery foam',
      certification: 'ANSI S3.19',
      packaging: 'Individually wrapped pairs'
    }
  },
  {
    _id: '8',
    name: 'Safety Harness - Full Body',
    images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'FallStop',
    category: 'Fall Protection',
    priority: 'high',
    description: 'Full body safety harness with dorsal and frontal D-rings for fall protection.',
    rating: 4.8,
    numReviews: 145,
    price: 12500,
    countInStock: 25,
    specifications: {
      capacity: '140 kg',
      d_rings: 'Dorsal and frontal',
      material: 'Polyester webbing',
      certification: 'ANSI Z359.11, EN 361'
    }
  }
];

exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  if (event.httpMethod === 'GET') {
    try {
      const pathSegments = event.path.split('/');
      const productId = pathSegments[pathSegments.length - 1];

      const product = products.find(p => p._id === productId);

      if (!product) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ message: 'Product not found' }),
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(product),
      };
    } catch (error) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ message: 'Server Error', error: error.message }),
      };
    }
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ message: 'Method Not Allowed' }),
  };
};
