import React from "react";
import FoundationalStrandCard from "./FoundationalStrandCard";
import { 
  FaBox, 
  FaFlask, 
  FaDollarSign, 
  FaTruck, 
  FaBullhorn, 
  FaBookOpen 
} from "react-icons/fa";

const FoundationalStrands = () => {
  const strands = [
    {
      icon: FaBox,
      title: "Suppliers",
      subtitle: "The Source of Quality Ingredients",
      description: "Every great beer starts with its ingredients. Suppliers are the roots from which breweries source their hops, barley, yeast, and other essentials.",
      iconBgColor: "#22C55E", // Green
      borderColor: "#031F42" // Green
    },
    {
      icon: FaFlask,
      title: "Operations",
      subtitle: "Brewing Expertise & Management",
      description: "Where science and craft meet. The brewing process combines the art of recipe creation with cutting-edge brewing technology.",
      iconBgColor: "#3B82F6", // Blue
      borderColor: "#031F42" // Blue
    },
    {
      icon: FaDollarSign,
      title: "Finance & Admin",
      subtitle: "The Stabilizing Framework",
      description: "Every successful business needs a strong financial framework to manage costs, allocate resources, and fuel growth.",
      iconBgColor: "#8B5CF6", // Purple
      borderColor: "#031F42" // Purple
    },
    {
      icon: FaTruck,
      title: "Distribution",
      subtitle: "Connecting to Customers",
      description: "Effective distribution networks connect with wholesalers, retailers, and ultimately, customers across various markets.",
      iconBgColor: "#F97316", // Orange
      borderColor: "#031F42" // Orange
    },
    {
      icon: FaBullhorn,
      title: "Marketing",
      subtitle: "Branding & Storytelling",
      description: "Creating an emotional connection through heritage-focused storytelling and sustainability-led messaging.",
      iconBgColor: "#EC4899", // Pink
      borderColor: "#031F42" // Pink
    },
    {
      icon: FaBookOpen,
      title: "Education",
      subtitle: "Transparency & Trust",
      description: "Building trust through transparency about ingredients, sourcing, and sustainable production processes.",
      iconBgColor: "#1E40AF", // Darker Blue
      borderColor: "#031F42" // Darker Blue
    }
  ];

  return (
    <section className="bg-[#EAEAEA3D] py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary mb-4">
            The Foundational Strands
          </h2>
          <p className="text-lg text-secondary max-w-3xl mx-auto">
            Each strand represents a critical component that intertwines to create the complete business ecosystem.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {strands.map((strand, index) => (
            <FoundationalStrandCard
              key={index}
              icon={strand.icon}
              title={strand.title}
              subtitle={strand.subtitle}
              description={strand.description}
              iconBgColor={strand.iconBgColor}
              borderColor={strand.borderColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoundationalStrands;
