import React from "react";
import { BiDollar } from "react-icons/bi";
import { FaBolt, FaLeaf, FaUser, FaUsers } from "react-icons/fa";
import { FaLightbulb, FaTriangleExclamation } from "react-icons/fa6";
import { GrEmptyCircle } from "react-icons/gr";
import { 
  HiKey, 
  HiLightBulb,
  HiTrendingUp,

} from "react-icons/hi";
import { IoShieldHalfOutline } from "react-icons/io5";
import { PiClockCounterClockwiseBold } from "react-icons/pi";
import { RiGlobalFill } from "react-icons/ri";
import GraphIcon from "../../../assests/images/GraphIcon";

// Header Icons for each section
const StrengthIcon = () => (
  <HiTrendingUp className="w-4 h-4 text-white" />
);

const WeaknessIcon = () => (
  <HiLightBulb className="w-4 h-4 text-white" />
);

const OpportunityIcon = () => (
  <HiLightBulb className="w-4 h-4 text-white" />
);

const ThreatIcon = () => (
  <HiLightBulb className="w-4 h-4 text-white" />
);

export const swotData = {
  title: "Brewery SWOT Analysis",
  subtitle: "A strategic look at the strengths, weaknesses, opportunities, and threats shaping the U.S. beer market.",
  sections: [
    {
      type: "Strengths",
      headerIcon: <StrengthIcon />,
      headerBgColor: "#0080001A",
      headerIconColor: "#008000",
      borderColor: "#008000",
      cards: [
        {
          icon: <HiKey className="w-5 h-5 text-[#5B6D84]" />,
          title: "Strong Brand Recognition",
          description: "Established breweries like Budweiser, Coors, and Miller have nationwide recognition.",
          label: "Internal"
        },
        {
          icon: <GraphIcon className="w-5 h-5 text-[#5B6D84]" />,
          title: "Craft Beer Boom",
          description: "The growing popularity of craft breweries and microbreweries.",
          label: "Internal"
        },
        {
          icon: <GrEmptyCircle className="w-5 h-5 text-[#5B6D84]" />,
          title: "Diverse Product Offerings",
          description: "Wide range of beer styles (IPAs, lagers, stouts, etc.) catering to varied consumer tastes.",
          label: "Internal"
        },
        {
          icon: <FaUsers className="w-5 h-5 text-[#5B6D84]" />,
          title: "Loyal Customer Base",
          description: "Many beer brands have a dedicated following.",
          label: "Internal"
        },
        {
          icon: <BiDollar className="w-5 h-5 text-[#5B6D84]" />,
          title: "High Profit Margins",
          description: "Premium and craft beers often command higher prices.",
          label: "Internal"
        }
      ]
    },
    {
      type: "Weaknesses",
      headerIcon: <FaTriangleExclamation  className="w-[1.125rem] h-[1.125rem] text-white" />,
      headerBgColor: "#F04F4F1A",
      headerIconColor: "#F04F4F",
      borderColor: "#F04F4F",
      cards: [
        {
          icon: <GrEmptyCircle  className="w-5 h-5 text-[#9CA3AF]" />,
          title: "High Competition",
          description: "Saturated market with numerous players, including craft breweries and global giants.",
          label: "Internal"
        },
        {
          icon: <GraphIcon className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Seasonal Demand",
          description: "Sales often peak during summer and major holidays, leading to uneven revenue streams.",
          label: "Internal"
        },
        {
          icon: <IoShieldHalfOutline className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Health Concerns",
          description: "Increasing awareness of health risks associated with alcohol consumption.",
          label: "Internal"
        },
        {
          icon: <RiGlobalFill className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Dependence on Distribution",
          description: "Reliance on third-party distributors can limit control over product placement.",
          label: "Internal"
        },
        {
          icon: <BiDollar  className="w-5 h-5 text-[#5B6D84]" />,
          title: "High Production Costs",
          description: "Rising costs of raw materials like hops, barley, and water.",
          label: "Internal"
        }
      ]
    },
    {
      type: "Opportunities",
      headerIcon: <FaLightbulb className="w-5 h-5 text-white" />,
      headerBgColor: "#0B2C481A",
      headerIconColor: "#0B2C48",
      borderColor: "#0B2C48",
      cards: [
        {
          icon: <GraphIcon className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Growing Craft Beer Market",
          description: "Continued consumer interest in locally brewed and artisanal beers.",
          label: "External"
        },
        {
          icon: <RiGlobalFill className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Export Potential",
          description: "Expanding into international markets with a taste for American beer.",
          label: "External"
        },
        {
          icon: <FaLeaf className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Non-Alcoholic Beer Trend",
          description: "Rising demand for non-alcoholic and low-alcohol beer options.",
          label: "External"
        },
        {
          icon: <FaBolt  className="w-5 h-5 text-[#9CA3AF]" />,
          title: "E-commerce Growth",
          description: "Online sales and direct-to-consumer delivery channels.",
          label: "External"
        },
        {
          icon: <FaUsers className="w-5 h-5 text-[#5B6D84]" />,
          title: "Collaborations",
          description: "Partnering with other industries (e.g., food, music, or sports) for co-branded products.",
          label: "External"
        }
      ]
    },
    {
      type: "Threats",
      headerIcon: <IoShieldHalfOutline className="w-5 h-5 text-white" />,
      headerBgColor: "#FFD25D1A",
      headerIconColor: "#FFD25D",
      borderColor: "#FFD25D",
      cards: [
        {
          icon: <GraphIcon className="w-5 h-5 text-[#9CA3AF] transform rotate-180" />,
          title: "Economic Downturns",
          description: "Reduced consumer spending during recessions.",
          label: "External"
        },
        {
          icon: <GrEmptyCircle  className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Rising Competition",
          description: "Growth of hard seltzers, spirits, and alternative beverages.",
          label: "External"
        },
        {
          icon: <FaBolt className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Regulatory Changes",
          description: "Stricter alcohol laws or increased taxes on alcoholic beverages.",
          label: "External"
        },
        {
          icon: <IoShieldHalfOutline className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Health Trends",
          description: "Shift toward healthier lifestyles and reduced alcohol consumption.",
          label: "External"
        },
        {
          icon: <PiClockCounterClockwiseBold  className="w-5 h-5 text-[#9CA3AF]" />,
          title: "Supply Chain Disruptions",
          description: "Delays or shortages in raw materials due to global events.",
          label: "External"
        }
      ]
    }
  ]
};
