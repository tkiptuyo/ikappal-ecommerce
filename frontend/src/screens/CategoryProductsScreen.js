import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import Product from '../components/product/Product';
import Message from '../components/Message';
import Loader from '../components/Loader';
import Paginate from '../components/Paginate';
import { listProductsByCategory } from '../actions/productActions';

const CategoryProductsScreen = () => {
  const { category, priority, pageNumber = 1 } = useParams();

  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products, page, pages } = productList;

  useEffect(() => {
    dispatch(listProductsByCategory(category, priority, pageNumber));
  }, [dispatch, category, priority, pageNumber]);

  // Format the category name for display
  const formattedCategory = category.replace(/-/g, ' ');

  // Category descriptions mapping
  const categoryDescriptions = {
    'Eye Protection': 'High-quality eye protection gear including safety glasses, goggles, and face shields to protect against hazards.',
    'Hand Protection': 'Protective gloves and hand safety equipment for various industrial and laboratory applications.',
    'Respiratory Protection': 'Respirators, masks, and breathing apparatus to protect against airborne hazards and contaminants.',
    'Hearing Protection': 'Ear plugs, ear muffs, and other hearing safety devices to prevent hearing damage in noisy environments.',
    'Foot Protection': 'Safety boots, shoes, and other foot protection gear designed for workplace safety.',
    'Disposables': 'Single-use protective items including gloves, masks, coveralls, and other disposable safety gear.',
    'Chemical Suits': 'Chemical resistant clothing and full-body protection suits for handling hazardous materials.',
    'Fire Protection': 'Fire-resistant clothing, equipment, and safety gear for fire hazard environments.',
    'Laboratory Equipment': 'Precision instruments and apparatus for scientific research and laboratory applications.',
    'Scientific Instruments': 'Specialized measurement and analysis tools for scientific and industrial use.'
  };

  return (
    <>
      <div className="mb-6">
        <Link to="/" className="text-primary hover:text-primary-dark">
          <i className="fas fa-arrow-left mr-2"></i>Back to Home
        </Link>
        <h1 className="text-2xl font-semibold mt-4 mb-2">{formattedCategory}</h1>
        <p className="text-gray-600 mb-6">
          {categoryDescriptions[formattedCategory] || `Browse our selection of ${formattedCategory} products.`}
        </p>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : products.length === 0 ? (
        <Message>No products found in this category</Message>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product._id} className="mb-6">
                <Product product={product} />
              </div>
            ))}
          </div>
          <Paginate 
            pages={pages} 
            page={page} 
            category={category} 
          />
        </>
      )}
    </>
  );
};

export default CategoryProductsScreen;
