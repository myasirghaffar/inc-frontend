"use client"
import { useState, useEffect } from "react"
import Banner from "../../../components/banner"
import { FaClock, FaLock } from "react-icons/fa"
import {
  assessmentStat1,
  assessmentStat4,
  yellowQuestion,
  questions,
  win,
  famicon,
  starIcon,
  Swot,
} from "../../../assests/images/images"

const stats = [
  {
    img: win,
    label: "Levels Completed",
    value: 2,
  },
  {
    img: assessmentStat1,
    label: "Avg. Score",
    value: 8,
  },
  {
    img: assessmentStat4,
    label: "Minutes Spend",
    value: "87%",
  },
  {
    img: starIcon,
    label: "Best Score",
    value: "42h",
  },
]

const cards = [
  {
    title: "Level 1",
    levelName: "Foundation Level",
    desc: "Basic beer industry knowledge and terminology",
    time: "15 minutes", // Used for timer initialization
    questions: "20 Questions",
    features: ["Industry Overview", "Basic Terminology", "3-Tier System", "Beer Styles"],
    img: famicon,
    percent: "75%",
    difficulty: "Beginner",
  },
  {
    title: "Level 2",
    levelName: "Professional Level",
    desc: "Advanced industry practices and business operations",
    time: "25 minutes", // Used for timer initialization
    questions: "45 Questions",
    features: ["Brewing Process", "Quality Control", "Sales Techniques", "Compliance"],
    img: famicon,
    percent: "70%",
    difficulty: "Intermediate",
  },
  {
    title: "Level 3",
    levelName: "Expert Level",
    desc: "Strategic thinking and leadership in beer industry",
    time: "25 minutes", // Used for timer initialization
    questions: "45 Questions",
    features: ["Strategic Planning", "Market Analysis", "Leadership", "Innovation"],
    img: famicon,
    percent: "70%",
    difficulty: "Advanced",
    showLockIcon: true,
  },
]

const quizQuestions = [
  {
    question: "What does 'IBU' stand for in beer terminology?",
    options: [
      "International Bitterness Units",
      "International Brewing Unit",
      "Internal Beer Units",
      "International Beer Understanding",
    ],
  },
  {
    question: "Which ingredient is primarily responsible for beer's alcohol content?",
    options: ["Hops", "Water", "Malt/Grain", "Yeast"],
  },
  {
    question: "What temperature range is optimal for serving most lagers?",
    options: ["32-36F(0°-2°C)", "38-42F(3°-6°C)", "45-50F(3°-6°C)", "48-52F(3°-6°C)"], // Added new option
  },
]

const recentQuizzes = [
  {
    assessment: "Foundation Level",
    score: "95%",
    date: "2024-01-15",
    status: "Pass",
  },
  {
    assessment: "Professional Level",
    score: "87%",
    date: "2024-01-15",
    status: "Pass",
  },
  {
    assessment: "Expert Level",
    score: "76%",
    date: "2024-01-15",
    status: "Pass",
  },
  {
    assessment: "Foundation Level",
    score: "58%",
    date: "2024-01-15",
    status: "Fail",
  },
  {
    assessment: "Expert Level",
    score: "45%",
    date: "2024-01-15",
    status: "Fail",
  },
  {
    assessment: "Foundation Level",
    score: "75%",
    date: "2024-01-15",
    status: "Pass",
  },
]

// Helper function to format time for display (MM:SS)
const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
}

const QuizCenter = () => {
  const [openModal, setOpenModal] = useState(null)
  const [activeQuizTitle, setActiveQuizTitle] = useState(null)
  const [quizStep, setQuizStep] = useState(null)
  const [quizAnswers, setQuizAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0) // State for timer
  const [timerRunning, setTimerRunning] = useState(false) // State to control timer

  const correctCount = quizAnswers.filter((ans, idx) => ans === 0).length
  const percentScore = Math.round((correctCount / quizQuestions.length) * 100)

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (openModal || quizStep !== null || showResult) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [openModal, quizStep, showResult])

  // Timer logic
  useEffect(() => {
    let interval
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (timeLeft === 0 && timerRunning) {
      // Quiz automatically completes when time runs out
      setQuizStep(null)
      setShowResult(true)
      setTimerRunning(false)
    }
    return () => clearInterval(interval)
  }, [timerRunning, timeLeft])

  const currentCard = cards.find((c) => c.title === openModal) // Find the current card for modal

  return (
    <div className="">
      <Banner
        tagLine={`Quizzes & Tests`}
        title={`Beer Industry Quizzes & Interactive Tests`}
        pageName={`Quizzes & Tests`}
      />
      <div className="bg-[#fff] pt-12 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-center text-[#031F42] mb-4">
            Quiz Center
          </h2>
          <p className="text-center text-[#5B6D84] text-[14px] sm:text-[16px] font-normal mb-10 max-w-5xl mx-auto">
            Challenge your knowledge and track your progress with interactive quizzes and tests. This section is
            designed to reinforce learning, identify strengths, and uncover areas for improvement in a fun and engaging
            way.
          </p>
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {" "}
            {stats.map((stat) => (
              <div
                key={stat.label}
                className=" bg-[#EAEAEAB0] rounded-xl shadow-sm flex flex-col h-[120px] justify-between py-4 px-4"
              >
                {" "}
                <div className="flex items-center w-full justify-between">
                  {" "}
                  <div className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center">
                    {" "}
                    {typeof stat.img === "string" ? (
                      <img src={stat.img || "/placeholder.svg"} alt={stat.label} className="w-5 h-5" />
                    ) : (
                      <stat.img className="text-[#FFD25D] text-lg" />
                    )}{" "}
                  </div>{" "}
                  <span className="text-[20px] sm:text-[24px] font-semibold text-[#031F42] ml-2">
                    {stat.value}
                  </span>{" "}
                </div>{" "}
                <div className="flex items-end w-full mt-auto">
                  {" "}
                  <span className="text-[12px] sm:text-[14px] font-normal text-[#5B6D84] text-left">{stat.label}</span>{" "}
                  <span className="flex items-center gap-1 ml-auto text-[#14213D] text-[12px] sm:text-[12px] font-medium">
                    {" "}
                    <svg width="16" height="16" fill="none" className="inline-block">
                      {" "}
                      <path
                        d="M3 10l4-4 3 3 4-4"
                        stroke="#14213D"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />{" "}
                      <path
                        d="M13 6h4v4"
                        stroke="#14213D"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />{" "}
                    </svg>{" "}
                    +12%{" "}
                  </span>{" "}
                </div>{" "}
              </div>
            ))}{" "}
          </div>
          {/* Quiz Cards */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
            {cards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-2xl shadow max-w-sm w-full mx-auto border border-black relative"
              >
                {/* Card Header */}
                <div
                  className="flex flex-col items-center justify-center pt-6 pb-4 px-6 rounded-t-2xl rounded-b-xl"
                  style={{ background: "#FFD25D" }}
                >
                  <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
                    {typeof card.img === "string" ? (
                      <img src={card.img || "/placeholder.svg"} alt={card.title} className="w-8 h-8" />
                    ) : (
                      <card.img className="text-[#FFD25D] text-2xl" />
                    )}
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="bg-white rounded-full px-3 py-1 text-[10px] sm:text-[12px] font-bold text-[#031F4280] flex items-center gap-1 border border-[#EAEAEA]">
                      {/* Custom SVG star, only gray outline, no fill */}
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#031F4280"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mr-1"
                        style={{ display: "inline-block", verticalAlign: "middle" }}
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      {card.percent || "78%"}
                    </span>
                  </div>
                  <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#031F42] mt-2 mb-1 text-center flex items-center justify-center">
                    {card.title}
                    {card.showLockIcon && <FaLock className="ml-2 text-[#14213D]" size={14} />}
                  </h3>
                  {/* Added levelName with specified styling */}
                  <h4 className="text-[16px] sm:text-[18px] font-semibold text-[#031F42] mb-1 text-center">
                    {card.levelName}
                  </h4>
                  <p className="text-[#031F4299] text-[12px] sm:text-[14px] font-normal mb-2 text-center">
                    {card.desc}
                  </p>
                </div>
                {/* Card Body */}
                <div className="bg-white flex flex-col flex-1 px-6 pt-4 pb-6 border-black rounded-b-2xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex items-center text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      <span className="mr-1 flex-shrink-0">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#5B6D84"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-clock-icon lucide-clock"
                        >
                          <path d="M12 6v6l4 2" />
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                      </span>
                      {card.time}
                    </span>
                    <span className="flex items-center text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      <img src={Swot || "/placeholder.svg"} alt="Questions" className="w-4 h-4 mr-1" />
                      {card.questions}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#031F42] text-[11px] sm:text-[12px] font-normal">Difficulty</span>
                    {card.difficulty === "Beginner" && (
                      <span className="bg-[#00800033] text-[#008000] px-3 py-1 rounded-md text-[11px] sm:text-[12px] font-normal">
                        Beginner
                      </span>
                    )}
                    {card.difficulty === "Intermediate" && (
                      <span className="bg-[#FFD25D33] text-[#EAAE12] px-3 py-1 rounded-md text-[11px] sm:text-[12px] font-normal">
                        Intermediate
                      </span>
                    )}
                    {card.difficulty === "Advanced" && (
                      <span className="bg-[#F04F4F33] text-[#F04F4F] px-3 py-1 rounded-md text-[11px] sm:text-[12px] font-normal">
                        Advanced
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#031F42] text-[11px] sm:text-[12px] font-normal">Passing Score</span>
                    <span className="text-[#5B6D84] text-[11px] sm:text-[12px] font-normal">
                      {card.percent || "78%"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#031F42] text-[11px] sm:text-[12px] font-normal">Attempts Used</span>
                    <span className="text-[#5B6D84] text-[11px] sm:text-[12px] font-normal">3/3</span>
                  </div>
                  <div>
                    <span className="block text-[#031F42] text-[13px] sm:text-[15px] font-normal mb-4">
                      Topics Covered:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {card.features.map((f) => (
                        <span
                          key={f}
                          className="bg-[#F3F4F6] text-[#6B7280] px-3 py-1 rounded-md text-[11px] sm:text-[12px] font-normal"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    className="w-full bg-[#14213D] text-white rounded-lg py-2 font-semibold text-[14px] sm:text-[16px] mt-6"
                    onClick={() => {
                      setOpenModal(card.title)
                      setActiveQuizTitle(card.title)
                    }}
                  >
                    Start Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Modal */}
        {openModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full relative mx-auto flex flex-col max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="bg-[#FFD25D] rounded-t-2xl px-4 sm:px-8 pt-4 sm:pt-5 pb-3 flex flex-col items-center relative flex-shrink-0">
                <button
                  className="absolute top-2 sm:top-3 right-3 sm:right-4 text-xl sm:text-2xl text-[#14213D] hover:text-black"
                  onClick={() => setOpenModal(null)}
                  aria-label="Close"
                >
                  &times;
                </button>
                {/* Added icon to modal header */}
                <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
                  {typeof currentCard?.img === "string" ? (
                    <img src={currentCard?.img || "/placeholder.svg"} alt={currentCard?.title} className="w-8 h-8" />
                  ) : (
                    currentCard?.img && <currentCard.img className="text-[#FFD25D] text-2xl" />
                  )}
                </div>
                <h3 className="text-[20px] sm:text-[24px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                  {currentCard?.levelName} Quiz {/* Updated title */}
                </h3>
                <p className="text-[#031F42B2] text-[14px] sm:text-[16px] font-normal mb-1 text-center">
                  Test your basic knowledge of the beer industry {/* Updated description */}
                </p>
              </div>
              {/* Modal Body */}
              <div className="px-4 sm:px-6 py-4 overflow-y-auto flex-1 min-h-0">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-2">
                      <FaClock className="text-[#FFD25D] text-lg" />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                      {cards.find((c) => c.title === openModal)?.time}
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                      Time Limit
                    </span>
                  </div>
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-2">
                      <img src={yellowQuestion || "/placeholder.svg"} alt="Questions" className="w-5 h-5" />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                      {cards.find((c) => c.title === openModal)?.questions}
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                      Total Items
                    </span>
                  </div>
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-2">
                      <img src={questions || "/placeholder.svg"} alt="Auto-Save" className="w-5 h-5" />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                      Auto-Save
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                      Passing Score
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-3 sm:p-4 mb-4 border border-black border-l-4 border-l-[#14213D]">
                  <h4 className="font-semibold text-[#031F42] text-[16px] sm:text-[20px] mb-2">Instructions</h4>
                  <ul
                    className="pl-4 sm:pl-5 space-y-2 text-[13px] sm:text-[13px] font-normal text-[#5B6D84]"
                    style={{ listStyle: "none" }}
                  >
                    {[
                      `You have ${currentCard?.time} to complete ${currentCard?.questions}`,
                      `You need ${currentCard?.percent} or higher to pass`,
                      "You can navigate between questions freely",
                      "The quiz will auto-submit when time expires",
                      "Make sure you have a stable internet connection",
                    ].map((item, idx) => (
                      <li
                        key={item}
                        style={{
                          position: "relative",
                          paddingLeft: "1.3em",
                          marginBottom: "0.5em",
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            top: "50%",
                            width: "0.55em",
                            height: "0.55em",
                            background: "#000",
                            borderRadius: "50%",
                            display: "inline-block",
                            transform: "translateY(-50%)",
                          }}
                        />
                        <span style={{ marginLeft: "0.5em" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center">
                  <button
                    className="bg-[#14213D] text-white rounded-lg px-8 sm:px-32 py-2 font-semibold text-[13px] sm:text-[16px]"
                    onClick={() => {
                      setQuizStep(0)
                      setOpenModal(null)
                      setQuizAnswers(Array(quizQuestions.length).fill(undefined))
                      // Parse time from currentCard.time (e.g., "15 minutes") to seconds
                      const timeInMinutes = Number.parseInt(currentCard?.time.split(" ")[0])
                      setTimeLeft(timeInMinutes * 60)
                      setTimerRunning(true)
                    }}
                  >
                    Begin Quiz
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Quiz Modal */}
        {quizStep !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full relative mx-auto flex flex-col max-h-[90vh]">
              {/* Quiz Header */}
              <div className="bg-[#FFD25D] rounded-t-2xl px-4 sm:px-8 pt-4 sm:pt-5 pb-3 flex flex-col items-start relative flex-shrink-0">
                <button
                  className="absolute top-2 sm:top-3 right-3 sm:right-4 text-xl sm:text-2xl text-[#14213D] hover:text-black"
                  onClick={() => {
                    setQuizStep(null)
                    setTimerRunning(false) // Stop timer when closing quiz
                  }}
                  aria-label="Close"
                >
                  &times;
                </button>
                <h3 className="text-[20px] sm:text-[24px] font-semibold text-[#031F42] mb-2">{activeQuizTitle} Quiz</h3>
                <div className="text-[14px] sm:text-[16px] font-normal text-[#031F42B2] mb-2">
                  Question {quizStep + 1} of {quizQuestions.length}
                </div>
                {/* Progress Bar */}
                <div className="w-full h-2 sm:h-3 bg-white rounded-full mb-2">
                  <div
                    className="h-2 sm:h-3 bg-[#14213D] rounded-full transition-all"
                    style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>
                {/* Replaced percentage with timer */}
                <div className="absolute top-6 sm:top-8 right-6 sm:right-8 text-lg sm:text-xl font-normal text-[#14213D] flex items-center gap-1">
                  <FaClock className="text-[#14213D]" size={18} /> {formatTime(timeLeft)}
                </div>
              </div>
              {/* Quiz Body */}
              <div className="px-4 sm:px-6 py-4 overflow-y-auto flex-1 min-h-0">
                <div className="mb-6">
                  <h4 className="text-[18px] font-semibold text-[#031F42] mb-4">
                    {" "}
                    {/* Applied 18px font size */}
                    {quizQuestions[quizStep].question}
                  </h4>
                  <div className="space-y-3 sm:space-y-4">
                    {quizQuestions[quizStep].options.map((opt, idx) => (
                      <label
                        key={opt}
                        className={`flex items-center border border-black rounded-lg px-3 sm:px-4 py-2 sm:py-3 cursor-pointer transition
                            ${
                              quizAnswers[quizStep] === idx ? "border-[#FFD25D] bg-[#FFF7E1]" : "border-black bg-white"
                            }`}
                      >
                        <input
                          type="radio"
                          className="mr-2 sm:mr-3 accent-[#FFD25D]"
                          checked={quizAnswers[quizStep] === idx}
                          onChange={() => {
                            const newAnswers = [...quizAnswers]
                            newAnswers[quizStep] = idx
                            setQuizAnswers(newAnswers)
                          }}
                        />
                        <span className="text-[#5B6D84] text-[12px] sm:text-[13px] font-normal">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between mt-6 sm:mt-8">
                  <div>
                    {quizStep > 0 && (
                      <button
                        className="border border-[#14213D] text-[#14213D] rounded-lg px-4 sm:px-10 py-2 font-semibold text-[13px] sm:text-[16px] bg-white"
                        onClick={() => setQuizStep((prev) => prev - 1)}
                      >
                        Previous
                      </button>
                    )}
                  </div>
                  {quizStep < quizQuestions.length - 1 ? (
                    <button
                      className="bg-[#14213D] text-white rounded-lg px-4 sm:px-6 py-2 font-semibold text-[13px] sm:text-[16px] ml-auto"
                      disabled={quizAnswers[quizStep] === undefined}
                      onClick={() => setQuizStep((prev) => prev + 1)}
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      className="bg-[#14213D] text-white rounded-lg px-4 sm:px-4 py-2 font-semibold text-[13px] sm:text-[16px] ml-auto"
                      disabled={quizAnswers[quizStep] === undefined}
                      onClick={() => {
                        setQuizStep(null)
                        setShowResult(true)
                        setTimerRunning(false) // Stop timer when completing quiz
                      }}
                    >
                      Submit Quiz
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Quiz Complete Popup */}
      {showResult && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
    <div className="bg-white rounded-2xl shadow-xl max-w-[780px] w-full min-h-[472px] flex flex-col items-center justify-center relative mx-auto py-8 sm:py-10 overflow-hidden">
      <button
        className="absolute top-2 sm:top-3 right-3 sm:right-4 text-xl sm:text-2xl text-[#14213D] hover:text-black"
        onClick={() => setShowResult(false)}  
        aria-label="Close"
      >
        &times;
      </button>
              {/* Adjusted width and height */}
              <h2 className="text-[28px] sm:text-[30px] font-semibold text-[#14213D] mb-2">Quiz Complete</h2>
              <p className="text-[#5B6D84] text-[14px] sm:text-[14px] mb-8 sm:mb-10">
                You scored {percentScore}% on the Professional Level Quiz
              </p>
              {/* Card Container */}
              <div className="w-full px-8 sm:px-16 mb-8 sm:mb-10">
                <div className="flex flex-col md:flex-row justify-center gap-4 sm:gap-6 w-full">
                  {/* Card 1 */}
                  <div className="flex-1 max-w-[280px] min-w-[200px]">
                    {" "}
                    {/* Adjusted max-width for inner cards */}
                    <div
                      className="bg-white rounded-2xl h-full px-4 sm:px-6 py-4 sm:py-6 flex flex-col items-center shadow-sm relative
                            border-t border-l border-r border-[#FFD25D]/60 border-b-4 border-[#FFD25D]"
                    >
                      <span className="text-[28px] sm:text-[24px] font-semibold text-[#14213D] mb-2">
                        {percentScore}%
                      </span>
                      <span className="text-[#5B6D84] text-[14px] sm:text-[16px]">Your Score</span>
                    </div>
                  </div>
                  {/* Card 2 */}
                  <div className="flex-1 max-w-[280px] min-w-[200px]">
                    {" "}
                    {/* Adjusted max-width for inner cards */}
                    <div
                      className="bg-white rounded-2xl h-full px-4 sm:px-6 py-4 sm:py-6 flex flex-col items-center shadow-sm relative
                            border-t border-l border-r border-[#FFD25D]/60 border-b-4 border-[#FFD25D]"
                    >
                      <span className="text-[28px] sm:text-[24px] font-semibold text-[#14213D] mb-2">75%</span>
                      <span className="text-[#5B6D84] text-[14px] sm:text-[16px]">Required</span>
                    </div>
                  </div>
                  {/* Card 3 */}
                  <div className="flex-1 max-w-[280px] min-w-[200px]">
                    {" "}
                    {/* Adjusted max-width for inner cards */}
                    <div
                      className="bg-white rounded-2xl h-full px-4 sm:px-6 py-4 sm:py-6 flex flex-col items-center shadow-sm relative
                            border-t border-l border-r border-[#FFD25D]/60 border-b-4 border-[#FFD25D]"
                    >
                      <span className="text-[28px] sm:text-[24px] font-semibold text-[#14213D] mb-2">
                        {quizQuestions.length}/{quizQuestions.length}
                      </span>
                      <span className="text-[#5B6D84] text-[14px] sm:text-[16px]">Answered</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  className="bg-[#14213D] text-white rounded-lg w-[305px] h-[50px] py-2 font-semibold text-[13px] sm:text-[15px]" // Increased px
                  onClick={() => {
                    setShowResult(false)
                    setOpenModal(null)
                    setQuizAnswers([])
                  }}
                >
                  Back To Quiz Center
                </button>
                <button
                  className="border border-[#14213D] text-[#14213D] rounded-lg w-[305px] h-[50px] py-2 font-semibold text-[13px] sm:text-[15px] bg-white" // Increased px
                  onClick={() => {
                    setQuizStep(0)
                    setQuizAnswers([])
                    setShowResult(false)
                    // Re-initialize timer for retake
                    const timeInMinutes = Number.parseInt(
                      cards.find((c) => c.title === activeQuizTitle)?.time.split(" ")[0],
                    )
                    setTimeLeft(timeInMinutes * 60)
                    setTimerRunning(true)
                  }}
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Recent Quizzes Section */}
      <div className="bg-[#F9FAFB] w-full py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-center text-[#031F42] mb-4">
            Recent Quiz History
          </h2>
          {/* <p className="text-center text-[#5B6D84] text-[14px] sm:text-[16px] font-normal mb-10 max-w-2xl mx-auto">
            Review your recent quiz attempts and track your progress over time.
          </p> */}
          <div className="overflow-x-auto border border-black rounded-2xl overflow-hidden">
            <table className="min-w-full bg-white shadow">
              <thead>
                <tr className="bg-[#FFD25D] text-[#031F42] text-left">
                  <th className="py-3 px-4 sm:py-4 sm:px-6 font-semibold text-[16px] sm:text-[18px] rounded-tl-2xl">
                    Quiz
                  </th>
                  <th className="py-3 px-4 sm:py-4 sm:px-6 font-semibold text-[16px] sm:text-[18px]">Score</th>
                  <th className="py-3 px-4 sm:py-4 sm:px-6 font-semibold text-[16px] sm:text-[18px]">Date</th>
                  <th className="py-3 px-4 sm:py-4 sm:px-6 font-semibold text-[16px] sm:text-[18px] rounded-tr-2xl">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentQuizzes.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-3 px-4 sm:py-4 sm:px-6 text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      {row.assessment}
                    </td>
                    <td className="py-3 px-4 sm:py-4 sm:px-6 text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      {row.score}
                    </td>
                    <td className="py-3 px-4 sm:py-4 sm:px-6 text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      {row.date}
                    </td>
                    <td className="py-3 px-4 sm:py-4 sm:px-6">
                      {row.status === "Pass" ? (
                        <span className="bg-[#14213D] text-white rounded-lg px-3 sm:px-4 py-1 sm:py-2 text-[12px] sm:text-[14px] font-semibold">
                          Pass
                        </span>
                      ) : (
                        <span className="bg-[#F04F4F21] text-[#F04F4F] rounded-lg px-4 sm:px-5 py-1 sm:py-2 text-[12px] sm:text-[14px] font-semibold">
                          Fail
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuizCenter
