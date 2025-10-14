import React, { useState } from "react";
import StartGameOne from "./StartGameOne";
import StartGameTwo from "./StartGameTwo";
import GameComplete from "./GameComplete";
import Leaderboard from "./Leaderboard";

const GameMain = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [showGameComplete, setShowGameComplete] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [userRanking, setUserRanking] = useState(null);

  const handlePlayAgain = () => {
    setGameStarted(false);
    setShowGameComplete(false);
    setShowLeaderboard(false);
    setUserRanking(null);
  };

  const handleBackToHome = () => {
    setGameStarted(false);
    setShowGameComplete(false);
    setShowLeaderboard(false);
    setUserRanking(null);
  };

  const handleSubmitRanking = (ranking) => {
    setUserRanking(ranking);
    setShowGameComplete(true);
  };

  const handleViewLeaderboard = () => {
    setShowLeaderboard(true);
  };

  if (showLeaderboard) {
    return (
      <Leaderboard
        onPlayAgain={handlePlayAgain}
        onBackToHome={handleBackToHome}
      />
    );
  }

  if (showGameComplete) {
    return (
      <GameComplete
        userRanking={userRanking}
        onPlayAgain={handlePlayAgain}
        onBackToMenu={handleBackToHome}
        onViewLeaderboard={handleViewLeaderboard}
      />
    );
  }

  return (
    <div>
      {gameStarted ? (
        <StartGameTwo
          setShowGameComplete={setShowGameComplete}
          onSubmitRanking={handleSubmitRanking}
        />
      ) : (
        <StartGameOne setGameStarted={setGameStarted} />
      )}
    </div>
  );
};

export default GameMain;
