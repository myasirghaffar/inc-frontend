import React from "react";
import { FaCheck } from "react-icons/fa6"; // for correct solid tick
import { keyImg } from "../../../assests/images/images"; // Replace with actual image path

const points = [
  "Cross-functional collaboration",
  "Open communication channels",
  "Aligned business objectives",
];

const Key = () => (
  <div className="bg-white py-16 px-6 md:px-12 lg:px-20">
    {/* Top Title */}
    <h2 className="text-center text-2xl md:text-[32px] font-semibold text-[#0F172A] mb-12">
      Interconnectedness is Key
    </h2>

    <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto gap-10">
      {/* Left: Text */}
      <div className="w-full md:w-1/2">
        <h3 className="text-xl md:text-2xl font-semibold text-[#0F172A] mb-4">
          The DNA Double Helix
        </h3>
        <p className="text-[#475569] text-[15px] leading-relaxed mb-4">
          The DNA metaphor is powerful because it highlights how no
          single component functions in isolation. Like strands of DNA
          that wind together to encode life, each aspect of a beer
          business is entwined with others.
        </p>
        <p className="text-[#475569] text-[15px] leading-relaxed mb-6">
          This interconnectedness ensures harmony, integration, and a
          seamless flow of operations. A breakdown in one strand can
          affect the entire structure.
        </p>

        {/* Bullet Points with Circle + Tick */}
        <ul className="flex flex-col gap-3">
          {points.map((point, idx) => (
            <li key={idx} className="flex items-center gap-3 text-[#0F172A] text-[15px]">
              <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#0F172A] text-white">
                <FaCheck className="text-[12px]" />
              </div>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={keyImg}
          alt="Ambassador Lab2"
          className="rounded-lg object-cover w-[360px] h-[280px] md:w-[450px] md:h-[350px]"
        />
      </div>
    </div>
  </div>
);

export default Key;
