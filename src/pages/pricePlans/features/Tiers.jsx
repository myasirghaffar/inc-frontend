import React from "react";
import linkIcon from "../../../assests/icons/linkIcon.svg";
import { IoBookOutline } from "react-icons/io5";
import buildingcard from "../../../assests/icons/buildingcard.svg";
import dimondIcon from "../../../assests/icons/dimondIcon.svg";

const tiers = [
  {
    icon: (
      <span className="flex items-center justify-center mx-auto mb-4 w-14 h-14 rounded-full bg-primary">
        <IoBookOutline className="text-white w-7 h-7" />
      </span>
    ),
    title: "Beer Industry Tier",
    price: "Free",
    priceClass:
      "text-primary underline decoration-primary decoration-1 font-semibold text-[14px] mb-2",
    description:
      "Perfect for general beer industry members seeking accessible, foundational learning tools.",
    features: [
      "Free access to The Beer Industry Library",
      "Multi-level Diagnostics",
      "Challenges and Gamification",
      "Awards and Recognition",
      "Sponsorship opportunities",
    ],
    button: { label: "Start Free", style: "bg-primary text-white" },
  },
  {
    icon: (
      <span className="flex items-center justify-center mx-auto mb-4 w-14 h-14 rounded-full bg-primary">
        <img
          src={linkIcon}
          alt="Diagnostic"
          className="w-7 h-7 object-contain"
        />
      </span>
    ),
    title: "Network Tier",
    price: "Custom",
    priceClass:
      "text-primary underline decoration-primary decoration-1 font-semibold text-sm mb-2",
    description: "Beer networks aiming to foster collaboration and growth. ",
    features: [
      "Fully Customized Network Learning Library",
      "Multi-level Diagnostics",
      "Network-focused Gamification",
      "Results & Recognition Section",
    ],
    button: { label: "Get Quote", style: "bg-primary text-white" },
  },
  {
    icon: (
      <span className="flex items-center justify-center mx-auto mb-4 w-14 h-14 rounded-full bg-primary">
        <img
          src={buildingcard}
          alt="Challenge"
          className="w-7 h-7 object-contain"
        />
      </span>
    ),
    title: "Company Tier",
    price: "Custom",
    priceClass:
      "text-primary underline decoration-primary decoration-1 font-semibold text-sm mb-2",
    description:
      "Companies seeking tailored organizational learning solutions.",
    features: [
      "Company-Specific Library",
      "Customized Diagnostics",
      "Company-focused Gamification",
      "Administration Section",
      "Awards and Recognition Section",
    ],
    button: { label: "Get Quote", style: "bg-primary text-white" },
  },
  {
    icon: (
      <span className="flex items-center justify-center mx-auto mb-4 w-14 h-14 rounded-full bg-primary">
        <img src={dimondIcon} alt="Award" className="w-7 h-7 object-contain" />
      </span>
    ),
    title: "Fellow / Ambassador Tier",
    price: "$9,600",
    priceClass:
      "text-primary font-semibold text-sm mb-2 underline decoration-primary decoration-1",
    description:
      "Perfect for those aiming to grow as leaders and ambassadors in the beer industry.",
    features: [
      "Year-long blended program",
      "Customized Program Design",
      "Individual Learning Progression",
      "Ambassador Team Review",
    ],
    button: { label: "Apply Now", style: "bg-primary text-white" },
  },
];

const TierCard = ({ tier }) => (
  <div
    className="flex flex-col bg-white rounded-lg overflow-hidden border border-primary px-4 pt-8 pb-6 min-h-[450px] justify-between"
    style={{ boxShadow: "4px 30px 40px 0px #2B2B2B0D" }}
  >
    <div>
      {tier.icon}
      <h3 className="font-semibold text-md text-center text-primary mb-1">
        {tier.title}
      </h3>
      <div className="text-center text-[15px] font-semibold mb-2">
        <span className={tier.priceClass}>{tier.price}</span>
      </div>
      <p className="text-secondary mb-4 text-sm min-h-[40px] text-center">
        {tier.description}
      </p>
      <ul className="mb-6 text-start space-y-2">
        {tier.features.map((feature, idx) => (
          <li key={idx} className="flex items-start text-[11px] text-secondary">
            <svg
              width="12"
              height="12"
              viewBox="0 0 22 22"
              className="mr-3 flex-shrink-0"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="11" cy="11" r="9" stroke="#031F42" strokeWidth="2" />
              <circle cx="11" cy="11" r="5" fill="#031F42" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
    </div>
    <button
      className={`w-full mt-auto py-3 rounded-lg font-semibold text-sm transition-colors duration-200 ${tier.button.style} hover:bg-opacity-90`}
    >
      {tier.button.label}
    </button>
  </div>
);

const Tiers = () => {
  return (
    <section className="bg-white p-8 md:p-16">
      <div className="text-center bg-white rounded-lg my-8 overflow-hidden max-w-7xl mx-auto">
        <div className="pb-12">
          <h2 className="text-3xl md:text-[40px] font-semibold mb-6 text-primary">
            4 Tiers of Learning and Development
          </h2>
          <p className="text-secondary max-w-3xl mx-auto text-md">
            Whether you're seeking foundational insights, network collaboration,
            organizational growth, or leadership development, we have the
            perfect solution for you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {tiers.map((tier, idx) => (
            <div key={idx} className={idx === 1 || idx === 3 ? "lg:mt-24" : ""}>
              <TierCard tier={tier} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tiers;
