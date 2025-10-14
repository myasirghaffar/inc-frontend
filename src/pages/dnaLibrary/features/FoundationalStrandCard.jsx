import React from "react";

const FoundationalStrandCard = ({ 
  icon: IconComponent,
  title, 
  subtitle, 
  description, 
  iconBgColor, 
  borderColor 
}) => {
  return (
    <div 
      className="bg-white rounded-xl p-6 h-full"
      style={{
        borderTop: '0.3px solid #031F42',
        borderRight: '0.3px solid #031F42',
        borderBottom: '5px solid #031F42',
        borderLeft: '0.3px solid #031F42',
        boxShadow: '4px 4px 40px 0px rgba(43, 43, 43, 0.05)'
      }}
    >
      {/* Icon */}
      <div 
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: iconBgColor }}
      >
        <IconComponent className="w-6 h-6 text-white" />
      </div>
      
      {/* Content */}
      <div>
        <h3 className="font-bold text-xl text-gray-800 mb-2">
          {title}
        </h3>
        <h4 className="font-semibold text-lg text-gray-700 mb-3">
          {subtitle}
        </h4>
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FoundationalStrandCard;