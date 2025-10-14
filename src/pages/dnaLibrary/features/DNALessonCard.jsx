import React from "react";

const DNALessonCard = ({ 
  number, 
  title, 
  description, 
  cardColor, 
  badgeBgColor 
}) => {
  return (
    <div 
      className={`relative rounded-2xl shadow-lg p-8 h-full w-full max-w-md mx-auto transition-all duration-300 hover:shadow-xl hover:scale-105 ${cardColor}`}
    >
      {/* Numbered Badge - Inside the card */}
      <div 
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg mb-6 ${badgeBgColor}`}
      >
        <span className="text-white font-bold text-xl">
          {number}
        </span>
      </div>
      
      {/* Card Content */}
      <div>
        <h3 className="font-semibold text-xl text-primary mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-[#5B6D84] text-[0.9375rem] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default DNALessonCard;
