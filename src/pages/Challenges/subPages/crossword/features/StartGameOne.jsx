import React  from 'react'
import CardsSection from './CardsSection'
import CategoriesSection from './CategoriesSection'

const StartGameOne = ({setGameStarted}) => {
  return (
    <>
    <div className="max-w-6xl mx-auto text-center space-y-12 mb-20">
    {/* Main Title */}
    <h1 className="text-[26px] md:text-[32px] lg:text-[40px] font-semibold text-[#0A2342] leading-tight">
    Game Objective
    </h1>
    
    {/* Description Text */}
    <p className="text-base md:text-lg text-[#5B6D84] leading-relaxed mx-auto">
    The goal of the crossword puzzle is to test and expand participants' knowledge of terms commonly used in the beer industry. Players will solve clues to fill in the crossword grid with the correct brewing-related terms.
    </p>
    
    
  </div>

  <div>
      <CardsSection />
    </div>
    

  <div>
      <CategoriesSection /> 
    </div>    
    </>
  )
}

export default StartGameOne