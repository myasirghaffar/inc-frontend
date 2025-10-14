import React from "react";
import ThomasFrey from "../../../../../assests/images/ThomasFrey.png";

const IntroContent = () => (
  <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8 my-16 max-w-6xl mx-auto">
    {/* Left */}
    <div className="flex-1 min-w-[260px] md:pr-8">
      <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
        Beer Industry Digital Library
      </h1>
      <p className="text-[#5B6D84] mb-6">
        The Industry Digital Library is your gateway to a wealth of curated
        knowledge, insights, and resources tailored to your industry. From white
        papers to case studies, this repository empowers professionals to stay
        ahead of trends, innovate, and make informed decisions in an
        ever-evolving landscape.
      </p>
      <blockquote className="border-l-4 border-primary pl-4 text-[#5B6D84] mb-4">
        “Libraries of the future will be the engines of innovation, where ideas
        are born, shared, and transformed into reality”
        <br />
      </blockquote>
      <div className="flex flex-col md:flex-col">
        <span className="not-italic font-semibold text-primary ml-4 mb-2">
          — Thomas Frey, Futurist
        </span>
      </div>
      {/* <button className="mt-2 px-6 py-2 bg-primary text-white rounded-md font-semibold shadow hover:bg-primary-dark transition">Read More</button> */}
    </div>
    {/* Right */}
    <div className="flex-1 flex justify-end mt-8 md:mt-0">
      <img
        src={ThomasFrey}
        alt="Futurist"
        className="rounded-lg object-cover w-[447px] h-[372px]"
      />
    </div>
  </div>
);

export default IntroContent;
