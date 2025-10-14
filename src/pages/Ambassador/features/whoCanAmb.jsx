import React from "react";
import { TbChecks } from "react-icons/tb";
import ambassadorBarImg from "../../../assests/images/beer-ambassador-bar.png"; // Replace with actual image path
import xYellow from "../../../assests/images/x-yellow.png"; // Replace with actual image path

const points = [
  "Brewmasters who craft exceptional brews with passion and precision",
  "Industry Leaders who drive innovation and growth",
  "Beer Enthusiasts who are passionate about sharing their love for beer",
  "Distributors who connect great beers with the people who love them",
  "Servers and retailers who interact with consumers and enhance the beer experience",
];

const WhoCanAmb = () => (
  <div className="relative flex flex-col md:flex-row items-center justify-between bg-white p-8 my-16 max-w-6xl mx-auto gap-6 overflow-visible">
    {/* Left: Text */}
    <div className="flex flex-col w-full md:w-3/5 min-w-[300px]">
      <h1 className="text-2xl md:text-[40px] font-semibold text-primary mb-8 leading-tight">
        Who Can Be an Ambassador?
      </h1>
      <p className="text-primary font-normal text-lg mb-6">
        Brewmasters who craft exceptional brews with passion and precision
      </p>
      <ul className="flex flex-col gap-3 mb-6">
        {points.map((point, idx) => (
          <li key={idx} className="flex items-start gap-3 text-secondary text-md">
            <TbChecks className="text-primary text-xl flex-shrink-0" />
            <span className="flex-1">{point}</span>
          </li>
        ))}
      </ul>
    </div>
    {/* Right: Image */}
    <div className="flex w-full md:w-2/5 min-w-[260px] rounded-lg object-fill justify-center">
      <img
        src={ambassadorBarImg}
        alt="Ambassador Bar"
        className="rounded-lg object-fill w-[350px] h-[300px] md:w-[400px] md:h-[340px]"
      />
    </div>
    {/* Decorative X PNG in bottom right */}
    <img
      src={xYellow}
      alt="decorative x"
      className="pointer-events-none select-none absolute right-4 bottom-2 w-8 h-8 opacity-90 z-0"
      aria-hidden="true"
    />
  </div>
);

export default WhoCanAmb;
