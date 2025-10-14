import React from 'react';
import BookCard from './BookCard';

const BookGrid = ({ books, activeCategory }) => {
  const categoryBooks = books.filter(book => book.categoryId === activeCategory);

  return (
    <div className="w-full md:w-3/4 md:pl-6">
      {/* Grid Container - 3 columns on large screens, 2 on medium, 1 on small */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {categoryBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default BookGrid;

