import React, { useState } from "react";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import industryIcon from "../../../assests/images/industry.png";
import NetworkIcon from "../../../assests/images/Network.png";
import companyIcon from "../../../assests/images/company.png";
import { bannerBg, net } from "../../../assests/images/images";

const cardData = [
  {
    img: industryIcon,
    title: "The Beer Industry INC Web Platform",
    desc: "The Beer Industry INC Web is your go-to spot for learning everything about the U.S. Beer Industry. Whether you're just starting out, already working in beer, or just super interested in how the industry works, this platform has something for you. Explore cool resources, dive into the latest trends, and get tips straight from industry pros. It’s a place to pick up new skills, connect with others, and maybe even discover your next big opportunity—all while having fun and staying on top of what’s happening in beer",
    link: "#",
  },
  {
    img: NetworkIcon,
    title: "The Beer Networks INC Web Platform",
    desc: "The Beer Networks Platform is all about bringing people together and making connections easy across the beer industry. Think of it as your go-to spot to meet other beer pros, chat with distributors, link up with retailers, and swap ideas that actually matter. Whether you’re looking to learn the latest tricks, team up for new projects, or tackle challenges together, this community has your back. By connecting all the key players, Beer Networks fuels fresh ideas and helps everyone grow and level up in the world of beer.",
    link: "#",
  },
  {
    img: companyIcon,
    title: "The Beer Company INC Web Platform",
    desc: "The Beer Companies Platform is here to make running a business in the beer world easier and way more exciting for everyone—from breweries to distributors and retailers. We’ve got cool tools and tips to help you work smarter, level up your team, and keep things running smoothly. Our hands-on training programs help your crew build new skills and stay on top of industry rules. With us, your business won’t just keep up—you’ll stand out and crush it in this fast-paced market.",
    link: "#",
  },
];

const DiagramSection = () => {
  const [upDateReadMore, setUpDateReadMore] =useState(null);

  const readMoreHandler = (idx) => {
    setUpDateReadMore(upDateReadMore === idx ? null : idx);
  };
  return (
    <section className="text-center py-16 px-4 sm:px-6 md:px-4 bg-[#F9F9F9]">
      {/* Mobile-only font size overrides */}
      <style>
        {`
                @media (max-width: 639px) {
                    .diagram-main-title-mobile { font-size: 1.25rem !important; } /* 20px */
                    .diagram-banner-title-mobile { font-size: 1.25rem !important; } /* 20px */
                    .diagram-card-title-mobile { font-size: 1.125rem !important; } /* 18px */
                    .diagram-card-desc-mobile { font-size: 0.875rem !important; } /* 14px */
                }
                `}
      </style>
      <TitleWithUnderline title="Diagram" />

      <h2
        className="font-semibold text-primary mt-6 diagram-main-title-mobile"
        style={{ fontSize: "2.5rem" }}
      >
        The INC Web - Beer Industry Platforms
      </h2>

      <div
        className="max-w-5xl mx-auto rounded-2xl mt-10 shadow-lg border-0 overflow-hidden"
        style={{
          borderLeft: "6px solid #00235C",
          borderRight: "6px solid #00235C",
          borderBottom: "20px solid #00235C",
        }}
      >
        {/* Top Banner */}
        <div
          className="bg-[#00235C] bg-cover bg-center p-8"
          style={{ backgroundImage: `url('${bannerBg}')` }}
        >
          <h2
            className="text-center text-white font-bold tracking-wide drop-shadow diagram-banner-title-mobile"
            style={{ fontSize: "2.5rem" }}
          >
            THE US BEER INDUSTRY
          </h2>
        </div>
        {/* Cards with icons above */}
        <div className="sm:p-10 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-8">
            {cardData.map((card, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {/* Icon and label */}
                <img
                  src={card.img}
                  alt={card.label}
                  className="w-44 h-48 object-contain"
                />
                <div
                  className="font-extrabold text-[#15395A] tracking-widest"
                  style={{ textShadow: "0 2px 0 #fff", fontSize: "1.125rem" }}
                >
                  {card.label}
                </div>
                {/* Card */}
                <div className="bg-[#F9F9F9] rounded-xl shadow-md px-6 py-6 -mt-2 w-full max-w-xs flex flex-col items-center">
                  <h3
                    className="font-semibold mb-2 text-[#031F42] text-center diagram-card-title-mobile"
                    style={{ fontSize: "1.125rem" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="font-normal mb-3 text-[#5B6D84] text-center diagram-card-desc-mobile"
                    style={{ fontSize: "0.875rem" }}
                  >
                    {upDateReadMore === idx ? card.desc
                      : card.desc.slice(0, 80) +
                        (card.desc.length > 80 ? "..." : "")}
                  </p>
                  <button
                    type="button"
                    className="font-normal hover:underline diagram-card-desc-mobile"
                    style={{ color: "#FFAE5D", fontSize: "0.875rem" }}
                    onClick={()=> readMoreHandler(idx)}
                  >
                    {upDateReadMore === idx? "Read less": "Read More"}
                  </button>
                </div>
                {/* Net image outside and further below the card, smaller size */}
                <img src={net} alt="net" className="mt-2 w-10 h-7" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagramSection;
