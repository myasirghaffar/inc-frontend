import React from "react";
import { useNavigate } from "react-router-dom";
import {
  logo,
  library,
  diagnotics,
  challenges,
  results,
} from "../../../assests/images/images";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import "./BuildingBlocks.css";

const blocks = [
  { title: "Library", path: "/library", icon: library },
  { title: "Diagnostics", path: "/diagnostics", icon: diagnotics },
  { title: "Challenges", path: "/challenges", icon: challenges },
  { title: "Results", path: "/results", icon: results },
];

const Hexagon = ({ icon, alt, onClick }) => (
  <div
    className="flex items-center justify-center cursor-pointer"
    onClick={onClick}
  >
    <img src={icon} alt={alt} className="w-40 h-40 hexagon-mobile-size" />
  </div>
);

const BuildingBlocks = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto flex flex-col items-center px-6 lg:px-12">
        <TitleWithUnderline title={`Diagram`} />
        <h2
          className="font-bold text-[#15395A] mb-10 text-center pt-6 blocks-title-mobile"
          style={{ fontSize: "2.5rem" }}
        >
          Our Building Blocks
        </h2>
        <p className="text-[0.875rem] font-regular text-[#5B6D84] text-center pb-4">
          The Beer Industry INC Web is a set of platforms for continuous
          learning designed for everyone involved in the U.S. beer
          ecosystem—including brewers, distributors, retailers, suppliers, and
          other industry professionals. It offers specialized courses and
          resources to help individuals sharpen skills, stay current on trends,
          and advance their careers. For businesses, the platform standardizes
          training, enhances compliance, and strengthens workforce performance,
          driving operational efficiency and competitive advantage. As a
          centralized hub, INC Web connects individual development with
          organizational success, fostering innovation, responsibility, and
          sustainable growth across the entire beer community.
        </p>
        <div className="relative w-full flex flex-col items-center">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-x-32 gap-y-16 w-full justify-items-center blocks-mobile-grid">
            {blocks.map((block) => (
              <div className="flex flex-col items-center" key={block.title}>
                <Hexagon
                  icon={block.icon}
                  alt={block.title}
                  onClick={() => navigate(block.path)}
                />
                <span className="font-semibold text-[#15395A] mt-3 block-heading-mobile">
                  {block.title}
                </span>
              </div>
            ))}
          </div>
          {/* Center Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none blocks-mobile-center-logo">
            <img src={logo} alt="INC Logo" className="w-52 h-52" />
          </div>
        </div>
        <p className="text-[0.875rem] font-regular text-[#5B6D84] text-center pt-4 sm:pt-[1.875rem]">
          The platform is structured around five core building blocks that guide
          the learning experience. The Library provides a comprehensive
          collection of industry knowledge, while Diagnostics identify skill
          gaps and organizational needs. Challenges integrate real-world,
          industry-based scenarios with game-based learning methodologies,
          reinforcing practical skills while enhancing engagement and knowledge
          retention. Results ensure progress is measurable, linking training
          outcomes to performance metrics. Finally, the Just Learning Structure
          represents four distinct yet interconnected approaches to continuous
          learning within the beer industry. Collectively, these elements form a
          rigorous framework designed to translate knowledge into sustained
          professional and organizational advancement.
        </p>
      </div>
    </section>
  );
};

export default BuildingBlocks;
