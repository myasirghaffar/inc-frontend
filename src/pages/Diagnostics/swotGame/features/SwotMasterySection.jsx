import React from 'react'
import { FaRegClock } from 'react-icons/fa6'
import { cardsIcon } from '../../../../assests/icons/icons'
import { FaRegStar } from 'react-icons/fa'
import { CiTrophy } from 'react-icons/ci'

const SwotMasterySection = ({ onShowLeaderboard, onShowHowToPlay }) => {
  return (
    <div className="bg-white px-4 pt-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
          <div className="flex-1">
            <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-[#031F42] mb-4">
              SWOT Mastery Challenge
            </h2>
            <p className="text-[#5B6D84] text-[14px] sm:text-[16px] font-normal max-w-4xl">
              Sort each SWOT factor into the right category before time runs out. Challenge your speed, accuracy, and industry knowledge — then see how you rank against other players!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-0 lg:ml-8">
            <button 
              onClick={onShowHowToPlay}
              className="bg-white text-primary border border-primary rounded-lg px-4 py-2 font-semibold text-[1rem] sm:text-[1rem] hover:bg-gray-50 transition-colors"
            >
              How to play
            </button>
             <button 
               onClick={onShowLeaderboard}
               className="bg-[#14213D] text-white rounded-lg px-4 py-2 font-semibold text-[1rem] sm:text-[1rem] flex items-center gap-2 hover:bg-[#0F1A2E] transition-colors"
             >
               <CiTrophy className="text-white w-[1.375rem] h-[1.375rem] stroke-[0.5px]" />
               Leaderboard
             </button>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="bg-[#EAEAEAB0] rounded-xl p-6 flex flex-col items-center text-center">
            <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center mb-3">
            <FaRegClock className="text-[#FFD25D] w-5 h-5" />
            </div>
            <h3 className="text-[18px] font-semibold text-[#031F42] mb-1">5 Minutes</h3>
            <p className="text-[#5B6D84] text-[14px] font-normal">Time Limit</p>
          </div>

          <div className="bg-[#EAEAEAB0] rounded-xl p-6 flex flex-col items-center text-center">
            <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center mb-3">
              <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img
          src={cardsIcon}
          alt="Completed Assessments"
          className="w-6 h-6"
        />
      </div>

            </div>
            <h3 className="text-[18px] font-semibold text-[#031F42] mb-1">40 Cards</h3>
            <p className="text-[#5B6D84] text-[14px] font-normal">Total Items</p>
          </div>

          <div className="bg-[#EAEAEAB0] rounded-xl p-6 flex flex-col items-center text-center">
            <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center mb-3">
      <FaRegStar className="text-[#FFD25D] w-7 h-7 border border-[#FFD25D] rounded-full p-1" />
            </div>
            <h3 className="text-[18px] font-semibold text-[#031F42] mb-1">+5 Points</h3>
            <p className="text-[#5B6D84] text-[14px] font-normal">Correct Answer</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SwotMasterySection
