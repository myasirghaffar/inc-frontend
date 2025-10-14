import React from "react";
import { HiChevronRight } from "react-icons/hi2";
import SWOTCard from "./SWOTCard";

const SWOTSection = ({ 
  title, 
  headerIcon, 
  headerBgColor, 
  headerIconColor, 
  borderColor,
  cards 
}) => {
  return (
    <div 
      className="rounded-xl p-4 sm:p-6"
      style={{ 
          backgroundColor: headerBgColor,
          border: `0.83px solid ${borderColor}`,
        }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div 
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: headerIconColor }}
          >
            {headerIcon}
          </div>
          <h2 
            className="text-base sm:text-[1.25rem] font-semibold"
            style={{ color: headerIconColor }}
          >
            {title}
          </h2>
        </div>
        <HiChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-black bg-white rounded-full p-1 flex-shrink-0" />
      </div>

      {/* Cards */}
      <div className="space-y-3 sm:space-y-4">
        {cards.map((card, index) => (
          <SWOTCard
            key={index}
            icon={card.icon}
            title={card.title}
            description={card.description}
            label={card.label}
            borderColor={borderColor}
          />
        ))}
      </div>
    </div>
  );
};

export default SWOTSection;
