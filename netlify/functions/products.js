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
    name: 'Nitrile Gloves (Box of 100)',
    images: ['https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'ChemGuard',
    category: 'Hand Protection',
    priority: 'high',
    description: 'Premium nitrile gloves offering excellent chemical resistance and tactile sensitivity.',
    rating: 4.0,
    numReviews: 32,
    price: 35,
    countInStock: 50,
    specifications: {
      material: '100% Nitrile',
      thickness: '0.12mm',
      length: '240mm',
      certification: 'EN 374, ASTM D6319'
    }
  },
  {
    _id: '3',
    name: 'Safety Goggles - Anti-Fog',
    images: ['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'VisionPro',
    category: 'Eye Protection',
    priority: 'high',
    description: 'Clear polycarbonate safety goggles with anti-fog coating and indirect ventilation.',
    rating: 4.0,
    numReviews: 18,
    price: 45,
    countInStock: 25,
    specifications: {
      lens: 'Polycarbonate',
      coating: 'Anti-fog, Anti-scratch',
      certification: 'ANSI Z87.1, EN 166',
      features: ['Indirect ventilation', 'Adjustable strap']
    }
  },
  {
    _id: '4',
    name: 'N95 Respirator Masks (Pack of 20)',
    images: ['https://images.unsplash.com/photo-1584634731339-252c581abfc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'BreatheSafe',
    category: 'Respiratory Protection',
    priority: 'high',
    description: 'NIOSH-approved N95 filtering facepiece respirator for protection against airborne particles.',
    rating: 4.0,
    numReviews: 45,
    price: 28,
    countInStock: 40,
    specifications: {
      filtration: '95% of airborne particles',
      certification: 'NIOSH 42CFR84',
      features: ['Comfortable nose foam', 'Adjustable nose clip'],
      shelf_life: '5 years'
    }
  },
  {
    _id: '5',
    name: 'Steel Toe Safety Boots',
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'SteelGuard',
    category: 'Foot Protection',
    priority: 'high',
    description: 'Durable leather safety boots with steel toe cap and slip-resistant sole.',
    rating: 4.0,
    numReviews: 22,
    price: 89,
    countInStock: 18,
    specifications: {
      material: 'Full grain leather',
      toe_protection: 'Steel toe cap',
      sole: 'Slip-resistant rubber',
      certification: 'ASTM F2413, EN ISO 20345'
    }
  },
  {
    _id: '6',
    name: 'Chemical Resistant Suit',
    images: ['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'ChemShield',
    category: 'Body Protection',
    priority: 'high',
    description: 'Full-body chemical resistant suit for hazardous material handling and chemical spill response.',
    rating: 4.0,
    numReviews: 8,
    price: 125,
    countInStock: 12,
    specifications: {
      material: 'Tyvek with chemical barrier',
      protection: 'Chemical splash and particulates',
      certification: 'EN 14126, ASTM F1670',
      features: ['Sealed seams', 'Elastic wrists and ankles']
    }
  },
  {
    _id: '7',
    name: 'Disposable Lab Coats (Pack of 10)',
    images: ['https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    brand: 'LabSafe',
    category: 'Body Protection',
    priority: 'medium',
    description: 'Disposable polypropylene lab coats with snap front closure and elastic wrists.',
    rating: 4.0,
    numReviews: 15,
    price: 42,
    countInStock: 30,
    specifications: {
      material: 'Polypropylene',
      closure: 'Snap front',
      features: ['Elastic wrists', 'Three pockets'],
      sizes: ['S', 'M', 'L', 'XL']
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
      const { queryStringParameters } = event;
      let filteredProducts = [...products];

      // Filter by keyword
      if (queryStringParameters?.keyword) {
        const keyword = queryStringParameters.keyword.toLowerCase();
        filteredProducts = filteredProducts.filter(product =>
          product.name.toLowerCase().includes(keyword) ||
          product.description.toLowerCase().includes(keyword) ||
          product.brand.toLowerCase().includes(keyword) ||
          product.category.toLowerCase().includes(keyword)
        );
      }

      // Filter by category
      if (queryStringParameters?.category) {
        const category = decodeURIComponent(queryStringParameters.category);
        filteredProducts = filteredProducts.filter(product =>
          product.category.toLowerCase() === category.toLowerCase()
        );
      }

      // Filter by priority
      if (queryStringParameters?.priority) {
        filteredProducts = filteredProducts.filter(product =>
          product.priority === queryStringParameters.priority
        );
      }

      // Pagination
      const pageSize = parseInt(queryStringParameters?.pageSize) || 12;
      const page = parseInt(queryStringParameters?.page) || 1;
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;

      const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
      const totalPages = Math.ceil(filteredProducts.length / pageSize);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          products: paginatedProducts,
          page,
          pages: totalPages,
          total: filteredProducts.length
        }),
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
