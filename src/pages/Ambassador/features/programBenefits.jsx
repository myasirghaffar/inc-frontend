import React from "react";
import { FiCalendar, FiUsers} from "react-icons/fi";
import { IoGiftOutline } from "react-icons/io5";
import { TbSchool } from "react-icons/tb";
import  badge2primary  from "../../../assests/icons/badge2primary.svg";
import { calenderIcon } from "../../../assests/icons/icons";


const benefits = [
  {
    icon: <img src={calenderIcon} alt="calender" className="w-7 h-7 object-contain text-primary" />, // Access to Exclusive Events
    title: "Access to Exclusive Events",
    desc: "Attend industry events and conferences with exposure to new products, trends, and networking opportunities.",
  },
  {
    icon: <FiUsers className="text-primary" size={28} />, // Mentorship
    title: "Mentorship",
    desc: "Receive guidance from established leaders in the beer industry to shape your career trajectory.",
  },
  {
    icon: <TbSchool className="text-primary" size={28} />, // Training and Education
    title: "Training and Education",
    desc: "Access specialized workshops, seminars, and courses to enhance knowledge and develop leadership skills.",
  },
  {
    icon: <img src={badge2primary} alt="badge" className="w-7 h-7 object-contain text-primary" />, // Recognition
    title: "Recognition",
    desc: "Gain recognition for contributions leading to promotion opportunities and career advancement.",
  },
  {
    icon: <IoGiftOutline className="text-primary" size={28} />, // Discounts and Perks
    title: "Discounts and Perks",
    desc: "Enjoy discounts on beer merchandise and exclusive access to limited edition beers.",
  },
];

const ProgramBenefits = () => (
  <div className="w-full flex flex-col items-center justify-center py-16 px-4 bg-[#F8F9FB]">
    <h2 className="text-3xl md:text-[40px] font-semibold text-primary text-center mb-8">Program Benefits</h2>
    <p className="text-secondary text-center mb-12 max-w-2xl mx-auto text-base md:text-md">
      Discover the exclusive advantages of joining our ambassador program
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto w-full mt-8">
      {/* Bottom row: 2 cards */}
      {benefits.slice(3).map((benefit, idx) => (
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

export default ProgramBenefits;
