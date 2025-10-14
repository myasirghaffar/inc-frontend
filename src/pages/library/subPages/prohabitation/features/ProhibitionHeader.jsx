import React from "react";
import greatillusion from "../../../../../assests/images/greatillusion.png";
import Hero1 from "../../../../../assests/images/Hero.png";
import Hero2 from "../../../../../assests/images/Hero (1).png";
import Hero3 from "../../../../../assests/images/Hero (2).png";

const ProhibitionHeader = () => {
  return (
    <div className="bg-white min-h-screen p-8 md:p-16">
      <div className="max-w-6xl mx-auto">
        {/* Main Title */}
        <h1 className="text-[1.875rem] md:text-[2.5rem] font-semibold text-[#031F42] mb-16 text-center">
          Prohibition
        </h1>

        {/* Abraham Lincoln Section - Top Left */}
        <div className="flex flex-col md:flex-row gap-8 ">
          <div className="md:w-[241px]">
            <div className="bg-white rounded-lg overflow-hidden justify-center flex">
              <img
                src={Hero1}
                alt="Abraham Lincoln"
                className="w-full max-w-[241px] h-[288px] object-cover"
              />
            </div>
          </div>
          <div className="md:w-2/3 flex items-center mb-8 md:mb-0">
            <blockquote className="border-l-4 border-[#031F42] pl-6 py-4">
              <p className="text-sm md:text-sm text-[#5B6D84] leading-relaxed mb-4 max-w-[36.3125rem]">
                "Prohibition... goes beyond the bounds of reason in that it attempts to control a man's appetite by legislation and makes a crime out of things that are not crimes... A prohibition law strikes a blow at the very principles upon which our government was founded."
              </p>
              <div className="text-[#031F42] font-bold text-sm">
                — Abraham Lincoln
              </div>
            </blockquote>
          </div>
        </div>

        {/* Will Rogers Section - Middle Right */}
        <div className="flex flex-col md:flex-row-reverse gap-8">
          <div className="md:w-[241px]">
            <div className="bg-white rounded-lg overflow-hidden justify-center flex">
              <img
                src={Hero2}
                alt="Will Rogers"
                className="w-full max-w-[241px] h-[288px] object-cover"
              />
            </div>
          </div>
          <div className="md:w-full flex-1 flex items-center mb-8 md:mb-0">
            <blockquote className=" md:border-r-4 border-l-4  border-[#031F42] pl-6 py-4 w-full">
              <p className="text-sm md:text-sm text-[#5B6D84] ml-auto md:text-right pr-4 leading-relaxed mb-4 max-w-[36.3125rem]">
                "Instead of giving money to found colleges to promote learning, why don't they pass a constitutional amendment prohibiting anybody from learning anything? If it works as good as the Prohibition one did, why, in five years we would have the smartest race of people on earth."
              </p>
              <div className="text-[#031F42] font-bold text-sm pr-4 md:text-right">
              — Will Rogers 
              </div>
            </blockquote>
          </div>
        </div>

        {/* Dave Barry Section - Bottom Left */}
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-[241px]">
            <div className="bg-white rounded-lg overflow-hidden justify-center flex">
              <img
                src={Hero3}
                alt="Dave Barry"
                className="w-full max-w-[241px] h-[288px] object-cover"
              />
            </div>
          </div>
          <div className="md:w-2/3 flex items-center mb-8 md:mb-0">
            <blockquote className="border-l-4 border-[#031F42] pl-6 py-4">
              <p className="text-sm md:text-sm text-[#5B6D84] leading-relaxed mb-4 max-w-[36.3125rem]">
                "Without question, the greatest invention in the history of mankind is beer. Oh, I grant you that the wheel was also a fine invention, but the wheel does not go nearly as well with pizza."
              </p>
              <div className="text-[#031F42] font-bold text-sm">
                — Dave Barry
              </div>
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProhibitionHeader;
