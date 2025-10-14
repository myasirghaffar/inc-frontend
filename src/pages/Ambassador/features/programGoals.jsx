import React from "react";
import { FiUsers, FiTrendingUp, FiBookOpen, FiMic, FiHeart } from "react-icons/fi";

const goals = [
  {
    icon: <FiUsers className="text-white" size={28} />, // Support the Industry
    title: "Support the Industry",
    desc: "Strengthen the beer industry by supporting its members both internally and externally. Promote the culture and heritage of beer.",
  },
  {
    icon: <FiTrendingUp className="text-white" size={28} />, // Develop Future Leaders
    title: "Develop Future Leaders",
    desc: "Nurture the next generation of industry leaders through mentorship, training, and hands-on experience.",
  },
  {
    icon: <FiBookOpen className="text-white" size={28} />, // Expand Knowledge
    title: "Expand Knowledge",
    desc: "Deepen understanding of beer history, brewing techniques, current trends, and innovations to become industry experts.",
  },
  {
    icon: <FiMic className="text-white" size={28} />, // Create Spokesperson Opportunities
    title: "Create Spokesperson Opportunities",
    desc: "Access exclusive networking events and speaking engagements to develop public speaking skills and personal brand.",
  },
  {
    icon: <FiHeart className="text-white" size={28} />, // Foster Community
    title: "Foster Community",
    desc: "Create a tight-knit community of beer lovers and professionals to connect, share ideas, and collaborate.",
  },
];

const ProgramGoals = () => (
  <div className="w-full flex flex-col items-center justify-center py-16 px-4 bg-[#EAEAEA3D]">
    <h2 className="text-3xl md:text-[40px] font-semibold text-primary text-center mb-6">Program Goals</h2>
    <p className="text-secondary text-center mb-12 max-w-2xl mx-auto text-base md:text-md">
      Our comprehensive program is designed to strengthen the beer industry and develop future leaders
    </p>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full">
      {/* Top row: 3 cards */}
      {goals.slice(0, 3).map((goal, idx) => (
        <div
          key={goal.title}
          className="bg-white rounded-xl border border-primary shadow-sm flex flex-col items-center p-8 text-center min-h-[220px]"
        >
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary mb-6">
            {goal.icon}
          </div>
          <h3 className="font-semibold text-primary text-md mb-2">{goal.title}</h3>
          <p className="text-secondary text-sm font-normal">{goal.desc}</p>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto w-full mt-8">
      {/* Bottom row: 2 cards */}
      {goals.slice(3).map((goal, idx) => (
        <div
          key={goal.title}
          className="bg-white rounded-xl border border-primary shadow-sm flex flex-col items-center p-8 text-center min-h-[220px]"
        >
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary mb-6">
            {goal.icon}
          </div>
          <h3 className="font-semibold text-primary text-md mb-2">{goal.title}</h3>
          <p className="text-secondary text-sm font-normal">{goal.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default ProgramGoals;
