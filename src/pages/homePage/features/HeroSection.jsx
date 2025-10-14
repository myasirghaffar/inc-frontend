import React from "react";
import { Link } from "react-router-dom";
import { bannerBg, largeLogo, logo, underline } from "../../../assests/images/images";
import TitleWithUnderline from "../../../components/TitleWithUnderline";

const HeroSection = () => {
  return (
    <div className="h-full">
      {/* Mobile-only font size overrides */}
      <style>
        {`
                @media (max-width: 639px) {
                    .hero-title-mobile { font-size: 1.25rem !important; } /* 20px */
                    .inc-web-mobile { font-size: 0.875rem !important; } /* 14px */
                    .hero-desc-mobile { font-size: 0.875rem !important; } /* 14px */
                    .hero-btn-mobile { font-size: 0.875rem !important; } /* 14px */
                }
                `}
      </style>
      <div
        className="py-4"
        style={{
          backgroundImage: `url('${bannerBg}')`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-[1500px] mx-auto px-4 py-4 sm:px-6 lg:px-8 mb-0 sm:mb-32 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="col-span-2">
              <div className="mt-6">
       `          <div>
                   <h3 className=" text-[14px] sm:text-[1.12rem] font-semibold text-[#FFAE5D]">THE INC WEB</h3>
                   <img src={underline} alt="underline-img" className="w-[95px] sm:w-[120px]"/>
                 </div>
              </div>
              <h1
                className="font-semibold text-white my-6 leading-tight text-[3.5rem] md:text-[3.5rem] sm:text-[2.5rem] xs:text-[2rem] max-w-4xl hero-title-mobile"
                style={{ lineHeight: 1.15 }}
              >
                Successfully Building a Culture of Continuous Learning in the
                U.S. Beer Industry
              </h1>
              <p className="text-white font-normal mb-8 text-[1rem] hero-desc-mobile">
                Continuous Learning is no longer simply about staying relevant
                in today's world; it has become a mandatory prerequisite for
                future Industry, Network, and Company success.
              </p>
              <div className="flex flex-wrap gap-4 ">
                <Link
                  to="/library"
                  className="border-2 border-white bg-transparent text-white px-6 py-3 rounded-md hover:border-primary hover:bg-primary text-[0.875rem] hero-btn-mobile"
                >
                  Start Your Journey
                </Link>
                <Link
                  to="/library"
                  className="border-2 border-white hover:!bg-primary bg-white text-primary hover:text-white px-6 py-3 rounded-md hover:bg-transparent hover:border-primary text-[0.875rem] hero-btn-mobile"
                >
                  Explore The Library
                </Link>
              </div>
            </div>
            <div className="p-2">
              <img
                src={largeLogo}
                className="w-full h-full object-contain"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
