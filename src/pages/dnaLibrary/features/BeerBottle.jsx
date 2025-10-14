import React from "react";
import ambassadorImg from "../../../assests/images/beer-ambassador.png"; // Replace with actual image path

const BeerBottle = () => (
  <div className="bg-white py-16 px-6 md:px-12 lg:px-20">
    {/* Top Title */}
    <h2 className="text-center text-2xl md:text-[32px] font-semibold text-[#0F172A] mb-12">
      The Beer Bottle as the Core
    </h2>

    <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto gap-10">
      {/* Left: Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={ambassadorImg}
          alt="Beer Ambassador Program"
          className="rounded-lg object-cover w-[360px] h-[280px] md:w-[450px] md:h-[350px]"
        />
      </div>

      {/* Right: Text */}
      <div className="w-full md:w-1/2">
        <h3 className="text-xl md:text-2xl font-semibold text-[#0F172A] mb-4">
          The Heart of the Business
        </h3>
        <p className="text-[#475569] text-[15px] leading-relaxed mb-4">
          Picture a beer bottle perched atop a DNA-like structure. The bottle
          represents the product itself—the heart of the business. Without the
          product, nothing else would exist.
        </p>
        <p className="text-[#475569] text-[15px] leading-relaxed mb-6">
          Each strand of “business DNA” is a vital pillar that supports the
          creation, promotion, and sale of the beer. Just as DNA strands carry
          instructions for building and maintaining life, the components of a
          beer business work together to form a cohesive and functional whole.
        </p>

        {/* Circle with Number */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#0F172A] text-white text-sm font-semibold">
            1
          </div>
          <span className="text-[#0F172A] font-medium text-[15px]">
            Foundation of Success
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default BeerBottle;
