import React from 'react'

const ViewRules = () => {
  return (
    <div className="py-4 pr-4 pl-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
        {/* Objective */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">@</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Objective
            </h3>
          </div>
          <p className="text-sm leading-relaxed">
            The goal of the crossword puzzle is to test and expand participants' knowledge of terms commonly used in the beer industry. Players will solve clues to fill in the crossword grid with the correct brewing-related terms.
          </p>
        </div>

        {/* Participants */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">👑</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Participants
            </h3>
          </div>
          <p className="text-sm leading-relaxed">
            The game can be played solo or in groups. For group play, divide participants into teams.
          </p>
        </div>

        {/* Set-Up */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">⚙</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Set-Up
            </h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>1 Crossword Grid</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Interactive grid (10x10, 15x15 depending on level)</li>
              </ul>
            </li>
            <li><strong>3 Materials Needed</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Digital crossword grid, optional timer</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Clues */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-3" style={{ color: '#031F42' }}>
            Clues
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>2 Clues</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Side panel with clues (definitions, descriptions, or fun facts)</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* How to Play */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">▶</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              How to Play
            </h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>1 Distribute the Puzzle</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Distribute puzzle (on-screen)</li>
              </ul>
            </li>
            <li><strong>3 Use Brewing Knowledge</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Use brewing knowledge to solve, hints optional</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Read the Clues */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-3" style={{ color: '#031F42' }}>
            Read the Clues
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>2 Read the Clues</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Read clues and fill answers in crossword grid</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Time Limit */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">⏱</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Time Limit (Optional)
            </h3>
          </div>
          <p className="text-sm leading-relaxed">
            Optional time limit (e.g., 20 mins)
          </p>
        </div>

        {/* Hints */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">💡</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Hints (Optional)
            </h3>
          </div>
          <p className="text-sm leading-relaxed">
            Optional hints (first letter reveal)
          </p>
        </div>

        {/* Scoring */}
        <div className="bg-gray-50 p-4 rounded-lg md:col-span-2">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">⭐</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Scoring
            </h3>
          </div>
          <div className="text-sm space-y-2">
            <p>Points scale by level difficulty. Bonus for fast completion / challenging terms.</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>Correct Answers</strong>
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li>+1 per correct word</li>
                </ul>
              </li>
              <li><strong>Bonus Points</strong>
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li>Bonus for time completion or hard clues</li>
                </ul>
              </li>
              <li><strong>Penalties (Optional)</strong>
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li>Penalties for wrong answers or hints</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* Winning */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-yellow-600 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">🏆</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Winning
            </h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>Highest Score</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Highest score wins</li>
              </ul>
            </li>
            <li><strong>Tie-Breaker</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Tie-breaker: bonus brewing question</li>
              </ul>
            </li>
            <li><strong>Advanced levels</strong>
              <ul className="list-disc list-inside ml-4 mt-1">
                <li>Extra rewards for creativity/accuracy</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Gameplay (All Levels) */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center mr-3">
              <span className="text-white text-sm font-bold">📊</span>
            </div>
            <h3 className="font-semibold text-lg" style={{ color: '#031F42' }}>
              Gameplay (All Levels)
            </h3>
          </div>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Same core rules as Level 1</li>
            <li>Higher levels: more complex grids, less hints, bonus for explanations</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ViewRules