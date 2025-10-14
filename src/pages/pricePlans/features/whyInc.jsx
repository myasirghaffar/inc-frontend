import React from "react";
import { FiUsers} from "react-icons/fi";
import { TbSchool } from "react-icons/tb";
// import  badge2primary  from "../../../assests/icons/badge2primary.svg"; 
import { calenderIcon } from "../../../assests/icons/icons";

const benefits = [
  {
    icon: <img src={calenderIcon} alt="calender" className="w-7 h-7 object-contain text-primary" />, // Access to Exclusive Events
    title: "Expert-Designed Content",
    desc: "Our learning materials are crafted by industry experts with decades of beer industry experience.",
  },
  {
    icon: <FiUsers className="text-primary" size={28} />, // Mentorship
    title: "Collaborative Learning",
    desc: "Connect with peers, share insights, and grow together through our interactive platform features.",
  },
  {
    icon: <TbSchool className="text-primary" size={28} />, // Training and Education
    title: "Recognition & Growth",
    desc: "Track your progress, earn certifications, and showcase your achievements to advance your career.",
  },
];

const WhyChooseInc = () => (
  <div className="w-full flex flex-col items-center justify-center py-24 px-4 bg-[#F8F9FB]">
    <h2 className="text-3xl md:text-[40px] font-semibold text-primary text-center mb-8">Why Choose The INC Web?</h2>
    <p className="text-secondary text-center mb-12 max-w-2xl mx-auto text-base md:text-md">
    Our platform combines cutting-edge learning technology with deep beer industry expertise to deliver unparalleled educational experiences.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full">
      {/* Top row: 3 cards */}
      {benefits.slice(0, 3).map((benefit, idx) => (
        <div
          key={benefit.title}
          className="bg-white rounded-xl shadow-lg flex flex-col items-center text-center min-h-[260px] overflow-hidden"
        >
          <div className="w-full bg-primary flex flex-col items-center justify-center py-10 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-12 w-14 h-14 flex items-center justify-center rounded-full bg-white border-2 border-primary shadow">
              {benefit.icon}
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center px-6 pt-10 pb-8">
            <h3 className="font-semibold text-primary text-md mb-4">{benefit.title}</h3>
            <p className="text-secondary text-sm font-normal">{benefit.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default WhyChooseInc;
