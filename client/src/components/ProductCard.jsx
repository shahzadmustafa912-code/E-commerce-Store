import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  const { 
    id, 
    title, 
    description, 
    price, 
    originalPrice, 
    discountPercentage, 
    category, 
    image, 
    rating, 
    stock 
  } = product;

  const getStockStatus = () => {
    if (stock <= 0) return { class: 'text-red-500', text: 'Out of Stock', icon: 'fas fa-times-circle' };
    if (stock < 10) return { class: 'text-yellow-500', text: 'Low Stock', icon: 'fas fa-exclamation-circle' };
    return { class: 'text-green-500', text: 'In Stock', icon: 'fas fa-check-circle' };
  };

  const stockStatus = getStockStatus();

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fas fa-star text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-yellow-400" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-gray-300" />);
    }

    return stars;
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl flex flex-col h-full"
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Link to={`/product/${id}`} className="block flex-1 flex flex-col">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={image}
            alt={title}
            className="object-cover w-full h-full transform transition-transform duration-300 hover:scale-110"
          />
          {discountPercentage > 0 && (
            <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-sm font-semibold">
              -{discountPercentage}%
            </div>
          )}
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <div className="mb-2">
            {category && (
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {typeof category === 'string' ? category : category.name || 'Uncategorized'}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
            {title}
          </h3>
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {renderStars()}
              {rating && (
                <span className="ml-1 text-sm text-gray-600">
                  {rating.toFixed(1)}
                </span>
              )}
            </div>
          </div>
          <div className="mt-auto">
            <div className="flex items-center justify-between mb-3">
              <div className="flex flex-col">
                <span className="text-primary font-bold text-xl">
                  ${price.toFixed(2)}
                </span>
                {originalPrice > price && (
                  <span className="text-text-secondary line-through text-sm">
                    ${originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <div className={`text-sm ${stockStatus.class}`}>
                <i className={`${stockStatus.icon} mr-1`}></i>
                {stockStatus.text}
              </div>
            </div>
          </div>
        </div>
      </Link>
      <div className="p-4 border-t border-gray-100">
        <button
          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg"
          onClick={(e) => {
            e.preventDefault();
            // Add to cart logic here
          }}
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;