import React, { useState } from "react";
import { IoSearch, IoChevronDown, IoBookOutline } from "react-icons/io5";
import { BiFilterAlt } from "react-icons/bi";
import {
  beerIcon,
  ipaIcon,
  notepadIcon,
  coldChainIcon,
  glassVineIcon,
  threeTireIcon,
  berralIcon,
  planoGramIcon,
  glass2Icon,
} from "../../../../../assests/icons/icons";

const categories = [
  "Brewing",
  "Beer Styles",
  "Associations",
  "Compliance",
  "Supply Chain",
  "Sales",
  "Marketing",
  "Human Resources",
  "Serving Ware",
  "Industry Structure",
  "Industry Ratios",
  "Retail Layouts",
  "Evolving Terminologies",
];

const iconMap = {
  Brewing: (
    <img src={beerIcon} alt="Brewing" className="w-5 h-5 object-contain" />
  ), // flask
  "Beer Styles": (
    <img src={ipaIcon} alt="Beer Styles" className="w-5 h-5 object-contain" />
  ), // beer
  Associations: (
    <img src={beerIcon} alt="Associations" className="w-5 h-5 object-contain" />
  ), // people
  Compliance: (
    <img
      src={notepadIcon}
      alt="Compliance"
      className="w-5 h-5 object-contain"
    />
  ), // checkmark
  "Supply Chain": (
    <img
      src={coldChainIcon}
      alt="Supply Chain"
      className="w-5 h-5 object-contain"
    />
  ), // cube
  //   'Sales': <img src={cartIcon} alt="Sales" className="w-5 h-5 object-contain" />, // cart
  //   'Marketing': <img src={trendingUpIcon} alt="Marketing" className="w-5 h-5 object-contain" />, // trending up
  //   'Human Resources': <img src={personIcon} alt="Human Resources" className="w-5 h-5 object-contain" />, // person
  "Serving Ware": (
    <img
      src={glassVineIcon}
      alt="Serving Ware"
      className="w-5 h-5 object-contain"
    />
  ), // wine
  "Industry Structure": (
    <img
      src={threeTireIcon}
      alt="Industry Structure"
      className="w-5 h-5 object-contain"
    />
  ), // layers
  "Industry Ratios": (
    <img
      src={berralIcon}
      alt="Industry Ratios"
      className="w-5 h-5 object-contain"
    />
  ), // bar chart
  "Retail Layouts": (
    <img
      src={planoGramIcon}
      alt="Retail Layouts"
      className="w-5 h-5 object-contain"
    />
  ), // grid
  "Evolving Terminologies": (
    <img
      src={glass2Icon}
      alt="Evolving Terminologies"
      className="w-5 h-5 object-contain"
    />
  ), // book
};

const terminologyData = [
  {
    term: "Attenuation",
    category: "Brewing",
    desc: "The degree to which yeast consumes sugars during fermentation, expressed as a percentage.",
  },
  {
    term: "IBU",
    category: "Brewing",
    desc: "International Bitterness Units – a scale measuring the bitterness of beer from hop compounds.",
  },
  {
    term: "IPA",
    category: "Beer Styles",
    desc: "India Pale Ale – a hoppy beer style characterized by floral, fruity, citrus-like, piney or resinous hop flavors.",
  },
  {
    term: "TTB",
    category: "Compliance",
    desc: "Alcohol and Tobacco Tax and Trade Bureau – federal agency regulating alcoholic beverages.",
  },
  {
    term: "Cold Chain",
    category: "Supply Chain",
    desc: "Temperature-controlled supply chain ensuring beer quality from brewery to consumer.",
  },
  {
    term: "Craft Beer",
    category: "Beer Styles",
    desc: "Beer produced by small, independent, and traditional breweries emphasizing quality and innovation.",
  },
  {
    term: "Growler",
    category: "Serving Ware",
    desc: "A glass, ceramic, or stainless steel container used to transport draft beer for off-premise consumption.",
  },
  {
    term: "3-Tier System",
    category: "Industry Structure",
    desc: "The legal framework requiring separation between beer producers, distributors, and retailers.",
  },
  {
    term: "Barrel",
    category: "Industry Ratios",
    desc: "A unit of measurement equal to 31 gallons in the US beer industry.",
  },
  {
    term: "Planogram",
    category: "Retail Layouts",
    desc: "Visual diagram showing how products should be placed on retail shelves.",
  },
  {
    term: "Hard Seltzer",
    category: "Evolving Terminologies",
    desc: "Alcoholic beverage made from fermented sugar with added flavoring.",
  },
  {
    term: "Brewers Association",
    category: "Associations",
    desc: "Trade association representing small and independent American craft brewers.",
  },
];

const FunctionalCategories = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredData = terminologyData.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col items-center justify-center bg-[#EAEAEA3D]">
      <div className="py-16 px-4 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl md:text-[40px] font-semibold text-primary text-center mb-6">
          Explore 13 Functional Categories
        </h2>
        <p className="text-secondary text-center mb-16 max-w-2xl mx-auto text-base md:text-lg">
          Dive deep into specialized terminology across all aspects of the beer
          industry, from brewing techniques to retail operations.
        </p>
        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3 mb-12 w-full max-w-4xl mx-auto">
          {categories.map((cat, idx) => (
            <button
              key={cat}
              className="border-[0.3px] border-l-4 border-primary rounded-lg py-2 px-4 bg-white text-primary font-normal text-xs md:text-xl hover:bg-primary hover:text-white transition shadow-md"
              onClick={() => setSelectedCategory(cat)}
              style={{
                background: selectedCategory === cat ? "#1A2C47" : "#fff",
                color: selectedCategory === cat ? "#fff" : "#1A2C47",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Search & Filter Bar */}
        <div className="w-full max-w-4xl mx-auto mb-12">
          <div
            className="flex items-center bg-white rounded-lg px-4 py-2 md:py-0 h-[56px] md:h-[56px] w-full"
            style={{ boxShadow: "0px 2px 20px 0px #0000001A" }}
          >
            <IoSearch className="text-xl text-[#5B6D84] mr-2" />
            <input
              type="text"
              placeholder="Search terms & definitions..."
              className="bg-transparent outline-none w-full text-[#5B6D84] text-base placeholder-[#5B6D84] font-normal"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: "none", boxShadow: "none" }}
            />
            <div className="relative flex-shrink-0 ml-2">
              <button
                className="flex items-center gap-2 bg-primary text-white font-medium rounded-lg px-5 py-2 h-10 md:h-10 min-w-[90px] justify-center transition focus:outline-none"
                style={{ boxShadow: "none", border: "none" }}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <BiFilterAlt className="text-lg mr-1" />
                <span className="font-medium">
                  {selectedCategory === "All" ? "All" : selectedCategory}
                </span>
                <IoChevronDown className="ml-1 text-base" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white border border-[#E3E8EF] rounded-lg shadow z-10 min-w-[180px]">
                  <button
                    className={`block w-full text-left px-4 py-2 text-primary hover:bg-primary hover:text-white transition ${
                      selectedCategory === "All" ? "bg-primary text-white" : ""
                    }`}
                    onClick={() => {
                      setSelectedCategory("All");
                      setDropdownOpen(false);
                    }}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`block w-full text-left px-4 py-2 text-primary hover:bg-primary hover:text-white transition ${
                        selectedCategory === cat ? "bg-primary text-white" : ""
                      }`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setDropdownOpen(false);
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Terminology Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full md:px-8">
          {filteredData.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border-[0.3px] border-primary shadow-md overflow-hidden flex flex-col min-h-[180px]"
            >
              {/* Card Header */}
              <div
                className="bg-primary flex items-center gap-4 px-4 py-3"
                style={{ minHeight: "64px" }}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white">
                  {iconMap[item.category] || (
                    <IoBookOutline className="text-primary" size={22} />
                  )}
                </div>
                <div className="flex flex-col justify-center gap-1">
                  <span className="text-white font-semibold text-lg leading-tight">
                    {item.term}
                  </span>
                  <span className="text-white text-md opacity-60 font-normal leading-tight">
                    {item.category}
                  </span>
                </div>
              </div>
              {/* Card Body */}
              <div className="flex-1 px-4 pb-8 py-4 flex items-start">
                <p className="text-secondary text-md font-normal leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FunctionalCategories;
