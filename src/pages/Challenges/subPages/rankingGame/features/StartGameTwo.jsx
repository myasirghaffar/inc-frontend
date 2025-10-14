import React, { useState, useEffect } from "react";
import TitleWithUnderline from "../../../../../components/TitleWithUnderline";
import { BarStarIcon } from "../../../../../assests/images/AssessmentHeaderIcon";
import { cardsIcon } from "../../../../../assests/icons/icons";

const StartGameTwo = ({ setShowGameComplete, onSubmitRanking }) => {
  const [availableBrands, setAvailableBrands] = useState([
    "Miller Lite",
    "Guinness",
    "Carlsberg",
    "Beck's",
    "Corona",
    "Budweiser",
    "Heineken",
    "Stella Artois",
  ]);

  const [rankingSlots, setRankingSlots] = useState(Array(8).fill(null));
  const [draggedItem, setDraggedItem] = useState(null);
  const [gamePaused, setGamePaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(85); // 1:25 in seconds
  const [score, setScore] = useState(900);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Timer countdown
  useEffect(() => {
    if (!gamePaused && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, gamePaused]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleDragStart = (e, brand) => {
    setDraggedItem(brand);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, slotIndex) => {
    e.preventDefault();
    if (draggedItem && !rankingSlots[slotIndex]) {
      // Add to ranking slot
      const newRankingSlots = [...rankingSlots];
      newRankingSlots[slotIndex] = draggedItem;
      setRankingSlots(newRankingSlots);

      // Remove from available brands
      setAvailableBrands(
        availableBrands.filter((brand) => brand !== draggedItem)
      );
      setDraggedItem(null);
    }
  };

  const handleSlotClick = (slotIndex) => {
    if (rankingSlots[slotIndex]) {
      // Return brand to available list
      setAvailableBrands([...availableBrands, rankingSlots[slotIndex]]);

      // Remove from ranking slot
      const newRankingSlots = [...rankingSlots];
      newRankingSlots[slotIndex] = null;
      setRankingSlots(newRankingSlots);
    }
  };

  const togglePause = () => {
    setGamePaused(!gamePaused);
  };

  const handleSubmit = () => {
    // Check if all slots are filled
    const isComplete = rankingSlots.every((slot) => slot !== null);
    if (isComplete) {
      // Create ranking data with correct/incorrect status
      const correctRanking = [
        "Heineken",
        "Budweiser",
        "Corona",
        "Stella Artois",
        "Guinness",
        "Beck's",
        "Carlsberg",
        "Miller Lite",
      ];

      const rankingData = rankingSlots.map((brand, index) => ({
        position: index + 1,
        brand: brand,
        isCorrect: brand === correctRanking[index],
      }));

      onSubmitRanking(rankingData);
      setShowGameComplete(true);
    }
  };

  const placedCount = rankingSlots.filter((slot) => slot !== null).length;

  return (
    <div className="min-h-screen bg-white">
      {/* Game Link */}
      <div className="py-10 px-2 md:px-4">
        <div className="container mx-auto">
          <div className="text-center">
            <TitleWithUnderline
              title={"Game"}
              align="center"
              style={{ fontSize: "2rem" }}
            />
          </div>
        </div>
      </div>

      {/* Main Title */}
      <h1 className="text-[32px] md:text-[40px] lg:text-[48px] font-bold text-[#0A2342] text-center mb-8">
        Game Started!
      </h1>

      {/* Game Status Bar */}
      <div className="max-w-6xl mx-auto mb-8 bg-[#031F420A] rounded-xl">
        <div className="bg-gray-200 rounded-lg p-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-2 gap-4">
            {/* Left side - Ranking Game */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#0A2342] rounded-full flex items-center justify-center">
                <BarStarIcon color="white" />
              </div>
              <span className="font-semibold text-[#0A2342] text-lg">
                Ranking Game
              </span>
            </div>

            {/* Right side - Game Controls */}
            <div className="flex flex-wrap items-center gap-2 lg:gap-3 w-full lg:w-auto">
              <div className="bg-gray-100 border border-gray-300 text-[#0A2342] px-3 py-2 rounded-lg text-xs font-semibold">
                Score: {score}
              </div>
              <button
                onClick={togglePause}
                className="bg-gray-100 border border-gray-300 text-[#0A2342] px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.7474 10.5C8.59106 10.5 8.45476 10.4419 8.33848 10.3256C8.2222 10.2093 8.16406 10.073 8.16406 9.91667V4.08333C8.16406 3.927 8.2222 3.79069 8.33848 3.67442C8.45476 3.55814 8.59106 3.5 8.7474 3.5H9.6224C9.77873 3.5 9.91503 3.55814 10.0313 3.67442C10.1476 3.79069 10.2057 3.927 10.2057 4.08333V9.91667C10.2057 10.073 10.1476 10.2093 10.0313 10.3256C9.91503 10.4419 9.77873 10.5 9.6224 10.5H8.7474ZM4.3724 10.5C4.21606 10.5 4.07976 10.4419 3.96348 10.3256C3.8472 10.2093 3.78906 10.073 3.78906 9.91667V4.08333C3.78906 3.927 3.8472 3.79069 3.96348 3.67442C4.07976 3.55814 4.21606 3.5 4.3724 3.5H5.2474C5.40373 3.5 5.54003 3.55814 5.65631 3.67442C5.77259 3.79069 5.83073 3.927 5.83073 4.08333V9.91667C5.83073 10.073 5.77259 10.2093 5.65631 10.3256C5.54003 10.4419 5.40373 10.5 5.2474 10.5H4.3724Z"
                    fill="#031F42"
                  />
                </svg>
                <span className="hidden sm:inline">
                  {gamePaused ? "Resume Game" : "Pause Game"}
                </span>
                <span className="sm:hidden">
                  {gamePaused ? "Resume" : "Pause"}
                </span>
              </button>
              <div className="bg-[#0A2342] text-white px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 min-w-[120px] lg:min-w-[140px]">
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
                <span className="tabular-nums">
                  <span className="hidden sm:inline">Time Left: </span>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <button className="bg-red-500 text-white px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clip-path="url(#clip0_2356_1195)">
                    <path
                      d="M9.5 10.5V12.5C9.5 12.7652 9.39464 13.0196 9.20711 13.2071C9.01957 13.3946 8.76522 13.5 8.5 13.5H1.5C1.23478 13.5 0.98043 13.3946 0.792893 13.2071C0.605357 13.0196 0.5 12.7652 0.5 12.5V1.5C0.5 1.23478 0.605357 0.98043 0.792893 0.792893C0.98043 0.605357 1.23478 0.5 1.5 0.5H8.5C8.76522 0.5 9.01957 0.605357 9.20711 0.792893C9.39464 0.98043 9.5 1.23478 9.5 1.5V3.5M6.5 7H13.5M13.5 7L11.5 5M13.5 7L11.5 9"
                      stroke="white"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_2356_1195">
                      <rect width="14" height="14" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                <span className="hidden sm:inline">Leave Game</span>
                <span className="sm:hidden">Leave</span>
              </button>
            </div>
          </div>

          {/* Game Paused Indicator */}
          {gamePaused && (
            <div className="text-red-500 text-sm text-center mb-2">
              Game: Paused
            </div>
          )}

          {/* Progress Bar */}
          <div className="space-y-2 mt-12">
            <div className="flex items-center justify-between">
              <span className="text-[#0A2342] font-semibold text-xs">
                Progress
              </span>
              <span className="text-[#0A2342] font-semibold text-xs">
                {placedCount}/08
              </span>
            </div>
            <div className="bg-white h-2 rounded-full">
              <div
                className="bg-[#0A2342] h-2 rounded-full transition-all duration-300"
                style={{ width: `${(placedCount / 8) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Hint Section */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="bg-white border border-gray-300 rounded-lg p-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8">
            {/* Hint Button */}
            <div className="flex items-left gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22.5C11.5065 22.5 11.0283 22.329 10.6467 22.0162C10.265 21.7033 10.0036 21.2679 9.90679 20.784L9.75 20H14.25L14.0932 20.784C13.9964 21.2679 13.735 21.7033 13.3533 22.0162C12.9717 22.329 12.4935 22.5 12 22.5Z"
                  fill="#031F42"
                />
                <path
                  d="M14.75 17.5H9.25C8.83579 17.5 8.5 17.8358 8.5 18.25V19.25C8.5 19.6642 8.83579 20 9.25 20H14.75C15.1642 20 15.5 19.6642 15.5 19.25V18.25C15.5 17.8358 15.1642 17.5 14.75 17.5Z"
                  fill="#031F42"
                />
                <path
                  d="M17.3046 5.69358C17.2057 5.69356 17.1091 5.66422 17.0269 5.60928C16.9446 5.55434 16.8806 5.47626 16.8427 5.38491C16.8049 5.29356 16.795 5.19304 16.8143 5.09606C16.8336 4.99909 16.8812 4.91001 16.9511 4.84008L17.6581 4.13304C17.7044 4.08614 17.7595 4.04886 17.8203 4.02334C17.8811 3.99783 17.9463 3.98459 18.0123 3.98438C18.0782 3.98417 18.1435 3.997 18.2044 4.02213C18.2654 4.04726 18.3207 4.08419 18.3673 4.1308C18.414 4.17741 18.4509 4.23278 18.476 4.29372C18.5012 4.35466 18.514 4.41996 18.5138 4.48588C18.5136 4.5518 18.5003 4.61703 18.4748 4.67781C18.4493 4.73859 18.412 4.79373 18.3651 4.84004L17.6581 5.54709C17.6117 5.5936 17.5566 5.63048 17.496 5.65562C17.4353 5.68076 17.3703 5.69366 17.3046 5.69358Z"
                  fill="#031F42"
                />
                <path
                  d="M20.5 11H19.5C19.3674 11 19.2402 10.9473 19.1464 10.8536C19.0527 10.7598 19 10.6326 19 10.5C19 10.3674 19.0527 10.2402 19.1464 10.1464C19.2402 10.0527 19.3674 10 19.5 10H20.5C20.6326 10 20.7598 10.0527 20.8536 10.1464C20.9473 10.2402 21 10.3674 21 10.5C21 10.6326 20.9473 10.7598 20.8536 10.8536C20.7598 10.9473 20.6326 11 20.5 11Z"
                  fill="#031F42"
                />
                <path
                  d="M18.0117 17.0117C17.946 17.0117 17.881 16.9988 17.8203 16.9737C17.7596 16.9485 17.7045 16.9117 17.6582 16.8652L16.9511 16.1581C16.8574 16.0644 16.8047 15.9372 16.8047 15.8046C16.8047 15.672 16.8574 15.5449 16.9511 15.4511C17.0449 15.3574 17.172 15.3047 17.3046 15.3047C17.4372 15.3047 17.5644 15.3574 17.6582 15.4511L18.3652 16.1581C18.4351 16.2281 18.4827 16.3172 18.502 16.4141C18.5213 16.5111 18.5114 16.6116 18.4735 16.703C18.4357 16.7943 18.3716 16.8724 18.2894 16.9274C18.2072 16.9823 18.1105 17.0116 18.0117 17.0117Z"
                  fill="#031F42"
                />
                <path
                  d="M12 3.5C11.8674 3.49999 11.7402 3.44731 11.6465 3.35355C11.5527 3.25978 11.5 3.13261 11.5 3V2C11.5 1.86739 11.5527 1.74021 11.6464 1.64645C11.7402 1.55268 11.8674 1.5 12 1.5C12.1326 1.5 12.2598 1.55268 12.3536 1.64645C12.4473 1.74021 12.5 1.86739 12.5 2V3C12.5 3.13261 12.4473 3.25979 12.3536 3.35355C12.2598 3.44732 12.1326 3.5 12 3.5Z"
                  fill="#031F42"
                />
                <path
                  d="M6.6956 5.6956C6.62993 5.69568 6.5649 5.68277 6.50423 5.65763C6.44357 5.63249 6.38847 5.59561 6.3421 5.5491L5.63507 4.84207C5.54287 4.74799 5.49153 4.62133 5.49219 4.48961C5.49286 4.35789 5.54548 4.23176 5.63862 4.13862C5.73176 4.04548 5.85789 3.99286 5.98961 3.99219C6.12133 3.99153 6.24799 4.04287 6.34207 4.13507L7.04912 4.84207C7.11902 4.91199 7.16662 5.00107 7.18591 5.09805C7.20519 5.19503 7.19529 5.29554 7.15746 5.38689C7.11962 5.47824 7.05555 5.55633 6.97335 5.61127C6.89114 5.66621 6.79448 5.69558 6.6956 5.6956Z"
                  fill="#031F42"
                />
                <path
                  d="M4.5 11H3.5C3.36739 11 3.24021 10.9473 3.14645 10.8536C3.05268 10.7598 3 10.6326 3 10.5C3 10.3674 3.05268 10.2402 3.14645 10.1464C3.24021 10.0527 3.36739 10 3.5 10H4.5C4.63261 10 4.75979 10.0527 4.85355 10.1464C4.94732 10.2402 5 10.3674 5 10.5C5 10.6326 4.94732 10.7598 4.85355 10.8536C4.75979 10.9473 4.63261 11 4.5 11Z"
                  fill="#031F42"
                />
                <path
                  d="M5.99208 17.0117C5.89321 17.0116 5.79656 16.9823 5.71435 16.9274C5.63215 16.8724 5.56808 16.7943 5.53024 16.703C5.49241 16.6116 5.48251 16.5111 5.50179 16.4141C5.52107 16.3172 5.56868 16.2281 5.63858 16.1582L6.34558 15.4511C6.39201 15.4047 6.44712 15.3679 6.50778 15.3427C6.56843 15.3176 6.63345 15.3047 6.6991 15.3047C6.76476 15.3047 6.82977 15.3176 6.89043 15.3427C6.95108 15.3679 7.0062 15.4047 7.05262 15.4511C7.09905 15.4975 7.13588 15.5527 7.161 15.6133C7.18613 15.674 7.19906 15.739 7.19906 15.8046C7.19906 15.8703 7.18613 15.9353 7.16101 15.996C7.13588 16.0566 7.09906 16.1117 7.05263 16.1582L6.34558 16.8652C6.29921 16.9117 6.24411 16.9486 6.18345 16.9737C6.12278 16.9988 6.05775 17.0117 5.99208 17.0117Z"
                  fill="#031F42"
                />
                <path
                  d="M14.599 18.5004H9.40665C9.28626 18.5004 9.16992 18.4569 9.07897 18.3781C8.98803 18.2992 8.92858 18.1901 8.91153 18.071L8.88688 17.8979C8.70953 16.7959 8.18293 15.78 7.38468 14.9999C6.77956 14.3879 6.30378 13.6603 5.98565 12.8606C5.66751 12.0609 5.51353 11.2054 5.53287 10.3449C5.58401 8.70055 6.25189 7.13561 7.4038 5.96103C8.55572 4.78645 10.1073 4.08821 11.7504 4.00505C13.0519 3.95361 14.3386 4.2963 15.4421 4.98825C16.5456 5.68021 17.4145 6.6892 17.935 7.88316C18.4556 9.07712 18.6035 10.4004 18.3595 11.6799C18.1155 12.9593 17.491 14.1353 16.5675 15.0539C15.7867 15.8167 15.2779 16.8147 15.119 17.8947L15.0941 18.071C15.0771 18.1901 15.0176 18.2992 14.9267 18.378C14.8358 18.4569 14.7194 18.5004 14.599 18.5004ZM9.83414 17.5004H14.1711C14.4 16.3008 14.9902 15.1997 15.8625 14.3449C16.6427 13.5681 17.1703 12.5738 17.3762 11.4922C17.5822 10.4106 17.4568 9.29205 17.0166 8.28284C16.5765 7.27364 15.8419 6.42079 14.9091 5.83588C13.9763 5.25097 12.8887 4.96122 11.7885 5.00456C10.3996 5.07481 9.0879 5.66506 8.11419 6.658C7.14047 7.65093 6.57597 8.97387 6.53287 10.3639C6.51644 11.0913 6.64655 11.8146 6.91544 12.4907C7.18434 13.1667 7.58653 13.7818 8.09806 14.2992C8.9811 15.1707 9.58536 16.2849 9.83414 17.5004Z"
                  fill="#031F42"
                />
                <path
                  d="M12 15.25C12.4142 15.25 12.75 14.9142 12.75 14.5C12.75 14.0858 12.4142 13.75 12 13.75C11.5858 13.75 11.25 14.0858 11.25 14.5C11.25 14.9142 11.5858 15.25 12 15.25Z"
                  fill="#031F42"
                />
                <path
                  d="M11.1716 12.548L10.7092 9.77411C10.678 9.5866 10.6879 9.39454 10.7384 9.21127C10.7889 9.028 10.8787 8.85792 11.0016 8.71287C11.1245 8.56782 11.2774 8.45128 11.4499 8.37134C11.6224 8.29141 11.8102 8.25 12.0003 8.25C12.1904 8.25 12.3782 8.29141 12.5507 8.37134C12.7232 8.45128 12.8762 8.56783 12.9991 8.71288C13.1219 8.85793 13.2117 9.02801 13.2622 9.21128C13.3127 9.39455 13.3227 9.58662 13.2914 9.77413L12.829 12.548C12.7963 12.7442 12.6951 12.9224 12.5433 13.0509C12.3916 13.1795 12.1992 13.25 12.0003 13.25C11.8014 13.25 11.609 13.1795 11.4573 13.0509C11.3055 12.9224 11.2043 12.7442 11.1716 12.548Z"
                  fill="#031F42"
                />
              </svg>
              <span className="font-semibold text-sm">Hint (1)</span>
            </div>

            {/* Vertical Divider - hidden on mobile */}
            <div className="hidden lg:block w-0.5 h-12 bg-[#031F42]"></div>

            {/* Brand Hints */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full lg:w-auto">
              {/* First Brand Hint */}
              <div className="text-left">
                <div className="text-xs text-gray-500 mb-1">Next Brand is:</div>
                <div className="text-sm font-bold text-[#0A2342]">Corona</div>
              </div>

              {/* Vertical Divider */}
              <div className="hidden sm:block w-px h-8 bg-gray-300"></div>

              {/* Second Brand Hint */}
              <div className="text-left">
                <div className="text-xs text-gray-500 mb-1">Next Brand is:</div>
                <div className="text-sm font-bold text-[#0A2342]">Beck's</div>
              </div>

              {/* Vertical Divider */}
              <div className="hidden sm:block w-px h-8 bg-gray-300"></div>

              {/* Third Brand Hint */}
              <div className="text-left">
                <div className="text-xs text-gray-500 mb-1">Next Brand is:</div>
                <div className="text-sm font-bold text-[#0A2342]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Content */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Available Beer Brands */}
          <div className="w-full lg:w-1/3 bg-[#031F420A] rounded-lg p-6">
            <div className="text-primary rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <img src={cardsIcon} alt="cards" />
                </div>
                <h3 className="font-bold text-lg">Available Beer Brands</h3>
              </div>
              <p className="text-sm opacity-90">
                {availableBrands.length} Remaining
              </p>
            </div>

            <div className="space-y-2">
              {availableBrands.map((brand, index) => (
                <div
                  key={index}
                  draggable
                  onDragStart={(e) => handleDragStart(e, brand)}
                  className="bg-white p-4 rounded-lg cursor-move hover:shadow-md transition-shadow border border-[#031F4233] text-center text-[#5B6D84] font-regular"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Your Ranking */}
          <div className="w-full lg:w-2/3 bg-[#0A2342] rounded-lg p-6">
            <div className="text-white rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <BarStarIcon />
                </div>
                <h3 className="font-bold text-lg">Your Ranking</h3>
              </div>
              <p className="text-sm opacity-90">
                Your guesses will be show here
              </p>
            </div>

            <div className="space-y-2">
              {rankingSlots.map((brand, index) => (
                <div
                  key={index}
                  onClick={() => handleSlotClick(index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`bg-white p-3 rounded-lg cursor-pointer transition-all border-2 border-dashed min-h-[48px] flex items-center ${
                    brand
                      ? "border-gray-300 hover:shadow-md"
                      : "border-gray-400 hover:border-gray-600"
                  }`}
                >
                  {brand ? (
                    <div className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 bg-[#0A2342] text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {(index + 1).toString().padStart(2, "0")}
                      </div>
                      <span className="font-medium">{brand}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 w-full text-gray-400">
                      <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center font-bold text-sm">
                        {(index + 1).toString().padStart(2, "0")}
                      </div>
                      <span>Drop cards here</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="max-w-6xl mx-auto px-4 mt-8 pb-8">
        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            disabled={placedCount !== 8}
            className={`px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2 transition-all ${
              placedCount === 8
                ? "bg-[#0A2342] text-white hover:bg-[#1A1A3E] cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Submit Ranking
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StartGameTwo;
