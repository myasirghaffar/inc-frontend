import React from "react";
import { cross, menImg, rightShape, underline } from "../../../assests/images/images";
import "./about.css";


const AboutUs = () => {
  return (
    <section className="bg-[#F9F9F9] py-5 relative">
      <div className="absolute top-0 z-0" style={{ left: "-25px" }}>
        <img src={rightShape} alt="" />
      </div>
      <div className="absolute bottom-10 right-20 text-gray-700 hidden sm:block">
        <img src={cross} className="w-8 h-8" />
      </div>
      <div className="container mx-auto grid md:grid-cols-3 gap-6 lg:gap-28 sticky z-10 py-6 md:py-16 px-6 lg:px-12">
        <div className="w-full md:col-span-2">
          <div>
            <h3 className="text-[1.12rem] font-semibold text-[#FFAE5D] ">Mission Empower</h3>
            <img src={underline} alt="underline-img" className="w-[160px]"/>
          </div>
          <h2
            className="font-semibold text-primary mt-6 mb-6 about-title-mobile"
            style={{ fontSize: "2.5rem" }}
          >
            Empowering the U.S. Beer Industry Through Continuous Learning
          </h2>
          <p
            className="mt-4 font-normal text-secondary leading-relaxed mb-6 about-paragraph-mobile"
            style={{ fontSize: "0.875rem" }}
          >
            At the heart of the Beer Industry INC Web Platform lies a powerful
            vision — to cultivate a culture of continuous learning across every
            tier of the beer ecosystem. Whether you're just stepping into the
            industry or leading a major distribution network, our platform is
            built to empower you with practical knowledge, gamified learning
            experiences, and performance-driven resources.
          </p>
          <p className="font-normal text-sm text-secondary leading-relaxed about-paragraph-mobile">
            Whether you're just beginning your journey as a newcomer to the
            field or you're a seasoned professional managing a nationwide
            distribution network, our platform is designed to empower and
            elevate every individual and organization involved in the beer
            ecosystem. Our platform combines practical knowledge, gamified
            learning experiences, and performance-driven tools to help users not
            only stay informed but thrive in a fast-evolving marketplace.We are
            committed to building a learning environment that is accessible,
            inclusive, and impactful for individuals, teams, and entire
            organizations.
          </p>
          <div className="mt-4 pl-[0.375rem] relative border-s-[0.25rem] border-[#031F42CC]">
            <p className="text-[0.875rem] font-semibold text-primary leading-snug  about-quote-mobile">
              “The average person is consuming information over 12 hours every day, but we currently have no way of monitoring the salient pieces of wisdom being added to our working memory! ”
            </p>
            <p className="text-[0.875rem] font-semibold mt-1 text-primary about-quote-author-mobile">
             — Futurist Thomas Frey
            </p>
            <div className="flex justify-end mt-4 sm:hidden">
              <img src={cross} className="w-8 h-8" />
            </div>
          </div>
          {/* <button className="mt-6 bg-primary text-white px-4 py-2 rounded-md text-[1rem] font-semibold about-btn-mobile">
            Learn More
          </button> */}
        </div>
        <div className="w-full md:col-span-1 mt-6 md:mt-0 flex flex-col">
          <img
            src={menImg}
            alt="Hero"
            className="w-full rounded-xl shadow-lg"
          />
          <div className="mt-4 pl-4 relative border-s-[0.25rem] border-[#031F42CC]">
            <p className="text-[1rem] text-secondary leading-snug pl-2 about-quote-mobile">
              "The illiterate of the 21st century will not be those who cannot
              read and write, but those who cannot learn, unlearn, and relearn."
            </p>
            <p className="text-right text-[0.875rem] font-bold mt-1 text-primary about-quote-author-mobile">
              — Alvin Toffler
            </p>
            <div className="flex justify-end mt-4 sm:hidden">
              <img src={cross} className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
