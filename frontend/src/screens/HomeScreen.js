import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import Product from '../components/product/Product';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { listProducts, listTopProducts } from '../actions/productActions';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { keyword, pageNumber = 1 } = useParams();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products, page, pages } = productList;

  const productTopRated = useSelector((state) => state.productTopRated);
  const {
    loading: loadingTop,
    error: errorTop,
    products: topProducts,
  } = productTopRated;

  useEffect(() => {
    try {
      dispatch(listProducts(keyword, pageNumber));
      dispatch(listTopProducts());
    } catch (error) {
      console.error('Error loading products:', error);
    }
  }, [dispatch, keyword, pageNumber]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      {!keyword && (
        <div className="relative bg-gradient-to-br from-primary via-blue-800 to-secondary text-white overflow-hidden min-h-[90vh] flex items-center">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="Safety Equipment" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-blue-900/70 to-secondary/80"></div>
          </div>
          
          {/* Interactive Animated Background Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full animate-float blur-sm"></div>
            <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full animate-float blur-sm" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full animate-float blur-sm" style={{animationDelay: '2s'}}></div>
            <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-gradient-to-br from-green-400/15 to-emerald-400/15 rounded-full animate-float blur-sm" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute bottom-1/3 left-1/2 w-12 h-12 bg-gradient-to-br from-red-400/15 to-rose-400/15 rounded-full animate-float blur-sm" style={{animationDelay: '1.5s'}}></div>
          </div>
          
          {/* Particle Effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              ></div>
            ))}
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-fade-in-up">
                <div className="space-y-6">
                  {/* NEW Badge */}
                  <div className="inline-flex items-center">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold mr-4 animate-pulse-glow">
                      NEW
                    </div>
                    <div className="bg-white/15 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-semibold border border-white/20 shadow-lg">
                      <svg className="w-5 h-5 mr-2 text-yellow-400 inline" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      East Africa's Leading Safety Equipment Supplier
                    </div>
                  </div>
                  
                  <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                    Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 animate-shimmer">Safety</span> & 
                    <br />Laboratory <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Solutions</span>
                  </h1>
                  <p className="text-xl lg:text-2xl text-gray-100 max-w-2xl leading-relaxed">
                    Specialized equipment for laboratories, industrial facilities, and safety compliance. 
                    <span className="font-bold text-yellow-300">Trusted by 500+ businesses</span> across East Africa.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      document.getElementById('products-section').scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }}
                    className="btn-enhanced inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:from-yellow-500 hover:to-orange-600 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl group"
                  >
                    <svg className="w-5 h-5 mr-2 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Shop Now
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                  <Link
                    to="/about"
                    className="btn-enhanced inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg group"
                  >
                    <svg className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Learn More
                  </Link>
                </div>
                <div className="flex items-center space-x-8 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>500+ Products</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></div>
                    <span>24/7 Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-secondary-light rounded-full animate-pulse"></div>
                    <span>Fast Delivery</span>
                  </div>
                </div>
              </div>
              <div className="relative animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                <div className="relative glass-morphism rounded-3xl p-8 shadow-2xl border border-white/20 card-hover">
                  <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-secondary to-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-xl animate-pulse-glow rotate-12">
                    NEW
                  </div>
                  
                  {/* Hero Product Image */}
                  <div className="relative overflow-hidden rounded-2xl mb-6">
                    <img
                      src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      alt="Premium Safety Equipment"
                      className="w-full h-80 object-cover transform hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/800x400/002f6c/FFFFFF?text=Premium+Safety+Equipment';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-bold text-gray-900 text-sm">Premium PPE Collection</h3>
                            <p className="text-xs text-gray-600">ISO 9001:2015 Certified</p>
                          </div>
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-white/10 rounded-xl">
                      <div className="text-2xl font-bold text-yellow-400">500+</div>
                      <div className="text-xs text-gray-300">Products</div>
                    </div>
                    <div className="text-center p-3 bg-white/10 rounded-xl">
                      <div className="text-2xl font-bold text-green-400">24/7</div>
                      <div className="text-xs text-gray-300">Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Categories */}
        {!keyword && (
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover our comprehensive range of safety and laboratory equipment
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
              {[
                { name: 'Eye Protection', icon: '👓', color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50', iconBg: 'bg-blue-100' },
                { name: 'Hand Protection', icon: '🧤', color: 'from-red-500 to-red-600', bgColor: 'bg-red-50', iconBg: 'bg-red-100' },
                { name: 'Respiratory Protection', icon: '😷', color: 'from-green-500 to-green-600', bgColor: 'bg-green-50', iconBg: 'bg-green-100' },
                { name: 'Head Protection', icon: '⛑️', color: 'from-yellow-500 to-yellow-600', bgColor: 'bg-yellow-50', iconBg: 'bg-yellow-100' },
                { name: 'Hearing Protection', icon: '🎧', color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-50', iconBg: 'bg-purple-100' },
                { name: 'Foot Protection', icon: '👢', color: 'from-indigo-500 to-indigo-600', bgColor: 'bg-indigo-50', iconBg: 'bg-indigo-100' },
                { name: 'Body Protection', icon: '🦺', color: 'from-orange-500 to-orange-600', bgColor: 'bg-orange-50', iconBg: 'bg-orange-100' },
                { name: 'Fall Protection', icon: '🪢', color: 'from-teal-500 to-teal-600', bgColor: 'bg-teal-50', iconBg: 'bg-teal-100' }
              ].map((category) => (
                <Link
                  key={category.name}
                  to={`/category/${category.name}/high`}
                  className={`group relative ${category.bgColor} rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-white/50`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-15 rounded-3xl transition-all duration-500`}></div>
                  <div className="relative text-center">
                    <div className={`w-16 h-16 ${category.iconBg} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-all duration-500 shadow-md`}>
                      <span className="text-2xl transform group-hover:scale-125 transition-transform duration-300">
                        {category.icon}
                      </span>
                    </div>
                    <h3 className="font-bold text-xs text-gray-800 group-hover:text-gray-900 transition-colors duration-300 leading-tight">
                      {category.name}
                    </h3>
                    <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-xs text-gray-600 font-medium">Explore →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Top Rated Products */}
        {!keyword && (
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Top Rated Products</h2>
              <p className="text-xl text-gray-600">Our customers' favorite safety equipment</p>
            </div>
            {loadingTop ? (
              <div className="flex justify-center py-12">
                <Loader />
              </div>
            ) : errorTop ? (
              <Message variant="danger">{errorTop}</Message>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {topProducts.map((product) => (
                  <Product key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Latest Products / Search Results */}
        <div className="mb-16" id="products-section">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {keyword ? 'Search Results' : 'Latest Products'}
            </h2>
            {keyword && (
              <p className="text-xl text-gray-600">
                Found {products.length} products for "{keyword}"
              </p>
            )}
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          ) : error ? (
            <Message variant="danger">{error}</Message>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or browse our categories</p>
              <Link
                to="/"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Product key={product._id} product={product} />
                ))}
              </div>
              
              {/* Enhanced Pagination */}
              {pages > 1 && (
                <div className="flex justify-center mt-12">
                  <div className="flex items-center space-x-2">
                    {page > 1 && (
                      <Link
                        to={keyword ? `/search/${keyword}/page/${page - 1}` : `/page/${page - 1}`}
                        className="flex items-center px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Previous
                      </Link>
                    )}
                    
                    {[...Array(pages).keys()].map((x) => (
                      <Link
                        key={x + 1}
                        to={keyword ? `/search/${keyword}/page/${x + 1}` : `/page/${x + 1}`}
                        className={`px-4 py-2 text-sm font-medium border rounded-lg transition-colors ${
                          x + 1 === page
                            ? 'bg-primary text-white border-primary'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {x + 1}
                      </Link>
                    ))}
                    
                    {page < pages && (
                      <Link
                        to={keyword ? `/search/${keyword}/page/${page + 1}` : `/page/${page + 1}`}
                        className="flex items-center px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-700"
                      >
                        Next
                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Enhanced B2B Features Section */}
        {!keyword && (
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 lg:p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose IKappal?</h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Trusted by 500+ businesses across East Africa for reliable safety solutions
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary to-secondary-dark rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Bulk Ordering</h3>
                <p className="text-gray-300 leading-relaxed">
                  Special discounts on bulk orders with streamlined fulfillment for businesses. 
                  Volume pricing available for orders over 100 units.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-light to-primary rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Subscription Orders</h3>
                <p className="text-gray-300 leading-relaxed">
                  Set up recurring deliveries for your essential supplies with flexible scheduling. 
                  Never run out of critical safety equipment again.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary-light to-secondary rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Custom Quotes</h3>
                <p className="text-gray-300 leading-relaxed">
                  Request personalized quotes tailored to your specific business requirements. 
                  Our experts will help you find the perfect solution.
                </p>
              </div>
            </div>
            <div className="text-center mt-12">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105"
              >
                Get Started Today
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
