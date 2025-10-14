import React, { useEffect } from "react";
import { GrRefresh } from "react-icons/gr";

const GameComplete = ({
  userRanking,
  correctRanking,
  onPlayAgain,
  onBackToMenu,
  onViewLeaderboard,
}) => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Sample data - in real app this would come from props or state
  const gameStats = {
    totalScore: 498,
    correctPositions: "4/8",
    timeTaken: "1:30",
  };

  const userRankingData = userRanking || [
    { position: 1, brand: "Heineken", isCorrect: true },
    { position: 2, brand: "Budweiser", isCorrect: true },
    { position: 3, brand: "Guinness", isCorrect: false },
    { position: 4, brand: "Stella Artois", isCorrect: true },
    { position: 5, brand: "Corona", isCorrect: false },
    { position: 6, brand: "Beck's", isCorrect: true },
    { position: 7, brand: "Miller Lite", isCorrect: false },
    { position: 8, brand: "Carlsberg", isCorrect: false },
  ];

  const correctRankingData = correctRanking || [
    { position: 1, brand: "Heineken" },
    { position: 2, brand: "Budweiser" },
    { position: 3, brand: "Corona" },
    { position: 4, brand: "Stella Artois" },
    { position: 5, brand: "Guinness" },
    { position: 6, brand: "Beck's" },
    { position: 7, brand: "Carlsberg" },
    { position: 8, brand: "Miller Lite" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Central Results Panel */}
      <div className="max-w-6xl mx-auto py-8">
        {/* Top Header */}
        <div className="bg-[#0A2342] text-white text-center py-6 rounded-t-lg ">
          <h1 className="text-2xl md:text-3xl font-bold">Game Complete!</h1>
        </div>
        <div className="bg-white rounded-b-lg shadow-lg border border-gray-200 p-8">
          {/* Score Summary Box */}
          <div className="bg-white rounded-lg p-6 mb-8 border border-b-4 border-primary max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-[#0A2342] mb-2">
                  {gameStats.totalScore}
                </div>
                <div className="text-sm text-[#5B6D84]">Total Score</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#0A2342] mb-2">
                  {gameStats.correctPositions}
                </div>
                <div className="text-sm text-[#5B6D84]">
                  Corrected Positions
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#0A2342] mb-2">
                  {gameStats.timeTaken}
                </div>
                <div className="text-sm text-[#5B6D84]">Time Taken</div>
              </div>
            </div>
          </div>

          {/* Ranking Comparison Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Your Ranking */}
            <div>
              <h3 className="text-xl font-bold text-[#0A2342] mb-4">
                Your Ranking
              </h3>
              <div className="space-y-3">
                {userRankingData.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      item.isCorrect
                        ? "bg-[#0080004D] border-[#0080004D]"
                        : "bg-[#F04F4F33] border-[#F04F4F33]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-white text-[#0A2342] rounded-full flex items-center justify-center font-bold text-sm">
                        {item.position.toString().padStart(2, "0")}
                      </span>
                      <span className="font-medium text-[#0A2342]">
                        {item.brand}
                      </span>
                    </div>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center">
                      {item.isCorrect ? (
                        <svg
                          className="w-6 h-6 text-[#008000]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-6 h-6 text-[#F04F4F]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Correct Ranking */}
            <div>
              <h3 className="text-xl font-bold text-[#0A2342] mb-4">
                Correct Ranking
              </h3>
              <div className="space-y-3">
                {correctRankingData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-[#031F420A] border border-[#031F4226]"
                  >
                    <div className="w-8 h-8 bg-[#0A2342] text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {item.position.toString().padStart(2, "0")}
                    </div>
                    <span className="font-semibold text-[#0A2342]">
                      {item.brand}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <button
              onClick={onPlayAgain}
              className="flex-1 bg-gray-100 text-[#0A2342] py-3 px-6 rounded-lg border border-[#0A2342] font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors max-w-[200px]"
            >
              Play Again
              <GrRefresh className="w-5 h-5 rotate-135 " />
            </button>
            <button
              onClick={onBackToMenu}
              className="flex-1 bg-[#0A2342] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#1A1A3E] transition-colors max-w-[200px]"
            >
              Back To Menu
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Call to Action Panel */}
      <div className="bg-[#0A2342] max-w-6xl rounded-3xl mx-auto text-white text-center py-8 mt-8">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-[30px] font-semibold mb-4">
            Think You Can Do Better?
          </h2>
          <p className="text-md mb-8 max-w-2xl mx-auto">
            Join the competition by Sharing your results to social media. Top
            performers each month win exclusive beer tasting prizes. Share your
            results and challenge fellow beer enthusiasts!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onViewLeaderboard}
              className="bg-[#0A2342] border-2 border-white text-white py-3 px-8 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-white hover:text-[#0A2342] transition-colors"
            >
              View Leaderboard
              <GrRefresh className="w-5 h-5 rotate-135 " />
            </button>
            <button className="bg-white text-[#0A2342] py-3 px-8 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Share Results to Social Media
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameComplete;
