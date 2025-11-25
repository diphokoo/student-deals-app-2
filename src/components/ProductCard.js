import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="aspect-w-16 aspect-h-9 bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-dark mb-2">{product.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-primary-start font-bold text-lg">{product.price}</span>
          <button className="bg-gradient-to-r from-primary-start to-primary-end text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
            View Deal
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;