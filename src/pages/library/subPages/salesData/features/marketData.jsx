import React from "react";
import { IoTrendingUp } from "react-icons/io5";
import { GoPeople } from "react-icons/go";
import trendchart from "../../../../../assests/icons/trendchart.svg";
import badge from "../../../../../assests/icons/badge.svg";

const MarketData = () => {
  const dataCards = [
    {
      id: 1,
      title: "Market Share",
      subtitle: "Historical",
      icon: <IoTrendingUp className="text-white" />,
    },
    {
      id: 2,
      title: "Sales Volume",
      subtitle: "Annual Data",
      icon: <img src={badge} alt="badge" className="text-white" />,
    },
    {
      id: 3,
      title: "Consumer Trends",
      subtitle: "Real-time",
      icon: <img src={trendchart} alt="trendchart" className="text-white" />,
    },
    {
      id: 4,
      title: "Regional Analysis",
      subtitle: "State Level",
      icon: <GoPeople className="text-white" />,
    },
  ];

  return (
    <section className="bg-[#EAEAEA3D] p-8 md:p-16 pt-0">
      <div className="rounded-lg my-8 overflow-hidden max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-semibold mb-4 text-primary">
            Comprehensive Market Data
          </h2>
          <p className="text-secondary text-lg max-w-4xl mx-auto">
            Tracking historical market share, annual sales volume, real-time
            consumer trends, and detailed regional analysis down to the state
            level.
          </p>
        </div>

        {/* Data Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pb-4">
          {dataCards.map((card) => (
            <div
              key={card.id}
              className="border border-primary rounded-2xl p-6 flex flex-col gap-2 shadow-md"
            >
              <div className="bg-[#031F42] rounded-full w-10 h-10 flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h3 className="text-lg font-semibold text-primary">
                {card.title}
              </h3>
              <p className="text-secondary text-md mt-1">{card.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketData;
