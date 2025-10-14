import React from "react";
import industryCareer from "../../../assests/images/industry-career.png"; // Replace with actual image path

const IndustryCareer = () => (
  <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8 my-16 max-w-6xl mx-auto gap-8">
    {/* Left: Image*/}
    <div className="flex w-full md:w-2/5 min-w-[260px] rounded-lg object-fill justify-center">
      <img
        src={industryCareer}
        alt="Beer Ambassador Program"
        className="rounded-lg object-fill w-[350px] h-[300px] md:w-[479px] md:h-[420px]"
      />
    </div>
    {/* Right: Text */}
    <div className="flex flex-col w-full md:w-3/5 min-w-[300px]">
      <h1 className="text-2xl md:text-[40px] font-semibold text-primary mb-6 leading-tight">
      Ready to take the next step <br /> in your beer industry career?
      </h1>
      <p className="text-secondary text-sm mb-6">
      Join the Beer Industry Ambassador Program and become part of a passionate community dedicated to excellence and innovation.
      </p>
      <div className="flex gap-4">
      <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/80 transition-all duration-300 font-semibold">
        Contact Us
      </button>
      <button className="bg-white text-primary border border-primary px-4 py-2 rounded-lg hover:bg-primary/10 transition-all duration-300 font-semibold">
        Visit Website
      </button>
      </div>
    </div>
  </div>
);

export default IndustryCareer;
