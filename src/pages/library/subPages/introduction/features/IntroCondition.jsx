import React from "react";
import DetailImage from "../../../../../assests/images/libraryintroDetail.png";
import RadioIcon from "../../../../../assests/images/radioIcon.png";

function IntroCondition() {
  const complianceItems = [
    "Compliance",
    "Ordinances",
    "Mandates",
    "Guidelines",
    "Standards",
  ];

  const regulationItems = [
    "Statutes",
    "Bylaws",
    "Directives",
    "Policies",
    "Codes",
  ];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 md:p-10 my-12 md:my-16 max-w-7xl gap-10 mx-auto rounded-xl shadow-sm">
      {/* Left Section - Image */}
      <div className="flex-1 flex justify-center w-full">
        <div className="relative w-full max-w-[400px] md:max-w-[484px] h-auto">
          <img
            src={DetailImage}
            alt="Bartender pouring beer"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </div>

      {/* Right Section - Content */}
      <div className="flex-1 w-full text-center md:text-left">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-5">
          Legislation and Regulations
        </h2>

        {/* Description */}
        <p className="text-[#5B6D84] text-sm sm:text-base mb-4 leading-relaxed">
          Understanding regulations ensures compliance, protects reputation, and
          supports sustainable growth in the beer industry.
        </p>

        {/* Sub-heading */}
        <p className="text-[#031F42] text-sm sm:text-base mb-6 leading-relaxed">
          Here are some that align with legislation and regulations:
        </p>

        {/* Two-column list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 text-left">
          {/* First Column */}
          <div className="space-y-4">
            {complianceItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <img
                  src={RadioIcon}
                  alt="Radio Icon"
                  className="w-4 h-4 shrink-0"
                />
                <span className="text-[#5B6D84] text-sm sm:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Second Column */}
          <div className="space-y-4">
            {regulationItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <img
                  src={RadioIcon}
                  alt="Radio Icon"
                  className="w-4 h-4 shrink-0"
                />
                <span className="text-[#5B6D84] text-sm sm:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Explore More Button */}
        <div className="flex justify-center md:justify-start">
          <button className="bg-[#031F42] hover:bg-[#052f70] transition-all duration-200 text-white text-sm sm:text-base font-semibold py-3 px-8 rounded-lg shadow-md">
            Explore More
          </button>
        </div>
      </div>
    </div>
  );
}

export default IntroCondition;
