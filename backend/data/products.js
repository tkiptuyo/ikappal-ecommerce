// Import combined PPE products from JSON file
const fs = require('fs');
const path = require('path');

let products = [];

try {
  const finalDataPath = path.join(__dirname, 'final_ppe_products.json');
  const finalData = fs.readFileSync(finalDataPath, 'utf8');
  const rawProducts = JSON.parse(finalData);
  
  // Transform to match expected structure while preserving original data
  products = rawProducts.map(product => ({
    _id: product._id,
    name: product.name,
    category: product.category,
    priority: product.priority || 'high',
    description: product.description,
    price: product.price,
    countInStock: product.countInStock,
    images: product.images,
    brand: product.brand,
    rating: product.rating,
    numReviews: product.numReviews,
    source: product.source || 'Generated'
  }));
  
  console.log(`✅ Loaded ${products.length} PPE products from final comprehensive dataset`);
} catch (error) {
  console.log('❌ Combined PPE products file not found, using fallback data');
  // Fallback data if combined file is not available
  products = [
    {
      _id: '1',
      name: '3M Safety Goggles',
      category: 'Eye Protection',
      priority: 'high',
      description: 'Chemical splash and impact resistant safety goggles with anti-fog coating',
      price: 1200,
      countInStock: 200,
      images: ['/images/eye-protection-goggles.jpg'],
      brand: '3M',
      rating: 4.5,
      numReviews: 12
    },
    {
      _id: '2',
      name: 'Nitrile Examination Gloves (Box of 100)',
      category: 'Hand Protection',
      priority: 'high',
      description: 'Powder-free nitrile examination gloves for medical and laboratory use',
      price: 950,
      countInStock: 500,
      images: ['/images/nitrile-gloves.jpg'],
      brand: 'Top Glove',
      rating: 4.8,
      numReviews: 25
    },
    {
      _id: '3',
      name: '3M N95 Respirator Mask (Box of 20)',
      category: 'Respiratory Protection',
      priority: 'high',
      description: 'N95 respirator mask for protection against airborne particles',
      price: 1500,
      countInStock: 300,
      images: ['/images/n95-mask.jpg'],
      brand: '3M',
      rating: 4.7,
      numReviews: 18
    }
  ];
}

module.exports = products;
