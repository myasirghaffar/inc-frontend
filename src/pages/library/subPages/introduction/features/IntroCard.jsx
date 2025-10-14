import { FaClock } from "react-icons/fa";
import React from "react";

const IntroCards = () => (
  <div className="bg-[#FAFAFA] py-12 px-2 rounded-xl ">
    <div className=" p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10">
        Uncovering America's Brewing Legacy
      </h2>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Card 1 */}
        <div className="flex-1 bg-white rounded-xl shadow p-6 border-l-4 border-[#031F42]">
          <h3 className="text-lg text-primary font-semibold mb-4">
            Welcome to Our Digital Archives
          </h3>
          <p className="text-[#5B6D84] text-sm mb-6">
            Explore the history of American brewing — from its founding fathers
            to today's craft beer revolution. Discover the stories that shaped
            the industry.
          </p>
          <p className="text-[#5B6D84] text-sm">
            Our collection spans over 150 years of brewing history, featuring
            detailed timelines of major breweries, prohibition era
            documentation, merger and acquisition records, and exclusive video
            content.
          </p>
        </div>
        {/* Card 2 */}
        <div className="flex-1 bg-white rounded-xl shadow p-6 border-l-4 border-[#031F42] flex flex-col justify-between">
          <div>
            <h3 className="text-lg text-primary font-semibold mb-4">
              Learning from the Past
            </h3>
            <p className="text-[#5B6D84] text-sm mb-6">
              “Those who cannot remember the past are condemned to repeat it.”
              <br />
              Our mission is to preserve and share the lessons of brewing
              history while looking forward to the future of our industry.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#D9D9D96B] text-white text-xl font-bold">
              <FaClock className="w-4 h-4 text-primary" />
            </span>
            <div>
              <div className="font-semibold text-sm text-primary">
                1,500+ Historical Events
              </div>
              <div className="text-xs text-[#5B6D84]">
                Documented and Preserved
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default IntroCards;
