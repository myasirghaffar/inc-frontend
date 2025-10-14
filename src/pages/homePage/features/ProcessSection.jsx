import React from "react";

import InfoCard from "../../../components/InfoCard";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import { signature } from "../../../assests/icons/icons";

import beerGlass from "../../../assests/icons/beer_glasss.png";
import beerGlassBulb from "../../../assests/icons/Beer_Glass with_Lightbulb.png";
import gamificationChallenges from "../../../assests/icons/gamification_challenges.png";
import { cross } from "../../../assests/images/images";

const ProcessSection = () => {
  // const steps = [
  //   { title: "Sign Up For Free", image: signature },
  //   { title: "Explore The Library", image: handshake },
  //   { title: "Take Personalized Assessments", image: announce },
  //   { title: "Join Gamification Challenges", image: heart },
  //   { title: "Track Your Results", image: result },
  //   { title: "Earn Awards And Recognition", image: award },
  // ];

  return (
    <section className="py-10 md:py-24 bg-[#F9F9F9] relative">
      {/* Mobile-only font size overrides */}
      <style>
        {`
          @media (max-width: 639px) {
            .process-main-title-mobile { font-size: 1.25rem !important; } /* 20px */
            .process-desc-mobile { font-size: 0.875rem !important; } /* 14px */
            .infocard-title-mobile { font-size: 1rem !important; font-weight: 600 !important; } /* 16px, semi-bold */
          }
        `}
      </style>
      {/* <div className="absolute top-0 z-0 left-0">
        <img src={shapeleft} alt="" />
      </div> */}
      <div className="container sticky z-0 px-6 lg:px-0 mx-auto flex flex-col lg:flex-row items-start justify-between gap-6      px-6 lg:px-12">
        {/* Left Section */}
        <div className="w-full lg:w-1/2">
          <TitleWithUnderline title="Our Process" align="left" />
          <h2
            className="font-semibold text-primary mt-6 process-main-title-mobile"
            style={{ fontSize: "55px", lineHeight: "1.1" }}
          >
            Transforming Knowledge Into Achievement
          </h2>
          <p
            className="mt-4 font-normal text-secondary process-desc-mobile"
            style={{ fontSize: "1rem", lineHeight: "1.7" }}
          >
            Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
            faucibus neque. Adipiscing suspendisse fames eu accumsan nisl. Lorem
            ipsum dolor sit amet consectetur. Elementum nunc libero faucibus
            neque. Adipiscing suspendisse fames eu accumsan nisl.
          </p>
          <div className="mt-6 text-gray-700">
            <img src={cross} className="w-8 h-8" alt="cross" />
          </div>
        </div>

        {/* Right Section (Grid Cards) */}
        <div className="w-full lg:w-1/2 mt-6 grid md:grid-cols-3">
          {/* Card 1 */}
          <div className="bg-[#E6EFFF] w-full hidden md:block"></div>
          <div className="bg-[#E6EFFF] flex flex-col justify-center w-full items-center px-10  py-7 mx-auto text-center hover:bg-white border border-[#E6EFFF] shadow-[0px_2px_4px_-2px_#0000001A] hover:shadow-[0px_4px_6px_-1px_#0000001A] transition cursor-pointer">
            <div className="relative h-[50px] w-[50px] bg-white rounded-full group-hover:bg-yellow-400">
              <img
                src={signature}
                alt="Explore Library"
                className="w-12 absolute top-1/2 left-2/3 translate-x-[-50%] h-12 mb-3"
              />
            </div>
            <h4 className="text-[1rem] font-semibold text-primary mt-6 leading-[1.5rem]">
              Sign Up For <br /> Free and Engagey
            </h4>
          </div>
          <div className="bg-[#E6EFFF] w-full  hidden md:block"></div>
          {/* Card 2 & 3 (Stacked Column) */}
          <div className="bg-[#E6EFFF] justify-center p-5 flex flex-col items-center text-center hover:bg-white border border-[#E6EFFF] shadow-[0px_2px_4px_-2px_#0000001A] hover:shadow-[0px_4px_6px_-1px_#0000001A] transition cursor-pointer">
            <div className="relative h-[50px] w-[50px] bg-white rounded-full group-hover:bg-yellow-400">
              <img
                src={beerGlass}
                alt="Sign Up For Free"
                className="w-[35px] h-[63px] absolute top-1/2 left-2/3 translate-x-[-50%] h-12 mb-3"
              />
            </div>
            <h4 className="text-[1rem] font-semibold text-primary mt-10 leading-[1.5rem]">
              Explore Library
            </h4>
          </div>
          <div className="bg-[#E6EFFF] justify-center p-5 flex flex-col items-center text-center group hover:bg-white border border-[#E6EFFF] shadow-[0px_2px_4px_-2px_#0000001A] hover:shadow-[0px_4px_6px_-1px_#0000001A] transition cursor-pointer">
            <div className=" relative h-[50px] w-[50px] bg-white rounded-full group-hover:bg-yellow-400">
              <img
                src={beerGlassBulb}
                alt="Take Personalized Assessments"
                className="w-[27px] h-[63px] absolute top-1/2 left-2/3 translate-x-[-50%] h-12 mb-3"
              />
            </div>
            <h4 className="text-[1rem] font-semibold text-primary mt-10 leading-[1.5rem]">
              Take Personalized <br /> Assessments
            </h4>
          </div>
          <div className="bg-[#E6EFFF] justify-center p-5 flex flex-col items-center text-center group hover:bg-white border border-[#E6EFFF] shadow-[0px_2px_4px_-2px_#0000001A] hover:shadow-[0px_4px_6px_-1px_#0000001A] transition cursor-pointer">
            <div className="relative h-[50px] w-[50px] bg-white rounded-full group-hover:bg-yellow-400">
              <img
                src={gamificationChallenges}
                alt="Join Gamification Challenges"
                className="w-[34px] absolute top-1/2 left-2/3 translate-x-[-50%] h-12 mb-3"
              />
            </div>
            <h4 className="text-[1rem] font-semibold text-primary mt-6 leading-[1.5rem]">
              Join Gamification <br /> Challenges
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
