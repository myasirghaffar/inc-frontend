import React from 'react'

const CategoriesSection = () => {
  const categories = [
    {
      title: "Brewing Puzzles",
      description: "Master the art and science of brewing through three progressive levels - from basic brewing terms to advanced fermentation science.",
      levels: [
        { number: 1, label: "Level 1: Beginner", terms: "(10 terms)", color: "#008000" },
        { number: 2, label: "Level 2: Intermediate", terms: "(10 terms)", color: "#FFD25D" },
        { number: 3, label: "Level 3: Advanced", terms: "(10 terms)", color: "#F04F4F" }
      ]
    },
    {
      title: "Distribution Puzzles", 
      description: "Learn the business side of beer through three levels covering distribution, logistics, and industry regulations.",
      levels: [
        { number: 1, label: "Level 1: Beginner", terms: "(10 terms)", color: "#008000" },
        { number: 2, label: "Level 2: Intermediate", terms: "(10 terms)", color: "#FFD25D" },
        { number: 3, label: "Level 3: Advanced", terms: "(10 terms)", color: "#F04F4F" }
      ]
    }
  ]

  return (
    <div className="w-full bg-[#EAEAEA3D] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-semibold mb-4"
            style={{ color: '#031F42' }}
          >
            Categories
          </h2>
          <p 
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#6B7280' }}
          >
            Test your brewing knowledge and discover what makes beer come alive.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-md transition-shadow duration-300 text-left"
            >
              {/* Card Title */}
              <h3 
                className="text-[1.375rem] font-semibold mb-4 text-left"
                style={{ color: '#031F42' }}
              >
                {category.title}
              </h3>
              
              {/* Card Description */}
              <p className="text-sm mb-6 text-left text-[#6B7280]">
                {category.description}
              </p>
              
              {/* Levels Section */}
              <div className="space-y-4 text-left">
                {category.levels.map((level, levelIndex) => (
                  <div key={levelIndex} className="flex items-start gap-4 text-left">
                    {/* Level Badge */}
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: level.color }}
                    >
                      {level.number}
                    </div>
                    
                    {/* Level Text */}
                    <div className="flex-1 text-left mt-2">
                      <div 
                        className="text-sm text-left text-[#374151] font-semibold"
                      >
                        {level.label.split(':')[0]}:
                      </div>
                      <div 
                        className="text-sm mt-1 text-left text-normal text-[#6B7280] "
                      >
                        {level.label.split(':')[1].trim()} {level.terms}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategoriesSection