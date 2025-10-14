import React from "react";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import { whiteRetail } from "../../../assests/images/images";

const values = [
  {
    title: "Unity",
    desc: "We bring together all stakeholders in the beer industry to work toward shared goals and mutual success.",
  },
  {
    title: "Continuous Learning Culture",
    desc: "We champion lifelong learning as the key to addressing challenges, seizing opportunities, and driving industry-wide progress.",
  },
  {
    title: "Respect for Legacy",
    desc: "We honor the rich history and traditions of the U.S. beer industry while building on its successes to shape a stronger future.",
  },
  {
    title: "Collaboration",
    desc: "We foster communication and partnerships across the value chain to build an aligned industry.",
  },
  {
    title: "Adaptability",
    desc: "We embrace change and innovation to address current priorities and prepare for future opportunities.",
  },
  {
    title: "Excellence",
    desc: "We strive for the highest standards in education, craftsmanship, and business practices to elevate the industry as a whole.",
  },
];

const CoreValuesSection = () => (
  <section className="py-12 px-4 md:px-16 bg-white">
    <div className="max-w-7xl mx-auto">
      <TitleWithUnderline title={`Core Values`} align="center" />
      <h2 className="text-xl md:text-[40px] leading-tight font-semibold mt-6 mb-8 text-center text-primary">
        Shaping the Beer Industry Through <br /> Values and Learning
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {values.map((value, idx) => (
          <div
            key={idx}
            className="border-b-[0.3125rem] border-primary border-[0.0187rem] rounded-[16px] bg-white px-6 py-8 flex flex-col items-center text-center min-h-[210px] hover:shadow-lg transition"
            style={{ boxShadow: "4px 4px 40px 0px #2B2B2B0D" }}
          >
            <div className="bg-[#031F42] text-white rounded-full w-10 h-10 flex items-center justify-center mb-4 font-bold text-lg">
              <img src={whiteRetail} alt="whiteRetail" />
            </div>
            <h3 className="text-primary font-semibold text-[16px] mb-2">{value.title}</h3>
            <p className="text-[#5B6D84] text-[14px] font-normal leading-snug">
              {value.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CoreValuesSection;
