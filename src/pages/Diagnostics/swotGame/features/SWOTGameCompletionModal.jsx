import React, { useState } from 'react';
import { FaArrowLeft, FaTrophy, FaPlay } from 'react-icons/fa';

const SWOTGameCompletionModal = ({ 
  isOpen, 
  onClose, 
  onPlayAgain, 
  onViewLeaderboard, 
  onBackToMain,
  gameStats = {
    correctPlacements: 10,
    incorrectPlacements: 0,
    timeBonus: 10,
    accuracy: 100
  }
}) => {
  const [playerName, setPlayerName] = useState('');

  if (!isOpen) return null;

  const handleSubmitToLeaderboard = () => {
    if (playerName.trim()) {
      // Handle leaderboard submission logic here
      console.log('Submitting to leaderboard:', playerName);
      // You can add API call here
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-2 sm:p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="text-center py-4 sm:py-6 md:py-8 px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#031F42] mb-1 sm:mb-2">Game Complete!</h2>
          <p className="text-[#5B6D84] text-xs sm:text-sm md:text-sm">Let's See Your SWOT Performance</p>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 px-4 sm:px-6 md:px-8 lg:px-12 mb-6 sm:mb-8">
          {/* Correct Placements */}
          <div className="bg-white border border-b-4 border-[#031F42] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 text-center">
            <div className="text-lg sm:text-xl md:text-xl font-semibold text-[#008000] mb-1">{gameStats.correctPlacements}</div>
            <div className="text-[#5B6D84] text-xs sm:text-xs mb-1 sm:mb-2">Correct Placements</div>
            <div className="text-[#008000] text-xs sm:text-xs">+50 points</div>
          </div>

          {/* Incorrect Placements */}
          <div className="bg-white border border-b-4 border-[#031F42] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 text-center">
            <div className="text-lg sm:text-xl md:text-xl font-semibold text-[#F04F4F] mb-1">{gameStats.incorrectPlacements}</div>
            <div className="text-[#5B6D84] text-xs sm:text-xs mb-1 sm:mb-2">Incorrect Placements</div>
            <div className="text-[#F04F4F] text-xs sm:text-xs">-20 points</div>
          </div>

          {/* Time Bonus */}
          <div className="bg-white border border-b-4 border-[#031F42] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 text-center">
            <div className="text-lg sm:text-xl md:text-xl font-semibold text-[#008000] mb-1">{gameStats.timeBonus}</div>
            <div className="text-[#5B6D84] text-xs sm:text-xs mb-1 sm:mb-2">Time Bonus</div>
            <div className="text-[#008000] text-xs sm:text-xs">+10 points</div>
          </div>

          {/* Accuracy */}
          <div className="bg-white border border-b-4 border-[#031F42] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 text-center">
            <div className="text-lg sm:text-xl md:text-xl font-semibold text-[#008000] mb-1">{gameStats.accuracy}%</div>
            <div className="text-[#5B6D84] text-xs sm:text-xs mb-1 sm:mb-2">Accuracy</div>
            <div className="text-[#5B6D84] text-xs sm:text-xs">Placement Precision</div>
          </div>
        </div>

        {/* Leaderboard Submission */}
        <div className="px-4 sm:px-6 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
            <input
              type="text"
              placeholder="Enter Your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="flex-1 max-w-sm sm:max-w-lg md:max-w-[35.625rem] bg-gray-100 text-xs sm:text-sm md:text-sm rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-[#5B6D84] placeholder-[#5B6D84] focus:outline-none focus:ring-2 focus:ring-[#031F42]"
            />
            <button
              onClick={handleSubmitToLeaderboard}
              className="bg-[#031F42] text-white text-xs sm:text-sm md:text-sm rounded-lg px-4 sm:px-6 py-2 sm:py-3 font-semibold hover:bg-[#1A1A3E] transition-colors w-full sm:w-auto"
            >
              Submit to Leaderboard
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 px-4 sm:px-8 md:px-16 pb-6 sm:pb-8">
          <button
            onClick={onPlayAgain}
            className="bg-[#031F42] text-white rounded-lg px-4 sm:px-8 md:px-12 lg:px-16 py-2.5 sm:py-3 text-xs sm:text-sm md:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1A1A3E] transition-colors"
          >
            {/* <FaPlay className="w-4 h-4" /> */}
            Play Again
          </button>
          
          <button
            onClick={onViewLeaderboard}
            className="bg-white border border-[#031F42] text-[#031F42] text-[0.875rem] rounded-lg px-16 py-3 font-semibold hover:bg-gray-50 transition-colors"
          >
            View Leaderboard
          </button>
          
          <button
            onClick={onBackToMain}
            className="bg-white border border-[#031F42] text-[#031F42] text-[0.875rem] rounded-lg px-16 py-3 font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
          >
            {/* <FaArrowLeft className="w-4 h-4" /> */}
            Back to Main Page
          </button>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl text-[#5B6D84] hover:text-[#031F42] transition-colors"
          aria-label="Close"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default SWOTGameCompletionModal;
