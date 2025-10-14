import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineCog } from "react-icons/hi2";
import { FaExternalLinkAlt } from "react-icons/fa";
import Banner from "../components/banner";

// Import flag images
import flag1 from "../assests/images/flag1.svg";
import flag2 from "../assests/images/flag2.svg";
import flag3 from "../assests/images/flag3.svg";
import flag4 from "../assests/images/flag4.svg";
import flag5 from "../assests/images/flag5.svg";
import flag6 from "../assests/images/flag6.svg";
import flag7 from "../assests/images/flag7.svg";
import flag8 from "../assests/images/flag8.svg";

const Regulations = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filterOptions = [
    "All",
    "Compliance",
    "Statutes",
    "Ordinances",
    "Bylaws",
    "Mandates",
    "Directives",
    "Guidelines",
    "Policies",
    "Standards",
    "Codes",
  ];

  const stateRegulations = [
    {
      state: "Alabama",
      abbreviation: "AL",
      flag: flag1,
      description:
        "Alcohol sales are tightly regulated with restrictions on Sunday sales and strong controls over distribution and retail licensing.",
    },
    {
      state: "Alaska",
      abbreviation: "AK",
      flag: flag2,
      description:
        "Strict rules govern hours of sale and advertising, with unique area access and local option laws.",
    },
    {
      state: "Arizona",
      abbreviation: "AZ",
      flag: flag3,
      description:
        "Alcohol distribution follows the three-tier system, requiring separate licensing, and direct-to-consumer shipping is restricted.",
    },
    {
      state: "California",
      abbreviation: "CA",
      flag: flag4,
      description:
        "Home to diverse craft breweries, California enforces detailed labeling requirements, tied-house restrictions, and sustainability mandates.",
    },
    {
      state: "Colorado",
      abbreviation: "CO",
      flag: flag5,
      description:
        "Known for progressive craft beer laws, Colorado allows expanded sales in retail outlets but enforces clear limits on advertising.",
    },
    {
      state: "Florida",
      abbreviation: "FL",
      flag: flag6,
      description:
        "Florida regulates packaging sizes, distribution tiers, and promotional activities, while maintaining strict guidelines for alcohol content.",
    },
    {
      state: "Georgia",
      abbreviation: "CA",
      flag: flag7,
      description:
        "Breweries must sell through distributors, with limits on direct sales and state-level restrictions on Sunday alcohol availability.",
    },
    {
      state: "Indiana",
      abbreviation: "IN",
      flag: flag8,
      description:
        "Indiana imposes strict rules on cold beer retail sales, advertising limits, and requires permits for all distribution activities.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Banner
        tagLine="Regulations"
        title="Legislation and Regulations Shaping the U.S. Beer Industry"
        pageName="Regulations"
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Section Title */}
        <div className="text-center mb-8 lg:mb-12">
          <h2
            className="text-2xl sm:text-3xl lg:text-[40px] font-semibold text-gray-900 max-w-4xl mx-auto"
            style={{ lineHeight: "50px" }}
          >
            Understanding the Legal Framework
            <br className="hidden sm:block" /> of Beer Production
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          {/* Left Sidebar - Navigation */}
          <div className="lg:col-span-2">
            <div
              className="rounded-lg shadow-sm sticky top-8"
              style={{ backgroundColor: "#EAEAEAB0" }}
            >
              {/* Sidebar Header */}
              <div className="px-4 py-3 rounded-t-lg flex items-center justify-start whitespace-nowrap">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-[#14213D] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                      />
                    </svg>
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#14213D] lg:text-nowrap text-wrap">
                    Legislation & Regulations
                  </h3>
                </div>
              </div>

              {/* Navigation List */}
              <div className="p-4">
                <nav className="space-y-1">
                  {filterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setActiveFilter(option)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 text-[12px] font-normal transform hover:scale-[1.02] ${
                        activeFilter === option
                          ? "bg-[#14213D] text-white shadow-md"
                          : "bg-white text-[#5B6D84] hover:bg-[#14213D] hover:text-white hover:shadow-md hover:translate-x-1"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Right Content Area - State Cards */}
          <div className="lg:col-span-4">
            <div className="bg-white bg-opacity-70 rounded-lg shadow-lg p-6">
              <div className="space-y-6">
                {stateRegulations.map((state, index) => (
                  <div
                    key={state.state}
                    className="bg-white rounded-lg shadow-sm border  overflow-hidden "
                    style={{ borderColor: "rgba(3, 31, 66, 0.6)" }}
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* State Flag */}
                      <div className="flex-shrink-0 sm:w-[18rem] w-full h-48 bg-gray-100 flex items-center justify-center">
                        <img
                          src={state.flag}
                          alt={`${state.state} flag`}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* State Information */}
                      <div className="flex-1 p-6 bg-white flex flex-col justify-between">
                        <div>
                          <h3 className="text-[18px] font-semibold text-[#031F42] mb-3">
                            {state.state} - {state.abbreviation}
                          </h3>

                          <p className="text-[#5B6D84] text-[12px] font-normal leading-relaxed mb-4 max-w-md">
                            {state.description}
                          </p>
                        </div>

                        <button className="inline-flex items-center px-6 py-2 bg-[#14213D] text-white rounded-lg hover:bg-[#031F42] transition-colors text-sm font-medium self-start">
                          Visit State website
                          {/* <FaExternalLinkAlt className="w-4 h-4 ml-2" /> */}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Regulations;
