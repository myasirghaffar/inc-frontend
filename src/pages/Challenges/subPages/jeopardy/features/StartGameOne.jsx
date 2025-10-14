import React  from 'react'

const StartGameOne = ({setGameStarted}) => {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-12 mb-20">
    {/* Main Title */}
    <h1 className="text-[26px] md:text-[32px] lg:text-[40px] font-semibold text-[#0A2342] leading-tight">
      Jeopardy Game
    </h1>
    
    {/* Description Text */}
    <p className="text-base md:text-lg text-[#5B6D84] leading-relaxed mx-auto">
      Put your beer industry knowledge to the test in this exciting challenge. Click below to start the game and begin your journey.
    </p>
    
    {/* Button Container */}
    <div className="flex justify-center">
      <div className="bg-[#0A2342] rounded-xl p-1 shadow-lg h-[120px] w-[315px] flex items-center justify-center">
        <button onClick={() => setGameStarted(true)} className="bg-white text-[#031F42] font-semibold px-8 py-4 rounded-md text-base hover:bg-gray-50 hover:text-[#031F42]">
          Start Game
        </button>
      </div>
    </div>
  </div>
  )
}

export default StartGameOne