import React from 'react';

const CategoryTabs = ({ activeCategory, setActiveCategory }) => {
  const categories = ['All', 'Food', 'Tech', 'Fashion', 'Books', 'Services'];

  return (
    <div className="bg-white py-6 px-4 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary-start to-primary-end text-white'
                  : 'border border-border text-gray-600 hover:border-primary-start hover:text-primary-start'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;