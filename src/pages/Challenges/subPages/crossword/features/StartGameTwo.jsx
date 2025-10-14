import React, { useState, useEffect, useCallback } from "react";
import gameperson1 from "../../../../../assests/images/gameperson1.png";
import gameperson2 from "../../../../../assests/images/gameperson2.png";
import gameperson3 from "../../../../../assests/images/gameperson3.png";
import gameperson4 from "../../../../../assests/images/gameperson4.png";
import gameperson5 from "../../../../../assests/images/gameperson5.png";

const StartGameTwo = () => {
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(12);
  const [timerActive, setTimerActive] = useState(false);
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(new Set());
  const [showScoreUpdate, setShowScoreUpdate] = useState(false);
  const [scoreChange, setScoreChange] = useState(0);

  const categories = [
    "Human Resources",
    "Merchandising",
    "Beer Conversions",
    "Beer Acronyms",
    "Business Etiquette",
    "BreakThru Standards",
  ];

  const dollarValues = ["$100", "$200", "$300", "$400", "$500"];

  const [teams, setTeams] = useState([
    { name: "Greg's Team", score: 0, scoreChange: 0, avatar: gameperson1 },
    { name: "Nick's Team", score: 0, scoreChange: 0, avatar: gameperson2 },
    { name: "Nate's Team", score: 0, scoreChange: 0, avatar: gameperson3 },
    { name: "Scott's Team", score: 0, scoreChange: 0, avatar: gameperson4 },
    { name: "Tom's Team", score: 0, scoreChange: 0, avatar: gameperson5 },
  ]);

  // Sample question data
  const getQuestionData = (category, value) => {
    if (category === "Human Resources" && value === "$100") {
      return {
        question:
          "Adverse treatment based on race, origin, color, sex, age, etc.",
        options: [
          "What is Defamation?",
          "What is Discrimination?",
          "What is Diversity?",
          "What is Differentiation?",
        ],
        correctAnswer: "What is Discrimination?",
      };
    }
    // Add more questions for other categories/values
    return {
      question:
        "Adverse treatment based on race, origin, color, sex, age, etc.",
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: "Option B",
    };
  };

  const closeModal = useCallback(() => {
    // Mark question as answered
    if (selectedQuestion) {
      const questionKey = `${selectedQuestion.category}-${selectedQuestion.value}`;
      setAnsweredQuestions((prev) => new Set([...prev, questionKey]));
    }

    setShowModal(false);
    setSelectedQuestion(null);
    setSelectedAnswer("");
    setShowResult(false);
    setTimerActive(false);
    setTimeLeft(12);
    setScoreChange(0);
  }, [
    selectedQuestion,
    setAnsweredQuestions,
    setShowModal,
    setSelectedQuestion,
    setSelectedAnswer,
    setShowResult,
    setTimerActive,
    setTimeLeft,
    setScoreChange,
  ]);

  const handleSubmit = useCallback(() => {
    if (!selectedAnswer) return;

    setTimerActive(false);
    const questionData = getQuestionData(
      selectedQuestion.category,
      selectedQuestion.value
    );
    const correct = selectedAnswer === questionData.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    // Calculate score change
    const dollarAmount = parseInt(selectedQuestion.value.replace("$", ""));
    const change = correct ? dollarAmount : -dollarAmount;
    setScoreChange(change);

    // Update team score after 3 seconds
    setTimeout(() => {
      setTeams((prevTeams) => {
        const newTeams = [...prevTeams];
        newTeams[currentTeamIndex] = {
          ...newTeams[currentTeamIndex],
          score: newTeams[currentTeamIndex].score + change,
          scoreChange: change,
        };
        return newTeams;
      });
      setShowScoreUpdate(true);

      // Hide score update and reset after 1 second
      setTimeout(() => {
        setShowScoreUpdate(false);
        setTeams((prevTeams) => {
          const newTeams = [...prevTeams];
          newTeams[currentTeamIndex] = {
            ...newTeams[currentTeamIndex],
            scoreChange: 0,
          };
          return newTeams;
        });
        // Close modal automatically
        closeModal();
      }, 1000);
    }, 1000);
  }, [
    selectedAnswer,
    selectedQuestion,
    currentTeamIndex,
    setTimerActive,
    setIsCorrect,
    setShowResult,
    setScoreChange,
    setTeams,
    setShowScoreUpdate,
    closeModal,
  ]);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
      // Auto-submit when time runs out
      if (selectedAnswer) {
        handleSubmit();
      }
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft, selectedAnswer, handleSubmit]);

  const handleQuestionClick = (category, value) => {
    const questionData = getQuestionData(category, value);
    setSelectedQuestion({ category, value, ...questionData });
    setShowModal(true);
    setSelectedAnswer("");
    setShowResult(false);
    setTimeLeft(12);
    setTimerActive(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <h1 className="text-[26px] md:text-[32px] lg:text-[40px] font-semibold text-[#0A2342] leading-tight text-center mb-16">
          Game Started !
        </h1>

        <div className="gameMain bg-[#031F420A] p-2 sm:p-4 lg:p-6">
          {/* Game Board */}
          <div className="bg-[#000] p-2 sm:p-3 lg:p-4 mb-4 sm:mb-6 lg:mb-8 shadow-lg border-[2px] sm:border-[3px] lg:border-[3.62px] border-[#333333]">
            {/* Categories Header */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 sm:gap-2 mb-2 sm:mb-3 lg:mb-4">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="bg-[#273B53] border-[0.075rem] border-[#444444] p-2 sm:p-3 text-center"
                >
                  <h3 className="text-white font-bold text-xs sm:text-sm lg:text-[0.9375rem] leading-tight">
                    {category}
                  </h3>
                </div>
              ))}
            </div>

            {/* Dollar Value Grid */}
            <div className="grid grid-rows-5 gap-1 sm:gap-2">
              {dollarValues.map((value, rowIndex) => (
                <div
                  key={rowIndex}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 sm:gap-2"
                >
                  {categories.map((category, colIndex) => {
                    const questionKey = `${category}-${value}`;
                    const isAnswered = answeredQuestions.has(questionKey);

                    return (
                      <button
                        key={`${rowIndex}-${colIndex}`}
                        onClick={() =>
                          !isAnswered && handleQuestionClick(category, value)
                        }
                        disabled={isAnswered}
                        className={`border-[0.1rem] sm:border-[0.15rem] border-[#6A6AFF] rounded-lg p-2 sm:p-3 lg:p-4 text-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0A2342] ${
                          isAnswered
                            ? "bg-gray-600 cursor-not-allowed opacity-50"
                            : "bg-[#273B53] hover:bg-[#1a3a5c] cursor-pointer"
                        }`}
                      >
                        <span className="text-white font-[800] text-sm sm:text-lg lg:text-xl xl:text-[2rem]">
                          {isAnswered ? "" : value}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Team Scorecards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 px-2 sm:px-4 lg:px-10">
            {teams.map((team, index) => (
              <div
                key={index}
                className={`bg-[#E8E8E8] border-[0.125rem] border-[#A9A9A9] shadow-md text-center ${
                  index === currentTeamIndex ? "ring-2 ring-blue-500" : ""
                }`}
              >
                <h3 className="text-black font-normal text-[1.0625rem] mb-2 border-b-[0.125rem] border-[#A9A9A9] p-2 py-4">
                  {team.name}
                </h3>
                <div
                  className={`font-bold text-[1.5rem] px-2 ${
                    team.score === 0
                      ? "text-[#0A2342]"
                      : team.score > 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {team.score === 0
                    ? "$0"
                    : team.score > 0
                    ? `+$${team.score}`
                    : `-$${Math.abs(team.score)}`}
                </div>
                <div className="px-5 py-2">
                  <img src={team.avatar} alt={team.name} className="w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedQuestion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] sm:max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-[#273B53] text-white p-3 sm:p-4 rounded-t-lg flex justify-between items-center !pb-16 !pt-8">
              <h2 className="text-sm sm:text-base lg:text-[1.5rem] font-normal truncate pr-2">
                {selectedQuestion.category} for{" "}
                <span className="font-bold">{selectedQuestion.value} </span>
              </h2>
              <div className="flex items-center gap-2 sm:gap-4">
                <span className="text-sm sm:text-[1.25rem] font-normal flex items-center gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8 15C6.61553 15 5.26216 14.5895 4.11101 13.8203C2.95987 13.0511 2.06266 11.9579 1.53285 10.6788C1.00303 9.3997 0.86441 7.99224 1.13451 6.63437C1.4046 5.2765 2.07129 4.02922 3.05026 3.05026C4.02922 2.07129 5.2765 1.4046 6.63437 1.13451C7.99224 0.86441 9.3997 1.00303 10.6788 1.53285C11.9579 2.06266 13.0511 2.95987 13.8203 4.11101C14.5895 5.26216 15 6.61553 15 8C15 9.85652 14.2625 11.637 12.9497 12.9497C11.637 14.2625 9.85652 15 8 15ZM8 2C6.81332 2 5.65328 2.3519 4.66658 3.01119C3.67989 3.67047 2.91085 4.60755 2.45673 5.7039C2.0026 6.80026 1.88378 8.00666 2.11529 9.17054C2.3468 10.3344 2.91825 11.4035 3.75736 12.2426C4.59648 13.0818 5.66558 13.6532 6.82946 13.8847C7.99335 14.1162 9.19975 13.9974 10.2961 13.5433C11.3925 13.0892 12.3295 12.3201 12.9888 11.3334C13.6481 10.3467 14 9.18669 14 8C14 6.4087 13.3679 4.88258 12.2426 3.75736C11.1174 2.63214 9.5913 2 8 2Z"
                      fill="white"
                    />
                    <path
                      d="M10.295 11L7.5 8.205V3.5H8.5V7.79L11 10.295L10.295 11Z"
                      fill="white"
                    />
                  </svg>

                  {formatTime(timeLeft)}
                </span>
                <button
                  onClick={closeModal}
                  className="text-white mt-[-2.5rem] hover:text-gray-300 text-xl sm:text-2xl font-bold"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1.83203 11.1654L6.4987 6.4987M6.4987 6.4987L11.1654 1.83203M6.4987 6.4987L1.83203 1.83203M6.4987 6.4987L11.1654 11.1654"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-4">
              <div className="h-2 bg-white mt-[-30px] rounded-[2rem] overflow-hidden">
                <div
                  className="h-full bg-[#5B6D84] transition-all duration-1000"
                  style={{ width: `${(timeLeft / 12) * 100}%` }}
                ></div>
              </div>
            </div>
            {/* Question Content */}
            <div className="p-3 sm:p-4 lg:p-6 !pt-12">
              {/* Question */}
              <p className="text-base sm:text-lg font-bold text-gray-800 mb-4 sm:mb-6">
                {selectedQuestion.question}
              </p>

              {/* Answer Options */}
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {selectedQuestion.options.map((option, index) => {
                  let optionStyle =
                    "bg-white border-[0.0187rem] border-[#031F42] text-[#5B6D84]";
                  let radioStyle = "border-[#000000]";

                  if (showResult) {
                    if (option === selectedAnswer && isCorrect) {
                      // User selected correct answer - keep it selected with green background
                      optionStyle =
                        "bg-[#008000] text-white border-[#031F42] border-[0.0187rem]";
                      radioStyle = "border-[#000] bg-[#FFD25D]";
                    } else if (option === selectedAnswer && !isCorrect) {
                      // User selected wrong answer - keep it selected with red background
                      optionStyle =
                        "bg-[#F04F4F] text-white border-[#031F42] border-[0.0187rem]";
                      radioStyle = "border-[#000] bg-[#FFD25D]";
                    } else if (
                      option === selectedQuestion.correctAnswer &&
                      !isCorrect
                    ) {
                      // Show correct answer with green background but not selected (no yellow dot)
                      optionStyle =
                        "bg-[#008000] text-white border-[#031F42] border-[0.0187rem]";
                      radioStyle = "border-[#000] bg-[#008000]";
                    }
                  } else if (selectedAnswer === option) {
                    optionStyle =
                      "bg-[#031F420A] border-[#031F42] border-[0.0187rem]";
                    radioStyle = "border-[#000] bg-[#FFD25D]";
                  }

                  return (
                    <label
                      key={index}
                      className={`flex items-center p-3 sm:p-4 rounded-lg cursor-pointer transition-all duration-200 ${optionStyle}`}
                    >
                      <input
                        type="radio"
                        name="answer"
                        value={option}
                        checked={selectedAnswer === option}
                        onChange={(e) => setSelectedAnswer(e.target.value)}
                        disabled={showResult}
                        className="sr-only"
                      />
                      <div
                        className={`w-3 h-3 rounded-full border-[0.0625rem] mr-3 flex items-center justify-center ${radioStyle}`}
                      >
                        {selectedAnswer === option && (
                          <div className="w-2 h-2 bg-[#FFD25D] rounded-full"></div>
                        )}
                      </div>
                      <span className="font-medium text-sm sm:text-base">
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Submit Button */}
              {!showResult && (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                  className="ml-auto flex self-end text-center items-center justify-center w-[11.6875rem] h-[3.125rem] bg-[#031F42] text-white py-2 sm:py-3 rounded-lg font-semibold text-base sm:text-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-[#1a3a5c] transition-colors"
                >
                  Submit Answer
                </button>
              )}

              {/* Result Feedback */}
              {showResult && (
                <div className={`p-3 sm:p-4 rounded-lg bg-[#031F420A]`}>
                  <div className="flex flex-col items-center justify-center gap-2 sm:gap-3">
                    {isCorrect ? (
                      <>
                        <div className="text-3xl sm:text-4xl">
                          <svg
                            width="58"
                            height="58"
                            viewBox="0 0 58 58"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="29"
                              cy="29"
                              r="28.5"
                              fill="#008000"
                              stroke="black"
                            />
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M37.5505 23.2839C38.0155 23.6949 38.059 24.4059 37.648 24.8739L29.023 34.6239C28.9234 34.7365 28.8022 34.828 28.6667 34.893C28.5311 34.958 28.3839 34.9952 28.2337 35.0023C28.0835 35.0095 27.9334 34.9864 27.7923 34.9346C27.6512 34.8827 27.5219 34.8031 27.412 34.7004L21.787 29.4504C21.5706 29.2465 21.4438 28.9652 21.4342 28.668C21.4246 28.3708 21.533 28.0819 21.7358 27.8644C21.9386 27.647 22.2193 27.5186 22.5164 27.5075C22.8135 27.4963 23.103 27.6033 23.3215 27.8049L28.1065 32.2599L35.9665 23.3799C36.0645 23.269 36.1834 23.1786 36.3164 23.1138C36.4494 23.0489 36.5939 23.011 36.7416 23.002C36.8893 22.9931 37.0373 23.0134 37.1771 23.0618C37.317 23.1102 37.4459 23.1856 37.5565 23.2839H37.5505Z"
                              fill="white"
                            />
                          </svg>
                        </div>
                        <p className="text-xs sm:text-[0.8125rem] font-normal text-[#000] text-center">
                          Congratulations! Your Answer is correct.
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="text-3xl sm:text-4xl text-red-500">
                          <svg
                            width="58"
                            height="58"
                            viewBox="0 0 58 58"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="29"
                              cy="29"
                              r="28.5"
                              fill="#F04F4F"
                              stroke="black"
                            />
                            <path
                              d="M35 23L23 35M23 23L35 35"
                              stroke="white"
                              stroke-width="3"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                        <p className="text-xs sm:text-[0.8125rem] font-normal text-[#000] text-center">
                          Oops! Your Answer is wrong.
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StartGameTwo;
