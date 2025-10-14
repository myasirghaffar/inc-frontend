"use client"
import { useState, useEffect, useRef } from "react"
import Banner from "../../../components/banner"
import {
  assessmentStat4,
  building,
  bulb,
  Group,
  rate,
  retail,
  whiteBulb,
  whiteDocument,
  whiteGroup,
  yellowDocument,
} from "../../../assests/images/images"

const stats = [
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={yellowDocument || "/placeholder.svg"} alt="Available Cases" className="w-6 h-6" />
      </div>
    ),
    label: "Available Cases",
    value: 6,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={Group || "/placeholder.svg"} alt="Total Participants" className="w-6 h-6" />
      </div>
    ),
    label: "Total Participants",
    value: 8,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={assessmentStat4 || "/placeholder.svg"} alt="Avg. Duration" className="w-6 h-6" />
      </div>
    ),
    label: "Avg. Duration (min)",
    value: 3,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={rate || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    label: "Completion Rate",
    value: "87%",
  },
]

const caseStudies = [
  {
    title: "Craft Brewery Market Expansion",
    desc: "Analyze for expanding a local craft brewery into new regional markets",
    time: "25-30 minutes",
    participants: "15 Participants",
    difficulty: "Intermediate",
    scenario: "Small craft brewery considering expansion ...",
    topics: ["Market Analysis", "Growth Strategy", "Financial Planning"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={building || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    steps: [
      {
        title: "Market Analysis",
        subtitle: "Analyze the target markets and competition",
        questions: [
          "What are the key demographic characteristics of each target state?",
          "Who are the main competitors in these markets?",
          "What are the regulatory differences between states?",
          "What are the current market trends and consumer preferences in these regions?",
        ],
      },
      {
        title: "Financial Planning",
        subtitle: "Evaluate the financial requirements and projections",
        questions: [
          "What are the estimated startup costs for each state?",
          "What revenue projections are realistic for year 1-3?",
          "How will you fund the expansion?",
          "What is the projected ROI for this expansion?",
        ],
      },
      {
        title: "Distribution Strategy",
        subtitle: "Develop the distribution and logistics plan",
        questions: [
          "What distribution model will you use in each state?",
          "How will you manage logistics and supply chain?",
          "What partnerships will you need to establish?",
          "How will you ensure product quality during distribution?",
        ],
      },
      {
        title: "Risk Assessment",
        subtitle: "Identify and plan for potential challenges",
        questions: [
          "What are the major risks associated with this expansion?",
          "How will you mitigate these risks?",
          "What contingency plans will you have in place?",
          "How will you monitor and respond to unforeseen challenges?",
        ],
      },
    ],
    background:
      "Mountain View Brewing Company has been successfully operating in Colorado for 8 years. They currently produce 15,000 barrels annually and have strong local market presence. The leadership team is considering expansion into three new states: Utah, Arizona, and New Mexico.",
    instructions: [
      "Work through each step systematically",
      "Provide detailed responses to all questions",
      "Consider multiple perspectives and stakeholders",
      "Your responses will be saved automatically",
    ],
  },
  {
    title: "Supply Chain Crisis Management",
    desc: "Navigate through a major supply chain disruption affecting raw material availability",
    time: "25-30 minutes",
    participants: "15 Participants",
    difficulty: "Advanced",
    scenario: "Major hops shortage affecting production ...",
    topics: ["Crisis Management", "Operations", "Vendor Relations"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={rate || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    steps: [
      {
        title: "Crisis Assessment",
        subtitle: "Evaluate the scope and impact of the supply chain disruption",
        questions: [
          "What is the extent of the supply shortage?",
          "How long is the disruption expected to last?",
          "Which products will be most affected?",
          "What are the immediate financial implications?",
        ],
      },
      {
        title: "Mitigation Strategies",
        subtitle: "Develop immediate and long-term solutions to address the shortage",
        questions: [
          "What alternative suppliers can be identified?",
          "How can existing inventory be optimized?",
          "What communication strategy will be used for customers and partners?",
          "Are there any short-term production adjustments needed?",
        ],
      },
      {
        title: "Long-Term Resilience",
        subtitle: "Plan for future supply chain disruptions",
        questions: [
          "How can supplier diversification be improved?",
          "What technology can enhance supply chain visibility?",
          "What contingency plans should be formalized?",
          "How will this crisis inform future procurement policies?",
        ],
      },
    ],
    background: "Regional brewery facing critical hops shortage due to climate issues affecting major suppliers.",
    instructions: [
      "Assess the situation quickly and thoroughly",
      "Develop immediate and long-term solutions",
      "Consider impact on all stakeholders",
    ],
  },
  {
    title: "New Product Launch Strategy",
    desc: "Develop a comprehensive launch strategy for a new beer style in a competitive market",
    time: "25-30 minutes",
    participants: "15 Participants",
    difficulty: "Beginner",
    scenario: "Introducing hard seltzer line to traditional ...",
    topics: ["Product Launch", "Marketing", "Consumer Research"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={bulb || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    steps: [
      {
        title: "Market Research",
        subtitle: "Analyze market opportunity and consumer preferences",
        questions: [
          "What is the target demographic for this product?",
          "What are current market trends?",
          "How does this fit with brand positioning?",
          "What are the key competitive products in this segment?",
        ],
      },
      {
        title: "Product Development & Branding",
        subtitle: "Define product features and brand identity",
        questions: [
          "What unique selling propositions will the new product have?",
          "How will the branding resonate with the target audience?",
          "What is the proposed pricing strategy?",
          "What are the production requirements for this new product?",
        ],
      },
      {
        title: "Marketing & Sales Plan",
        subtitle: "Develop a comprehensive launch campaign",
        questions: [
          "What marketing channels will be utilized for the launch?",
          "What sales targets are set for the first year?",
          "How will sales teams be trained on the new product?",
          "What promotional activities are planned?",
        ],
      },
    ],
    background: "Established brewery looking to diversify product portfolio with new beverage category.",
    instructions: [
      "Research market thoroughly",
      "Develop clear positioning strategy",
      "Plan comprehensive launch campaign",
    ],
  },
  {
    title: "Regulatory Compliance Challenge",
    desc: "Address complex compliance issues across multiple state regulations",
    time: "25-30 minutes",
    participants: "15 Participants",
    difficulty: "Intermediate",
    scenario: "New labeling requirements affecting interstate ...",
    topics: ["Compliance", "Legal", "Multi-State Operations"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={yellowDocument || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    steps: [
      {
        title: "Compliance Analysis",
        subtitle: "Review regulatory requirements across jurisdictions",
        questions: [
          "What are the specific compliance requirements?",
          "Which states are affected?",
          "What are the implementation timelines?",
          "What are the potential penalties for non-compliance?",
        ],
      },
      {
        title: "Action Plan Development",
        subtitle: "Develop a strategy to achieve and maintain compliance",
        questions: [
          "What internal processes need to be updated?",
          "What external legal counsel is required?",
          "How will employee training be conducted?",
          "What is the budget allocated for compliance efforts?",
        ],
      },
      {
        title: "Monitoring & Reporting",
        subtitle: "Establish systems for ongoing compliance monitoring",
        questions: [
          "How will compliance be continuously monitored?",
          "What reporting mechanisms will be put in place?",
          "How often will compliance audits be performed?",
          "What is the process for addressing new regulations?",
        ],
      },
    ],
    background: "Multi-state brewery dealing with new regulatory requirements affecting operations.",
    instructions: [
      "Analyze all regulatory requirements",
      "Develop compliance strategy",
      "Plan implementation timeline",
    ],
  },
  {
    title: "Strategic Retail Partnership",
    desc: "Evaluate and negotiate a major retail partnership opportunity",
    time: "25-30 minutes",
    participants: "15 Participants",
    difficulty: "Advanced",
    scenario: "National grocery chain proposing exclusive ...",
    topics: ["Crisis Management", "Operations", "Vendor Relations"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={retail || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    steps: [
      {
        title: "Partnership Evaluation",
        subtitle: "Assess the strategic value of the partnership",
        questions: [
          "What are the benefits and risks?",
          "How does this align with business strategy?",
          "What are the terms and conditions?",
          "What is the potential impact on existing distribution channels?",
        ],
      },
      {
        title: "Negotiation Strategy",
        subtitle: "Develop a strategy for successful negotiation",
        questions: [
          "What are the key negotiation points?",
          "What are our non-negotiables?",
          "Who will lead the negotiation team?",
          "What is the fallback plan if negotiations fail?",
        ],
      },
      {
        title: "Implementation Plan",
        subtitle: "Outline the steps for integrating the partnership",
        questions: [
          "What operational changes are required?",
          "How will marketing efforts be coordinated?",
          "What are the key performance indicators for this partnership?",
          "How will success be measured and reported?",
        ],
      },
    ],
    background:
      "Mountain View Brewing Company has been successfully operating in Colorado for 8 years. They currently produce 15,000 barrels annually and have strong local market presence. The leadership team is considering expansion into three new states: Utah, Arizona, and New Mexico.",
    instructions: [
      "Evaluate partnership terms carefully",
      "Consider long-term implications",
      "Negotiate favorable conditions",
    ],
  },
  {
    title: "Sustainability Initiative Implementation",
    desc: "Design and implement a comprehensive sustainability program",
    time: "25-30 minutes",
    participants: "15 Participants",
    difficulty: "Beginner",
    scenario: "Achieving carbon neutrality within 5 years",
    topics: ["Sustainability", "Operations", "Brand Image"],
    icon: (
      <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
        <img src={Group || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />
      </div>
    ),
    steps: [
      {
        title: "Sustainability Assessment",
        subtitle: "Evaluate current environmental impact",
        questions: [
          "What is the current carbon footprint?",
          "Which areas have the highest impact?",
          "What are achievable reduction targets?",
          "What data is needed to track progress?",
        ],
      },
      {
        title: "Program Design",
        subtitle: "Design a comprehensive sustainability program",
        questions: [
          "What specific initiatives will be implemented (e.g., waste reduction, renewable energy)?",
          "What technologies or practices will be adopted?",
          "What are the estimated costs and benefits of each initiative?",
          "How will employee engagement be fostered?",
        ],
      },
      {
        title: "Implementation & Monitoring",
        subtitle: "Execute the program and track progress",
        questions: [
          "What is the timeline for implementing each initiative?",
          "How will progress be measured and reported?",
          "What are the key milestones and success metrics?",
          "How will the program be communicated to stakeholders?",
        ],
      },
    ],
    background: "Brewery committed to environmental responsibility and carbon neutrality goals.",
    instructions: [
      "Assess current environmental impact",
      "Set realistic sustainability goals",
      "Develop implementation roadmap",
    ],
  },
]

const tips = [
  {
    title: "Analyze Thoroughly",
    desc: "Take time to understand all aspects of the scenario before making decisions",
    icon: <img src={whiteDocument || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />,
  },
  {
    title: "Consider Stakeholders",
    desc: "Think about how your decisions affect all parties involved",
    icon: <img src={whiteGroup || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />,
  },
  {
    title: "Think Strategically",
    desc: "Consider both short-term solutions and long-term implications",
    icon: <img src={whiteBulb || "/placeholder.svg"} alt="Completion Rate" className="w-6 h-6" />,
  },
]

const CaseStudyCenter = () => {
  const [openModal, setOpenModal] = useState(null)
  const [openCaseStudy, setOpenCaseStudy] = useState(null)
  const [caseStep, setCaseStep] = useState(0)
  const [caseResponses, setCaseResponses] = useState({})
  const [searchTerm, setSearchTerm] = useState("")
  const [difficultyFilter, setDifficultyFilter] = useState("All Difficulties")
  const [categoryFilter, setCategoryFilter] = useState("All Categories")
  const caseModalBodyRef = useRef(null)

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (openModal || openCaseStudy !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [openModal, openCaseStudy])

  // Filter case studies based on search and filters
  const filteredCaseStudies = caseStudies.filter((cs) => {
    const matchesSearch =
      cs.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cs.desc.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = difficultyFilter === "All Difficulties" || cs.difficulty === difficultyFilter
    const matchesCategory =
      categoryFilter === "All Categories" ||
      cs.topics.some((topic) => topic.toLowerCase().includes(categoryFilter.toLowerCase()))
    return matchesSearch && matchesDifficulty && matchesCategory
  })

  return (
    <div>
      <Banner
        tagLine={`Case Studies`}
        title={`Beer Industry Case Studies & Strategic Insights`}
        pageName={`Case Studies`}
      />
      {/* Main content with consistent horizontal padding */}
      <div className="px-4 bg-[#fff] pt-12 pb-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-center text-[#031F42] mb-4">
            Case Study Center
          </h2>
          <p className="text-center text-[#5B6D84] text-[14px] sm:text-[16px] font-normal mb-10 max-w-5xl mx-auto">
            Learn from real-world examples with in-depth case studies. This section highlights challenges, solutions,
            and outcomes from various scenarios, providing valuable lessons and practical applications for your own
            strategies.
          </p>
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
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
          {/* Search & Filter - Centered */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-lg shadow-xl p-4 flex flex-col md:flex-row gap-4 items-center max-w-4xl w-full">
              <div className="relative w-full md:flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5B6D84"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder="Search case studies..."
                  className="border-0 rounded-lg px-4 py-2 pl-10 w-full text-[14px] focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                className="border border-[#031F4229] text-[#5B6D8480] rounded-lg px-4 py-2 text-[14px] w-full md:w-auto focus:outline-none bg-white"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
              >
                <option>All Difficulties</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              <select
                className="border border-[#031F4229] text-[#5B6D8480] rounded-lg px-4 py-2 text-[14px] w-full md:w-auto focus:outline-none bg-white"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option>All Categories</option>
                <option>Strategic Planning</option>
                <option>Operations</option>
                <option>Marketing</option>
                <option>Financial</option>
                <option>Compliance</option>
              </select>
            </div>
          </div>
          {/* Case Study Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCaseStudies.map((cs, idx) => (
              <div
                key={cs.title}
                className="flex flex-col rounded-2xl shadow max-w-sm w-full mx-auto border border-black"
              >
                {/* Card Header */}
                <div
                  className="flex flex-col items-center justify-center pt-6 pb-4 px-6 rounded-t-2xl rounded-b-xl relative"
                  style={{ background: "#FFD25D" }}
                >
                  <span className="absolute top-2 right-2 px-2 py-1 rounded-full text-[10px] font-semibold bg-white text-black border border-gray-200">
                    {cs.difficulty}
                  </span>
                  {cs.icon}
                  <h3 className="text-[16px] sm:text-[16px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                    {cs.title}
                  </h3>
                  <p className="text-[#031F4299] text-[12px] sm:text-[12px] font-normal mb-2 text-center">{cs.desc}</p>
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
                        >
                          <path d="M12 6v6l4 2" />
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                      </span>
                      {cs.time}
                    </span>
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
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </span>
                      {cs.participants}
                    </span>
                  </div>
                  <div className="mb-4">
                    <span className="block text-[#031F42] text-[13px] sm:text-[15px] font-normal mb-2">Scenario:</span>
                    <div className="bg-[#EAEAEA3D] rounded px-2 py-1">
                      <p className="text-[#5B6D84] text-[12px] sm:text-[12px] font-normal">{cs.scenario}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="block text-[#031F42] text-[13px] sm:text-[15px] font-normal mb-2">
                      Key Topics:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {cs.topics.map((topic) => (
                        <span key={topic} className="bg-[#EAEAEA3D] rounded px-2 py-1 text-[12px] text-[#5B6D84]">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    className="w-full bg-[#14213D] text-white rounded-lg py-2 font-semibold text-[14px] sm:text-[16px] mt-auto"
                    onClick={() => {
                      setOpenCaseStudy(idx)
                      setCaseStep(0)
                      setCaseResponses({})
                    }}
                  >
                    Start Case Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Case Study Tips Section */}
      <div className="bg-[#F9FAFB] w-full py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-semibold text-center text-[#031F42] mb-10">
            Case Study Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tips.map((tip) => (
              <div key={tip.title} className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden">
                <div className="bg-[#14213D] p-6 flex items-center">
                  <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                    <div className="text-[#14213D]">{tip.icon}</div>
                  </div>
                  <h3 className="text-[18px] font-semibold text-white">{tip.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-[#5B6D84] text-[16px] font-normal">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Case Study Modal */}
      {openCaseStudy !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] relative flex flex-col">
            {/* Modal Header - Fixed */}
            <div className="bg-[#FFD25D] rounded-t-2xl px-4 sm:px-6 pt-4 sm:pt-5 pb-3 flex flex-col items-center relative flex-shrink-0">
              <button
                className="absolute top-2 sm:top-3 right-3 sm:right-4 text-xl sm:text-2xl text-[#14213D] hover:text-black"
                onClick={() => setOpenCaseStudy(null)}
                aria-label="Close"
              >
                &times;
              </button>
              {caseStep === 0 ? (
                <>
                  <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <h3 className="text-[18px] sm:text-[24px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                    {caseStudies[openCaseStudy].title}
                  </h3>
                  <p className="text-[#031F42B2] text-[14px] sm:text-[16px] font-normal mb-1 text-center px-2">
                    Analyze the strategic decisions for expanding a local craft brewery into new regional markets
                  </p>
                </>
              ) : (
                <>
                  {/* Changed items-center to items-start for left alignment */}
                  <div className="w-full flex flex-col items-start">
                    <h3 className="text-[18px] sm:text-[24px] font-semibold text-[#031F42] mb-2">
                      {caseStudies[openCaseStudy].title}
                    </h3>
                    <div className="text-[14px] sm:text-[16px] font-normal text-[#031F42B2] mb-2">
                      Step {caseStep} of {caseStudies[openCaseStudy].steps.length}:{" "}
                      {caseStudies[openCaseStudy].steps[caseStep - 1].title}
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 sm:h-3 bg-white rounded-full mb-2">
                      <div
                        className="h-2 sm:h-3 bg-[#14213D] rounded-full transition-all"
                        style={{ width: `${(caseStep / caseStudies[openCaseStudy].steps.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="absolute top-6 sm:top-8 right-6 sm:right-8 text-lg sm:text-[18px] font-normal text-[#14213D]">
                    {Math.round((caseStep / caseStudies[openCaseStudy].steps.length) * 100)}%
                  </div>
                </>
              )}
            </div>
            {/* Modal Body - Scrollable */}
            <div className="px-4 sm:px-6 py-4 overflow-y-auto flex-1 min-h-0">
              {/* Show intro if step is 0 */}
              {caseStep === 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
                    <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                      <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-1">
                        <img src={assessmentStat4 || "/placeholder.svg"} alt="Time Limit" className="w-6 h-6" />
                      </span>
                      <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                        {caseStudies[openCaseStudy].time}
                      </span>
                      <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                        Estimated time 
                      </span>
                    </div>
                    <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                      <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-1">
                        <img src={rate || "/placeholder.svg"} alt="Difficulty Level" className="w-6 h-6" />
                      </span>
                      <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                        {caseStudies[openCaseStudy].difficulty}
                      </span>
                      <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                        Difficulty Level
                      </span>
                    </div>
                    <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                      <span className="bg-[#14213D] rounded-full w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center mb-1">
                        <img src={Group || "/placeholder.svg"} alt="Category" className="w-6 h-6" />
                      </span>
                      <span className="font-semibold text-[#031F42] text-[11px] sm:text-[13px] text-center">
                        Strategic Planning
                      </span>
                      <span className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84] text-center mt-1">
                        Category
                      </span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-[#031F42] text-[16px] sm:text-[20px] mb-2">Background</h4>
                    <div className="bg-[#EAEAEA3D] rounded-lg p-3">
                      <p className="text-[11px] sm:text-[13px] font-normal text-[#5B6D84]">
                        {caseStudies[openCaseStudy].background}
                      </p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-[#031F42] text-[16px] sm:text-[20px] mb-2">Case Study Steps</h4>
                    {/* Updated grid and styling for case study steps */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {caseStudies[openCaseStudy].steps.map((step, idx) => (
                        <div key={step.title} className="bg-[#F9FAFB] rounded-xl p-4 flex flex-col items-start">
                          <div className="flex items-center mb-1">
                            <span className="bg-[#14213D] text-[#FFD25D] rounded-full w-7 h-7 flex items-center justify-center text-[16px] font-bold mr-3 flex-shrink-0">
                              {idx + 1}
                            </span>
                            <h3 className="text-[16px] font-semibold text-[#031F42]">{step.title}</h3>
                          </div>
                          <p className="text-[12px] text-[#5B6D84] ml-11">{step.subtitle}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-3 sm:p-4 mb-4 border border-black border-l-4 border-l-[#14213D]">
                    <h4 className="font-semibold text-[#031F42] text-[16px] sm:text-[20px] mb-2">Instructions</h4>
                    <ul
                      className="pl-4 sm:pl-5 space-y-2 text-[13px] sm:text-[13px] font-normal text-[#5B6D84]"
                      style={{ listStyle: "none" }}
                    >
                      {caseStudies[openCaseStudy].instructions.map((item, idx) => (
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
                </>
              ) : (
                // Case Study Step Form
                <>
                  <div className="mb-6">
                    {/* Fixed alignment - left aligned with proper spacing */}
                    <div className="flex items-start mb-4">
                      <span className="bg-[#14213D] text-white rounded-full w-7 h-7 flex items-center justify-center text-[14px] mr-3 flex-shrink-0 mt-1">
                        {caseStep}
                      </span>
                      <div className="flex-1">
                        <h4 className="text-[16px] sm:text-[20px] font-semibold text-[#031F42] mb-1">
                          {caseStudies[openCaseStudy].steps[caseStep - 1].title}
                        </h4>
                        <p className="text-[#5B6D84] text-[12px] sm:text-[14px]">
                          {caseStudies[openCaseStudy].steps[caseStep - 1].subtitle}
                        </p>
                      </div>
                    </div>
                    {/* All questions are already displayed here */}
                    {caseStudies[openCaseStudy].steps[caseStep - 1].questions.map((q, idx) => (
                      <div key={q} className="mb-4">
                        <label className="block font-semibold text-[#031F42] text-[14px] sm:text-[16px] mb-2">
                          {idx + 1}. {q}
                        </label>
                        <textarea
                          className="w-full border border-black rounded-lg px-3 py-2 text-[12px] sm:text-[14px] text-[#031F42] resize-none focus:border-[#FFD25D] focus:outline-none"
                          rows={3}
                          placeholder="Enter your response here..."
                          value={caseResponses[`${caseStep}-${idx}`] || ""}
                          onChange={(e) => {
                            setCaseResponses({
                              ...caseResponses,
                              [`${caseStep}-${idx}`]: e.target.value,
                            })
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
            {/* Modal Footer - Fixed */}
            <div className="px-4 sm:px-6 py-4 flex-shrink-0">
              {caseStep === 0 ? (
                <div className="flex justify-center">
                  <button
                    className="bg-[#14213D] text-white rounded-lg px-8 sm:px-24 py-3 font-semibold text-[13px] sm:text-[16px]"
                    onClick={() => setCaseStep(1)}
                  >
                    Begin Case Study
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row justify-between gap-3">
                  <div className="w-full sm:w-auto">
                    {caseStep > 1 && (
                      <button
                        className="border border-[#14213D] text-[#14213D] rounded-lg w-full sm:w-[160px] h-[44px] sm:h-[50px] font-semibold text-[13px] sm:text-[16px] bg-white"
                        onClick={() => setCaseStep((prev) => prev - 1)}
                      >
                        Previous
                      </button>
                    )}
                  </div>
                  <div className="w-full sm:w-auto">
                    {caseStep < caseStudies[openCaseStudy].steps.length ? (
                      <button
                        className="bg-[#14213D] text-white rounded-lg w-full sm:w-[155px] h-[44px] sm:h-[50px] font-semibold text-[13px] sm:text-[16px] ml-0 sm:ml-auto"
                        onClick={() => setCaseStep((prev) => prev + 1)}
                      >
                        Next Step
                      </button>
                    ) : (
                      <button
                        className="bg-[#14213D] text-white rounded-lg w-full sm:w-[250px] h-[44px] sm:h-[50px] font-semibold text-[13px] sm:text-[16px] ml-0 sm:ml-auto"
                        onClick={() => setOpenCaseStudy(null)}
                      >
                        Complete Case Study
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CaseStudyCenter
