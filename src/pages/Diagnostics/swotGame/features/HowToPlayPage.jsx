import React from 'react'
import Banner from '../../../../components/banner'
import { FaArrowLeft } from 'react-icons/fa'
import { FaInfoCircle } from 'react-icons/fa'

const HowToPlayPage = ({ onBackToMenu }) => {
  const instructions = [
    {
      number: 1,
      title: "Drag and Drop",
      description: "Drag cards to the correct SWOT quadrant"
    },
    {
      number: 2,
      title: "Score Points",
      description: "+5 for correct, -2 for incorrect placement"
    },
    {
      number: 3,
      title: "Beat the Clock",
      description: "Complete all 40 cards within 5 minutes"
    },
    {
      number: 4,
      title: "Climb Leaderboard",
      description: "Compete with others for the top score"
    }
  ]

  return (
    <div>
      <Banner 
        tagLine={`How to Play`} 
        title={`SWOT Challenge Instructions`} 
        pageName={`How to Play`} 
      />
      
      <div className="bg-white px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-[2.5rem] sm:text-[2.1875rem] md:text-[2.5rem] font-semibold text-[#031F42] mb-4">
              How to Play
            </h1>
            <p className="text-[#5B6D84] text-[1rem] font-normal">
              Follow these simple steps to play, score points, and climb the leaderboard.
            </p>
          </div>

          {/* Instructions Section */}
          <div className="bg-[#EAEAEAB0] rounded-xl p-8 mb-8">
            {/* Instructions Header */}
            <div className="flex items-center mb-8">
              <div className="bg-[#14213D] rounded-full w-8 h-8 flex items-center justify-center mr-3">
                <FaInfoCircle className="text-white w-5 h-5" />
              </div>
              <h2 className="text-[1.25rem] sm:text-[1.5rem] font-semibold text-[#031F42]">
                Instructions
              </h2>
            </div>

            {/* Instructions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {instructions.map((instruction) => (
                <div
                  key={instruction.number}
                  className="bg-white rounded-xl p-3"
                >
                  {/* Step Number and Title in same line */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-[#14213D] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold text-[1rem]">{instruction.number}</span>
                    </div>
                    <h3 className="text-[#031F42] font-semibold text-[0.875rem]">
                      {instruction.title}
                    </h3>
                  </div>

                  {/* Step Description */}
                  <p className="text-[#5B6D84] text-[0.875rem] ml-[2.625rem] font-normal">
                    {instruction.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Back to Menu Button */}
          <div className="flex justify-center">
            <button
              onClick={onBackToMenu}
              className="bg-[#14213D] text-white rounded-lg px-6 py-3 font-semibold text-[16px] flex items-center gap-2 hover:bg-[#0F1A2E] transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowToPlayPage
