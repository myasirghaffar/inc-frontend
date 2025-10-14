import React from "react";
import { TbChecks } from "react-icons/tb";
import ambassadorLab2 from "../../../assests/images/ambassador-lab2.png"; // Replace with actual image path
import xYellow from "../../../assests/images/x-yellow.png"; // Replace with actual image path

const points = [
  "Unique Knowledge and Experience",
  "Advancement Opportunities",
  "Program Engagement",
];

const BecomeAnAmb = () => (
  <div className="relative flex flex-col md:flex-row items-center justify-between bg-white p-8 my-16 max-w-6xl mx-auto gap-6 overflow-visible">
    {/* Left: Text */}
    <div className="flex flex-col w-full md:w-3/5 min-w-[300px]">
      <h1 className="text-2xl md:text-[40px] font-semibold text-primary mb-8 leading-tight">
      How To Become An Ambassador
      </h1>
      <p className="text-secondary font-normal text-md mb-6">
      Ambassadors will assist in recruiting new talent across all tiers of the industry, sharing their expertise and enthusiasm to inspire others. They will educate their peers about the complexities and joys of beer, helping to cultivate a workforce that speaks the language of beer.
      </p>
      <h2 className="text-2xl md:text-[22px] font-semibold text-primary mb-8 leading-tight">
      Ambassador Benefits
      </h2>
      <ul className="flex flex-col gap-3 mb-6">
        {points.map((point, idx) => (
          <li key={idx} className="flex items-start gap-3 text-secondary text-md">
            <TbChecks className="text-primary text-xl flex-shrink-0" />
            <span className="flex-1">{point}</span>
          </li>
        ))}
      </ul>
    </div>
    {/* Right: Image */}
    <div className="flex w-full md:w-2/5 min-w-[260px] rounded-lg object-fill justify-center">
      <img
        src={ambassadorLab2}
        alt="Ambassador Lab2"
        className="rounded-lg object-fill w-[350px] h-[300px] md:w-[479px] md:h-[420px]"
      />
    </div>
    {/* Decorative X PNG in bottom right */}
    <img
      src={xYellow}
      alt="decorative x"
      className="pointer-events-none select-none absolute right-4 bottom-2 w-8 h-8 opacity-90 z-0"
      aria-hidden="true"
    />
  </div>
);

export default BecomeAnAmb;
