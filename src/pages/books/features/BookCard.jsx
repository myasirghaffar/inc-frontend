import React from 'react';

const BookCard = ({ book }) => {
  return (
    <div className="rounded-lg p-2 md:p-4">
      <img 
        src={book.image} 
        alt={book.title || "Book"}
        className="w-full max-w-full md:max-w-xs mb-3 md:mb-4 rounded-lg mx-auto"
      />
    </div>
  );
};

export default BookCard;