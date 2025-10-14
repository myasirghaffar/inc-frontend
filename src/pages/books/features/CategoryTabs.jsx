import React from 'react';
import { bookIcon } from '../../../assests/icons/icons';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="w-full md:w-1/4 bg-[#EAEAEAB0] rounded-lg md:h-1/2">
      {/* Books Header */}
      <div className="mb-4 md:mb-6 ml-3">
        <h2 className="text-[0.875rem] md:text-[1rem] font-semibold text-primary flex p-2 items-center mt-2 md:mt-4">
          <img src={bookIcon} alt="book" className="w-4 h-4 md:w-5 md:h-5 mr-2" />
          Books
        </h2>
      </div>

      {/* Category List */}
      <div className="space-y-2 p-2 md:p-4 pb-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`w-full text-left text-[0.75rem] md:text-[0.75rem] text-secondary px-3 md:px-4 py-2 rounded-lg transition-colors duration-200 ${
              activeCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryTabs;
