import React from "react";
import SWOTSection from "./SWOTSection";
import { swotData } from "./swotData";

const SWOTAnalysis = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white">
        <div className="max-w-[40rem] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-[2.5rem] font-semibold text-primary mb-4">
              {swotData.title}
            </h1>
            <p className="text-[1rem] text-secondary mx-auto leading-relaxed">
              {swotData.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* SWOT Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {swotData.sections.map((section, index) => (
            <SWOTSection
              key={index}
              title={section.type}
              headerIcon={section.headerIcon}
              headerBgColor={section.headerBgColor}
              headerIconColor={section.headerIconColor}
              borderColor={section.borderColor}
              cards={section.cards}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SWOTAnalysis;
