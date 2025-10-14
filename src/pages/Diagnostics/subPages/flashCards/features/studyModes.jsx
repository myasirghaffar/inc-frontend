import React from "react";
import { brainIcon, reloadIcon, awardPrimary } from "../../../../../assests/icons/icons";

const studyModes = [
  {
    icon: <img src={brainIcon} alt="Learn Mode" className="w-6 h-6 text-white" />,
    title: "Learn Mode",
    desc: "First-time review with detailed explanations",
  },
  {
    icon: <img src={reloadIcon} alt="Review Mode" className="w-6 h-6 text-white" />,
    title: "Review Mode",
    desc: "Quick review of cards you've already studied",
  },
  {
    icon: <img src={awardPrimary} alt="Test Mode" className="w-6 h-6 text-white" />,
    title: "Test Mode",
    desc: "Timed assessment without seeing answers first",
  },
];

const StudyModes = () => (
  <section className="w-full flex flex-col items-center justify-center py-12 md:py-16 bg-[#EAEAEA3D]">
    <h2 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-primary text-center mb-8 md:mb-12 px-4">Study Modes</h2>
    <div className="flex flex-wrap justify-center gap-6 md:gap-8 w-full max-w-6xl px-4">
      {studyModes.map((mode) => (
        <div
          key={mode.title}
          className="rounded-2xl overflow-hidden border border-[#C7C7C7] shadow bg-white flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] min-w-[260px] max-w-[400px]"
        >
          <div className="bg-primary flex items-center gap-3 px-4 md:px-6 py-4 md:py-5 rounded-t-2xl">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white">
              {mode.icon}
            </span>
            <span className="text-white text-[16px] md:text-lg font-semibold">{mode.title}</span>
          </div>
          <div className="px-4 md:px-6 py-5 md:py-6 flex-1 flex items-center">
            <span className="text-secondary text-[14px] md:text-md">{mode.desc}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default StudyModes;
