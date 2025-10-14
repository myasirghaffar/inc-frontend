import React from "react";

const SWOTCard = ({ icon, title, description, label, borderColor }) => {
  return (
    <div 
      className="bg-[#FFFFFFC7] rounded-lg p-3 sm:p-4 mb-4 flex flex-col sm:flex-row items-start justify-between min-h-[6rem] sm:h-24"
      // style={{
      //   border: `2px solid ${borderColor}`,
      // }}
    >
      <div className="flex items-start space-x-2 sm:space-x-3 flex-1 h-full w-full sm:w-auto">
        <div className="flex-shrink-0 mt-1">
          {icon}
        </div>
        <div className="flex-1 h-full flex flex-col justify-between min-w-0">
          <div className="w-full">
            <h3 className="font-semibold text-primary text-xs sm:text-[0.8125rem] mb-1 break-words">
              {title}
            </h3>
            <p className="text-[0.6875rem] sm:text-xs text-secondary leading-relaxed line-clamp-2 break-words">
              {description}
            </p>
          </div>
        </div>
      </div>
      <div className="flex-shrink-0 mt-2 sm:mt-0 sm:ml-4 flex items-start self-start sm:self-auto">
        <span className="bg-white text-secondary text-[0.625rem] sm:text-[0.6875rem] px-2 py-1 rounded-md whitespace-nowrap">
          {label}
        </span>
      </div>
    </div>
  );
};

export default SWOTCard;
