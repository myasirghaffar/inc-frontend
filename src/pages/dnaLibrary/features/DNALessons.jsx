import React from "react";
import DNALessonCard from "./DNALessonCard";

const DNALessons = () => {
  const lessons = [
    {
      number: 1,
      title: "Adopt a Holistic View",
      description: "Understand how each department contributes to the overall success of the business ecosystem.",
      cardColor: "bg-gradient-to-br from-blue-50 to-blue-100",
      badgeBgColor: "bg-blue-600"
    },
    {
      number: 2,
      title: "Foster Communication",
      description: "Regular updates and meetings ensure everyone is aligned with business objectives and strategies.",
      cardColor: "bg-gradient-to-br from-green-50 to-green-100",
      badgeBgColor: "bg-green-600"
    },
    {
      number: 3,
      title: "Invest in Partnerships",
      description: "Suppliers, distributors, and retailers are as critical as internal teams for success.",
      cardColor: "bg-gradient-to-br from-purple-50 to-purple-100",
      badgeBgColor: "bg-purple-600"
    },
    {
      number: 4,
      title: "Leverage Data",
      description: "Analytics can act as the genetic code that informs smarter business decisions and strategies.",
      cardColor: "bg-gradient-to-br from-orange-50 to-orange-100",
      badgeBgColor: "bg-orange-600"
    },
    {
      number: 5,
      title: "Adapt to Evolve",
      description: "Just as DNA mutations lead to evolution, businesses should innovate to remain competitive.",
      cardColor: "bg-gradient-to-br from-pink-50 to-pink-100",
      badgeBgColor: "bg-pink-600"
    },
    {
      number: 6,
      title: "Maintain Balance",
      description: "Ensure all strands work in harmony to create a robust and thriving business operation.",
      cardColor: "bg-gradient-to-br from-cyan-50 to-cyan-100",
      badgeBgColor: "bg-cyan-600"
    }
  ];

  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Lessons from the DNA Model
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Strategic insights for businesses across industries—especially breweries.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <DNALessonCard
              key={lesson.number}
              number={lesson.number}
              title={lesson.title}
              description={lesson.description}
              cardColor={lesson.cardColor}
              badgeBgColor={lesson.badgeBgColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DNALessons;
