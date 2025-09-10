import React from 'react';
import { Link } from 'react-router-dom';
import Rating from './Rating';

const Product = ({ product }) => {
  return (
    <div className="group product-card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-gray-100 card-hover animate-bounce-in">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product._id}`}>
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300/002f6c/FFFFFF?text=Product+Image';
            }}
          />
        </Link>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-secondary to-secondary-dark text-white shadow-lg animate-glow-pulse">
            {product.priority}
          </span>
        </div>
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
          <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
            <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <div className="glass-morphism rounded-xl p-3">
            <div className="flex items-center justify-between text-white">
              <span className="text-xs font-medium">Quick View</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
            {product.brand}
          </span>
        </div>
        
        <Link to={`/product/${product._id}`}>
          <h2 className="text-lg font-bold text-gray-900 mb-3 hover:text-secondary transition-colors duration-200 line-clamp-2 group-hover:text-secondary">
            {product.name}
          </h2>
        </Link>
        
        <div className="flex items-center mb-4">
          <Rating value={product.rating} text={`${product.numReviews} reviews`} />
        </div>
        
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-2xl font-bold text-gray-900 gradient-text">KES {product.price.toLocaleString()}</p>
            <p className="text-sm text-gray-500">Inclusive of VAT</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-600 font-medium">In Stock</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <Link 
            to={`/product/${product._id}`}
            className="btn-enhanced block w-full py-3 px-4 bg-gradient-to-r from-primary to-primary-dark text-white text-center font-semibold rounded-xl hover:from-primary-dark hover:to-secondary transition-all duration-300 transform hover:scale-105 shadow-lg text-shadow"
          >
            <div className="flex items-center justify-center space-x-2">
              <span>View Details</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
          <button className="btn-enhanced w-full py-2 px-4 border-2 border-gray-200 text-gray-700 text-center font-medium rounded-xl hover:border-secondary hover:text-secondary hover:bg-secondary/5 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center justify-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>Quick Quote</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
