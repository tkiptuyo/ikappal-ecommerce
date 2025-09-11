import React, { useState, useEffect, useMemo } from 'react';
// import { Link } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { listProducts } from '../actions/productActions';
// import Product from '../components/product/Product';
// import Message from '../components/Message';
// import Loader from '../components/Loader';

const HomeScreenSimple = () => {
  // const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sample PPE/Safety product data as fallback
  const sampleProducts = useMemo(() => [
    {
      _id: '1',
      name: 'Safety Goggles - Anti-Fog',
      price: 45,
      image: '/images/safety-goggles.jpg',
      category: 'Eye Protection',
      countInStock: 25,
      rating: 4.7,
      numReviews: 18
    },
    {
      _id: '2',
      name: 'Nitrile Gloves (Box of 100)',
      price: 35,
      image: '/images/nitrile-gloves.jpg',
      category: 'Hand Protection',
      countInStock: 50,
      rating: 4.5,
      numReviews: 32
    },
    {
      _id: '3',
      name: 'N95 Respirator Masks (Pack of 20)',
      price: 28,
      image: '/images/n95-masks.jpg',
      category: 'Respiratory Protection',
      countInStock: 40,
      rating: 4.8,
      numReviews: 45
    },
    {
      _id: '4',
      name: 'Chemical Resistant Suit',
      price: 125,
      image: '/images/chemical-suit.jpg',
      category: 'Chemical Suits',
      countInStock: 12,
      rating: 4.6,
      numReviews: 8
    },
    {
      _id: '5',
      name: 'Steel Toe Safety Boots',
      price: 89,
      image: '/images/safety-boots.jpg',
      category: 'Foot Protection',
      countInStock: 18,
      rating: 4.4,
      numReviews: 22
    },
    {
      _id: '6',
      name: 'Disposable Lab Coats (Pack of 10)',
      price: 42,
      image: '/images/lab-coats.jpg',
      category: 'Disposables',
      countInStock: 30,
      rating: 4.3,
      numReviews: 15
    }
  ], []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('https://ikappalec-72tkhac0r-tkiprutos-projects.vercel.app/api/products');
        
        if (response.ok) {
          const data = await response.json();
          setProducts(data.products || sampleProducts);
        } else {
          throw new Error('API not available');
        }
      } catch (err) {
        console.log('Using sample data:', err.message);
        setProducts(sampleProducts);
        setError('Using sample data - API not connected');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [sampleProducts]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading IKappal products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              IKappal East Africa Limited
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Your trusted source for laboratory, industrial, and safety supplies in East Africa. 
              Professional PPE, safety equipment, and protective gear.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Shop Now
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600">Find exactly what you're looking for</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { name: 'Eye Protection', icon: '👓' },
            { name: 'Hand Protection', icon: '🧤' },
            { name: 'Respiratory Protection', icon: '😷' },
            { name: 'Chemical Suits', icon: '🥽' }
          ].map((category) => (
            <div key={category.name} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">{category.icon}</span>
              </div>
              <h3 className="font-semibold text-gray-900">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-lg text-gray-600">Discover our most popular items</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 text-4xl">🛡️</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.floor(product.rating || 4))}
                    {'☆'.repeat(5 - Math.floor(product.rating || 4))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">
                    ({product.numReviews || 0} reviews)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.097"/>
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-green-700">WhatsApp to Order</span>
                  </div>
                  <a
                    href={`https://wa.me/254710140890?text=Hello%20iKappalSafety!%20I'm%20interested%20in%20${encodeURIComponent(product.name)}.%20Please%20send%20me%20pricing%20and%20availability%20information.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                  >
                    Order Now
                  </a>
                </div>
                <div className="mt-2">
                  <span className={`text-sm ${product.countInStock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose IKappal?</h2>
            <p className="text-lg text-gray-600">We're committed to excellence in every aspect</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable delivery across East Africa with tracking</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl">✅</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
              <p className="text-gray-600">Only the best products from trusted suppliers worldwide</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-2xl">💬</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock customer support for all your needs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreenSimple;
