"use client"
import { useState, useEffect } from "react"
import Banner from "../../../components/banner"
import {
  assessmentStat1,
  assessmentStat2,
  assessmentStat3,
  assessmentStat4,
  Group,
  questions,
  Self,
  Swot,
  yellowQuestion,
} from "../../../assests/images/images"

const stats = [
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={assessmentStat1 || "/placeholder.svg"} alt="Completed Assessments" className="w-6 h-6" />
      </div>
    ),
    label: "Completed Assessments",
    value: 24,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={assessmentStat2 || "/placeholder.svg"} alt="Active Diagnostics" className="w-6 h-6" />
      </div>
    ),
    label: "Active Diagnostics",
    value: 8,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={assessmentStat3 || "/placeholder.svg"} alt="Avg. Score" className="w-6 h-6" />
      </div>
    ),
    label: "Avg. Score",
    value: "87%",
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={assessmentStat4 || "/placeholder.svg"} alt="Time Invested" className="w-6 h-6" />
      </div>
    ),
    label: "Time Invested",
    value: "42h",
  },
]

const cards = [
  {
    title: "Self Assessment",
    desc: "Evaluate your own knowledge and skills in the beer industry",
    time: "25-30 minutes",
    questions: "45 Questions",
    questionsDisplay: (
      <div className="flex items-center">
        <img src={Swot || "/placeholder.svg"} alt="Questions" className="w-4 h-4 mr-1" />
        45 Questions
      </div>
    ),
    features: ["Personal skill evaluation", "Industry knowledge check", "Career alignment", "Strength identification"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={Self || "/placeholder.svg"} alt="Self Assessment" className="w-8 h-8" />
      </div>
    ),
  },
  {
    title: "Group Assessment",
    desc: "Collaborative evaluation with peers and supervisors",
    time: "45-60 minutes",
    questions: "55 Questions",
    questionsDisplay: (
      <div className="flex items-center">
        <img src={Swot || "/placeholder.svg"} alt="Questions" className="w-4 h-4 mr-1" />
        55 Questions
      </div>
    ),
    features: ["Team collaboration", "Peer feedback", "Group dynamics", "Leadership assessment"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={Group || "/placeholder.svg"} alt="Group Assessment" className="w-8 h-8" />
      </div>
    ),
  },
  {
    title: "SWOT Analysis",
    desc: "Comprehensive analysis of Strengths,Weaknesses,Opportunities,Threats ",
    time: "80-90 minutes",
    questions: "60 Questions",
    questionsDisplay: (
      <div className="flex items-center">
        <img src={Swot || "/placeholder.svg"} alt="Questions" className="w-4 h-4 mr-1" />
        60 Questions
      </div>
    ),
    features: ["Strategic thinking", "Market analysis", "Competitive positioning", "Growth opportunities"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={assessmentStat3 || "/placeholder.svg"} alt="SWOT Analysis" className="w-8 h-8" />
      </div>
    ),
  },
]

const recentAssessments = [
  {
    assessment: "Self Assessment – Q4 2024",
    score: "95%",
    date: "2024-01-15",
    status: "Completed",
  },
  {
    assessment: "Group Assessment - Leadership",
    score: "87%",
    date: "2024-01-15",
    status: "Completed",
  },
  {
    assessment: "SWOT Analysis - Market Entry",
    score: "56%",
    date: "2024-01-15",
    status: "Completed",
  },
  {
    assessment: "Self Assessment – Q4 2025",
    score: "98%",
    date: "2024-01-15",
    status: "In Progress",
  },
  {
    assessment: "Group Assessment",
    score: "90%",
    date: "2024-01-15",
    status: "In Progress",
  },
  {
    assessment: "SWOT Analysis",
    score: "46%",
    date: "2024-01-15",
    status: "Completed",
  },
]

const quizQuestions = [
  {
    question: "What are the three tiers in the beer distribution system?",
    options: [
      "Producer, Distributor, Retailer",
      "Brewer, Wholesaler, Consumer",
      "Manufacturer, Supplier, Vendor",
      "Creator, Middleman, End-User",
    ],
  },
  {
    question: "Which factor most significantly affects beer flavor profile?",
    options: ["Packaging Material", "Water Quality and Composition", "Storage Temperature", "Marketing Strategy"],
  },
  {
    question: "Which factor most significantly affects beer flavor profile?",
    options: ["Packaging Material", "Water Quality and Composition", "Storage Temperature", "Marketing Strategy"],
  },
]

const AssessmentCenter = () => {
  const [openModal, setOpenModal] = useState(null)
  const [quizStep, setQuizStep] = useState(null)
  const [quizAnswers, setQuizAnswers] = useState([])
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (openModal || quizStep !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [openModal, quizStep])
  return (
    <div>
      <Banner
        tagLine={`Assessments`}
        title={`Beer Industry Learning Insights & Self Evaluation`}
        pageName={`Assessments`}
      />
      {/* Main content with consistent horizontal padding */}
      <div className="px-4 bg-[#fff] pt-12 pb-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-center text-[#031F42] mb-4">
            Assessment Center
          </h2>
          <p className="text-center text-[#5B6D84] text-[14px] sm:text-[16px] font-normal mb-10 max-w-5xl mx-auto">
            Challenge your knowledge and track your progress with interactive quizzes and tests. This section is
            designed to reinforce learning, identify strengths, and uncover areas for improvement in a fun and engaging
            way.
          </p>
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#EAEAEAB0] rounded-xl shadow-sm p-6 flex flex-col items-start">
                <div className="flex items-center w-full">
                  {stat.icon}
                  <span className="ml-auto text-[20px] sm:text-[24px] font-semibold text-[#031F42]">{stat.value}</span>
                </div>
                <span className="text-[12px] sm:text-[14px] font-normal text-[#5B6D84] mt-4 text-left">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
          {/* Assessment Cards */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
            {cards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-2xl shadow max-w-sm w-full mx-auto border border-black"
              >
                {/* Card Header */}
                <div
                  className="flex flex-col items-center justify-center pt-6 pb-4 px-6 rounded-t-2xl rounded-b-xl"
                  style={{ background: "#FFD25D" }}
                >
                  {card.icon}
                  <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                    {card.title}
                  </h3>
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
                      {card.questionsDisplay}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#031F42] text-[13px] sm:text-[15px] font-normal mb-4">
                      Key Features:
                    </span>
                    <ul className="space-y-2">
                      {" "}
                      {/* Increased gap between features */}
                      {card.features.map((f) => (
                        <li key={f} className="flex items-center text-[12px] sm:text-[12px] font-normal text-[#5B6D84]">
                          <span className="mr-2 flex-shrink-0">
                            {/* Slightly smaller tick SVG */}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#14213D"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-circle-check-big-icon lucide-circle-check-big"
                            >
                              <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                              <path d="m9 11 3 3L22 4" />
                            </svg>
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    className="w-full bg-[#14213D] text-white rounded-lg py-2 font-semibold text-[14px] sm:text-[16px] mt-6"
                    onClick={() => setOpenModal(card.title)}
                  >
                    Start Assessment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Modal */}
        {openModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-2 sm:p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative flex flex-col">
              {/* Modal Header */}
              <div className="bg-[#FFD25D] rounded-t-2xl px-4 sm:px-8 pt-4 sm:pt-5 pb-3 flex flex-col items-center relative flex-shrink-0">
                <button
                  className="absolute top-2 sm:top-3 right-3 sm:right-4 text-xl sm:text-2xl text-[#14213D] hover:text-black"
                  onClick={() => setOpenModal(null)}
                  aria-label="Close"
                >
                  &times;
                </button>
                {cards.find((c) => c.title === openModal)?.icon}
                <h3 className="text-[18px] sm:text-[24px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                  {openModal}
                </h3>
                <p className="text-[#031F42B2] text-[14px] sm:text-[16px] font-normal mb-1 text-center px-2">
                  {cards.find((c) => c.title === openModal)?.desc}
                </p>
              </div>
              {/* Modal Body - Scrollable */}
              <div className="px-4 sm:px-6 py-4 overflow-y-auto flex-1 min-h-0">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-2">
                      <img src={assessmentStat4 || "/placeholder.svg"} alt="Time" className="w-4 sm:w-5 h-4 sm:h-5" />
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
                      <img
                        src={yellowQuestion || "/placeholder.svg"}
                        alt="Questions"
                        className="w-4 sm:w-5 h-4 sm:h-5"
                      />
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
                      <img src={questions || "/placeholder.svg"} alt="Auto-Save" className="w-4 sm:w-5 h-4 sm:h-5" />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                      Auto-Save
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                      Progress Saved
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
                      "Read each question carefully before selecting your answer",
                      "You can navigate back and forth between questions",
                      "Your progress is automatically saved",
                      "You can pause and resume the assessment at any time",
                      "Ensure you have a stable internet connection",
                    ].map((item, idx) => (
                      <li
                        key={item}
                        style={{
                          position: "relative",
                          paddingLeft: "1.3em", // slightly less padding
                          marginBottom: "0.5em",
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            top: "50%",
                            width: "0.55em", // smaller dot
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
                    className="bg-[#14213D] text-white rounded-lg px-8 sm:px-14 py-2 font-semibold text-[15px] sm:text-[16px]"
                    onClick={() => {
                      setQuizStep(0)
                      setOpenModal(null)
                      setQuizAnswers([])
                    }}
                  >
                    Begin Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Quiz Modal */}
        {quizStep !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-2 sm:p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative flex flex-col">
              {/* Quiz Header */}
              <div className="bg-[#FFD25D] rounded-t-2xl px-4 sm:px-8 pt-4 sm:pt-5 pb-3 flex flex-col items-start relative flex-shrink-0">
                <button
                  className="absolute top-2 sm:top-3 right-3 sm:right-4 text-xl sm:text-2xl text-[#14213D] hover:text-black"
                  onClick={() => setQuizStep(null)}
                  aria-label="Close"
                >
                  &times;
                </button>
                <h3 className="text-[18px] sm:text-[24px] font-semibold text-[#031F42] mb-2">
                  {openModal || "Self Assessment"}
                </h3>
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
                <div className="absolute top-6 sm:top-8 right-6 sm:right-8 text-[15px] sm:text-[18px] font-normal text-[#14213D]">
                  {Math.round(((quizStep + 1) / quizQuestions.length) * 100)}%
                </div>
              </div>
              {/* Quiz Body - Scrollable */}
              <div className="px-4 sm:px-6 py-4 sm:py-6 overflow-y-auto flex-1 min-h-0">
                <div className="mb-6">
                  <h4 className="text-[16px] sm:text-[18px] font-semibold text-[#031F42] mb-4">
                    {quizQuestions[quizStep].question}
                  </h4>
                  <div className="space-y-3 sm:space-y-4">
                    {quizQuestions[quizStep].options.map((opt, idx) => (
                      <label
                        key={opt}
                        className={`flex items-center border border-black rounded-lg px-3 sm:px-4 py-2 sm:py-3 cursor-pointer transition
                              ${
                                quizAnswers[quizStep] === idx
                                  ? "border-[#FFD25D] bg-[#FFF7E1]"
                                  : "border-black bg-white"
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
                      className="bg-[#14213D] text-white rounded-lg px-4 sm:px-8 py-2 font-semibold text-[13px] sm:text-[16px] ml-auto"
                      disabled={quizAnswers[quizStep] === undefined}
                      onClick={() => setQuizStep(null)}
                    >
                      Complete Assessment
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Recent Assessments Section with consistent horizontal padding */}
      <div className="bg-[#F9FAFB] w-full py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-center text-[#031F42] mb-4">
            Recent Assessments
          </h2>
          <p className="text-center text-[#5B6D84] text-[14px] sm:text-[16px] font-normal mb-10 max-w-2xl mx-auto">
            Gain insights into your skills, team dynamics, and strategic potential through interactive assessments
            tailored for the beer industry.
          </p>
          <div className="overflow-x-auto border border-black rounded-2xl overflow-hidden">
            <table className="min-w-full bg-white shadow">
              <thead>
                <tr className="bg-[#FFD25D] text-[#031F42] text-left">
                  <th className="py-3 sm:py-4 px-4 sm:px-6 font-semibold text-[14px] sm:text-[18px] rounded-tl-2xl">
                    Assessment
                  </th>
                  <th className="py-3 sm:py-4 px-4 sm:px-6 font-semibold text-[14px] sm:text-[18px]">Score</th>
                  <th className="py-3 sm:py-4 px-4 sm:px-6 font-semibold text-[14px] sm:text-[18px]">Date</th>
                  <th className="py-3 sm:py-4 px-4 sm:px-6 font-semibold text-[14px] sm:text-[18px] rounded-tr-2xl">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentAssessments.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-3 sm:py-4 px-4 sm:px-6 text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      {row.assessment}
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6 text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      {row.score}
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6 text-[#5B6D84] text-[12px] sm:text-[14px] font-normal">
                      {row.date}
                    </td>
                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      {row.status === "Completed" ? (
                        <span className="bg-[#14213D] text-white rounded-lg px-2 sm:px-4 py-1 sm:py-2 text-[12px] sm:text-[14px] font-semibold">
                          Completed
                        </span>
                      ) : (
                        <span className="bg-[#FFD25D] text-[#14213D] rounded-lg px-2 sm:px-4 py-1 sm:py-2 text-[12px] sm:text-[14px] font-semibold">
                          In Progress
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

export default AssessmentCenter
