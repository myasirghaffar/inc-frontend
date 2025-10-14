import React from 'react'
import { building} from '../../../../assests/images/images'
import { cardsIcon2 } from '../../../../assests/icons/icons'

// Industry data array
const industryData = [
  {
    id: 1,
    title: "Full Beer Industry",
    description: "Complete analysis of the entire beer market including major brands and market dynamics",
    difficulty: "Easy",
    difficultyColor: "bg-white",
    cards: "40 cards",
    time: "5mins",
    background: "bg-[#FFD25D]",
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={building || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
  },
  {
    id: 2,
    title: "Microbreweries",
    description: "Focus on small-scale, independent breweries and craft beer market challenges",
    difficulty: "Hard",
    difficultyColor: "bg-[#F3F3F3]",
    cards: "40 cards",
    time: "5mins",
    background: "bg-white",
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={building || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
  },
  {
    id: 3,
    title: "Beer Distribution",
    description: "Supply chain, logistics, and distribution network analysis for beer industry",
    difficulty: "Medium",
    difficultyColor: "bg-[#F3F3F3]",
    cards: "40 cards",
    time: "5mins",
    background: "bg-white",
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={building || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
  },
  {
    id: 4,
    title: "On-Premise Retail",
    description: "Bars, clubs, restaurants, and venues that serve beer for on-site consumption",
    difficulty: "Easy",
    difficultyColor: "bg-[#F3F3F3]",
    cards: "40 cards",
    time: "5mins",
    background: "bg-white",
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={building || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
  },
  {
    id: 5,
    title: "Off-Premise Retail",
    description: "Liquor stores, grocery chains, and convenience stores selling beer for takeaway",
    difficulty: "Hard",
    difficultyColor: "bg-[#F3F3F3]",
    cards: "40 cards",
    time: "5mins",
    background: "bg-white",
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={building || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
  }
]

const ChooseIndustrySection = ({ onStartChallenge }) => {
  return (
    <div className="bg-white px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-[1.125rem] sm:text-[1.25rem] md:text-[1.5rem] font-semibold text-[#031F42] mb-4">
            Choose your Industry
          </h2>
          <p className="text-[#5B6D84] text-[14px] sm:text-[16px] font-normal max-w-4xl">
            Choose your field, place your cards, and aim for the leaderboard.
          </p>
        </div>

        {/* Industry Cards Grid - Responsive layout */}
        <div className="space-y-6">
          {/* First 3 cards - hidden on desktop, shown on mobile/tablet */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:hidden">
            {industryData.map((industry) => (
              <div
                key={industry.id}
                className={`
                  ${industry.background} 
                  rounded-xl 
                  ${industry.background === "bg-white" ? "border border-[#031F4270]" : ""} 
                  p-6 flex flex-col relative hover:shadow-lg transition-shadow
                `}
              >
                {/* Difficulty Tag */}
                <div className="absolute top-4 right-4">
                  <span className={`${industry.difficultyColor} text-primary px-3 py-1 rounded-full text-[0.625rem] font-normal`}>
                    {industry.difficulty}
                  </span>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="bg-[#14213D] rounded-full w-16 h-16 flex items-center justify-center text-white">
                    {industry.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[18px] font-semibold text-[#031F42] mb-3 text-center">
                  {industry.title}
                </h3>

                {/* Description */}
                <p className="text-[#5B6D84] text-[14px] font-normal mb-4 text-center flex-1">
                  {industry.description}
                </p>

                {/* Details */}
                <div className="flex items-center justify-center gap-6 mb-4">
                  <div className="flex items-center gap-2">
                    <img src={cardsIcon2} alt="Cards" className="text-[#031F42] w-3 h-3 md:w-4 md:h-4 mr-1" />
                    <span className="text-[#5B6D84] text-[12px] font-normal">{industry.cards}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#031F42"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12,6 12,12 16,14" />
                    </svg>
                    <span className="text-[#5B6D84] text-[12px] font-normal">{industry.time}</span>
                  </div>
                </div>

                {/* Start Challenge Button */}
                <button 
                  onClick={() => onStartChallenge(industry)}
                  className="w-full bg-[#14213D] text-white rounded-lg py-3 font-semibold text-[14px] hover:bg-[#0F1A2E] transition-colors"
                >
                  Start Challenge
                </button>
              </div>
            ))}
          </div>

          {/* Desktop layout - First row 3 cards */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6">
            {industryData.slice(0, 3).map((industry) => (
              <div
                key={industry.id}
                className={`
                  ${industry.background} 
                  rounded-xl 
                  ${industry.background === "bg-white" ? "border border-[#031F4270]" : ""} 
                  p-6 flex flex-col relative hover:shadow-lg transition-shadow
                `}
              >
                {/* Difficulty Tag */}
                <div className="absolute top-4 right-4">
                  <span className={`${industry.difficultyColor} text-primary px-3 py-1 rounded-full text-[0.625rem] font-normal`}>
                    {industry.difficulty}
                  </span>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="bg-[#14213D] rounded-full w-16 h-16 flex items-center justify-center text-white">
                    {industry.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[18px] font-semibold text-[#031F42] mb-3 text-center">
                  {industry.title}
                </h3>

                {/* Description */}
                <p className="text-[#5B6D84] text-[14px] font-normal mb-4 text-center flex-1">
                  {industry.description}
                </p>

                {/* Details */}
                <div className="flex items-center justify-center gap-6 mb-4">
                  <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.46041 1.5C7.28708 1.5 7.11374 1.54 6.94708 1.6L2.04041 3.63333C1.71425 3.7669 1.45449 4.02452 1.31822 4.34956C1.18195 4.67459 1.18034 5.04044 1.31374 5.36667L4.62041 13.3333C4.71808 13.575 4.88443 13.7827 5.09889 13.9308C5.31335 14.0789 5.56651 14.1609 5.82708 14.1667C6.00041 14.1667 6.18041 14.1467 6.35374 14.0667L11.2671 12.0333C11.5042 11.9327 11.7075 11.7661 11.8529 11.5535C11.9982 11.3408 12.0795 11.0908 12.0871 10.8333C12.0937 10.6667 12.0604 10.4733 12.0004 10.3L8.66708 2.33333C8.57316 2.08914 8.40775 1.87896 8.19246 1.73028C7.97718 1.58161 7.72204 1.50135 7.46041 1.5ZM9.78041 1.5L12.0804 7.06667V2.83333C12.0804 2.47971 11.9399 2.14057 11.6899 1.89052C11.4398 1.64048 11.1007 1.5 10.7471 1.5M13.4204 2.52667V8.54667L15.0404 4.64C15.1068 4.47851 15.1407 4.3055 15.1401 4.13089C15.1395 3.95627 15.1045 3.7835 15.037 3.62246C14.9694 3.46143 14.8708 3.3153 14.7467 3.19247C14.6226 3.06964 14.4755 2.97251 14.3137 2.90667M7.46041 2.81333L10.7804 10.8267L5.85374 12.8667L2.53374 4.86" fill="#031F42"/>
</svg>

                    {/* <img src={cardsIcon2} alt="Cards" className="text-[#031F42] w-3 h-3 md:w-4 md:h-4 mr-1" /> */}
                    <span className="text-[#5B6D84] text-[12px] font-normal">{industry.cards}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#031F42"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12,6 12,12 16,14" />
                    </svg>
                    <span className="text-[#5B6D84] text-[12px] font-normal">{industry.time}</span>
                  </div>
                </div>

                {/* Start Challenge Button */}
                <button 
                  onClick={() => onStartChallenge(industry)}
                  className="w-full bg-[#14213D] text-white rounded-lg py-3 font-semibold text-[14px] hover:bg-[#0F1A2E] transition-colors"
                >
                  Start Challenge
                </button>
              </div>
            ))}
          </div>

          {/* Desktop layout - Second row 2 cards centered */}
          <div className="hidden lg:flex justify-center">
            <div className="grid grid-cols-2 gap-6 max-w-4xl">
              {industryData.slice(3, 5).map((industry) => (
                <div
                  key={industry.id}
                  className={`${industry.background} rounded-xl border border-[#031F4270] p-6 flex flex-col relative hover:shadow-lg transition-shadow`}
                >
                  {/* Difficulty Tag */}
                  <div className="absolute top-4 right-4">
                    <span className={`${industry.difficultyColor} text-primary px-3 py-1 rounded-full text-[0.625rem] font-normal`}>
                      {industry.difficulty}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="bg-[#14213D] rounded-full w-16 h-16 flex items-center justify-center text-white">
                      {industry.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-[18px] font-semibold text-[#031F42] mb-3 text-center">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#5B6D84] text-[14px] font-normal mb-4 text-center flex-1">
                    {industry.description}
                  </p>

                  {/* Details */}
                  <div className="flex items-center justify-center gap-6 mb-4">
                    <div className="flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.46041 1.5C7.28708 1.5 7.11374 1.54 6.94708 1.6L2.04041 3.63333C1.71425 3.7669 1.45449 4.02452 1.31822 4.34956C1.18195 4.67459 1.18034 5.04044 1.31374 5.36667L4.62041 13.3333C4.71808 13.575 4.88443 13.7827 5.09889 13.9308C5.31335 14.0789 5.56651 14.1609 5.82708 14.1667C6.00041 14.1667 6.18041 14.1467 6.35374 14.0667L11.2671 12.0333C11.5042 11.9327 11.7075 11.7661 11.8529 11.5535C11.9982 11.3408 12.0795 11.0908 12.0871 10.8333C12.0937 10.6667 12.0604 10.4733 12.0004 10.3L8.66708 2.33333C8.57316 2.08914 8.40775 1.87896 8.19246 1.73028C7.97718 1.58161 7.72204 1.50135 7.46041 1.5ZM9.78041 1.5L12.0804 7.06667V2.83333C12.0804 2.47971 11.9399 2.14057 11.6899 1.89052C11.4398 1.64048 11.1007 1.5 10.7471 1.5M13.4204 2.52667V8.54667L15.0404 4.64C15.1068 4.47851 15.1407 4.3055 15.1401 4.13089C15.1395 3.95627 15.1045 3.7835 15.037 3.62246C14.9694 3.46143 14.8708 3.3153 14.7467 3.19247C14.6226 3.06964 14.4755 2.97251 14.3137 2.90667M7.46041 2.81333L10.7804 10.8267L5.85374 12.8667L2.53374 4.86" fill="#031F42"/>
</svg>

                      {/* <img src={cardsIcon2} alt="Cards" className="text-[#031F42] w-3 h-3 md:w-4 md:h-4 mr-1" /> */}
                      <span className="text-[#5B6D84] text-[12px] font-normal">{industry.cards}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#031F42"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12,6 12,12 16,14" />
                      </svg>
                      <span className="text-[#5B6D84] text-[12px] font-normal">{industry.time}</span>
                    </div>
                  </div>

                  {/* Start Challenge Button */}
                  <button 
                    onClick={() => onStartChallenge(industry)}
                    className="w-full bg-[#14213D] text-white rounded-lg py-3 font-semibold text-[14px] hover:bg-[#0F1A2E] transition-colors"
                  >
                    Start Challenge
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChooseIndustrySection
