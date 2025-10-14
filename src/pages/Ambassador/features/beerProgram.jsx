import React from "react";
import ambassadorImg from "../../../assests/images/beer-ambassador.png"; // Replace with actual image path

const BeerProgram = () => (
  <div className="flex flex-col md:flex-row items-center justify-between bg-white p-4 my-16 max-w-6xl mx-auto gap-6">
    {/* Left: Image*/}
    <div className="flex w-full md:w-2/5 min-w-[260px] rounded-lg object-fill justify-center">
      <img
        src={ambassadorImg}
        alt="Beer Ambassador Program"
        className="rounded-lg object-fill w-[350px] h-[300px] md:w-[479px] md:h-[420px]"
      />
    </div>
    {/* Right: Text */}
    <div className="flex flex-col w-full md:w-3/5 min-w-[320px]">
      <h1 className="text-2xl md:text-[40px] font-semibold text-primary mb-6 leading-tight">
        Become a Voice for the Industry
        <br />
        Beer Ambassador Program
      </h1>
      <p className="text-secondary text-sm mb-6">
        Passionate about beer and eager to make a difference? The INC Web Beer
        Industry Ambassador Program invites brewers, leaders, retailers, and
        enthusiasts to grow their influence and contribute to the future of the
        beer industry.
      </p>
      <p className="text-secondary text-sm mb-4">
        Whether you’re crafting brews, leading teams, engaging with customers,
        or simply passionate about beer culture, this program offers a unique
        platform to develop leadership skills, deepen industry knowledge, and
        become a voice for positive change. From mentorship and exclusive events
        to educational workshops and public speaking opportunities, ambassadors
        are equipped to educate, inspire, and strengthen industry connections at
        every level.
      </p>
    </div>
  </div>
);

export default BeerProgram;
