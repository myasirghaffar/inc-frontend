import React, { useState, useEffect } from "react";
import { arrowup, badgegold, cardsIcon, cardsIcon2, clockRecent, retationRate, reverseIcon } from "../../../../../assests/icons/icons";
import { IoBookOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { glassImg01, glassImg2, glassImg3, glassImg4, glassImg5, glassImg6 } from "../../../../../assests/images/images";

const stats = [
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img
          src={cardsIcon}
          alt="Completed Assessments"
          className="w-6 h-6"
        />
      </div>
    ),
    label: "Total Cards",
    value: 270,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img
          src={clockRecent}
          alt="Active Diagnostics"
          className="w-6 h-6"
        />
      </div>
    ),
    label: "Study Sessions",
    value: 55,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={arrowup} alt="Avg. Score" className="w-6 h-6" />
      </div>
    ),
    label: "Average Score",
    value: "83%",
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={retationRate} alt="Time Invested" className="w-6 h-6" />
      </div>
    ),
    label: "Retention Rate",
    value: "92%",
  },
];


const flashCards = [
  {
    image: glassImg01,
    badge: { label: "Beginner", color: "bg-white text-[#031F42]" },
    title: "3-Tier System",
    desc: "Fundamental terminology and concepts",
    cards: 45,
    avgScore: 87,
    sessions: 8,
    topics: ["3-Tier System", "Basic Terms", "Industry Overview", "History"],
  },
  {
    image: glassImg2,
    title: "Brewing Process",
    desc: "Essential brewing techniques and processes",
    cards: 38,
    avgScore: 83,
    sessions: 15,
    topics: ["Mashing", "Fermentation", "Quality Control", "Packaging"],
  },
  {
    image: glassImg3,
    title: "Beer Styles",
    desc: "Understanding different beer styles and characteristics",
    cards: 75,
    avgScore: 89,
    sessions: 12,
    topics: ["Ales", "Lagers", "Specialty Styles", "Flavor Profiles"],
  },
  {
    image: glassImg4,
    title: "Sales Techniques",
    desc: "Effective sales strategies and customer relations",
    cards: 25,
    avgScore: 87,
    sessions: 8,
    topics: ["Retail Calls", "Negotiation", "Product Knowledge", "Customer Relations"],
  },
  {
    image: glassImg5,
    title: "Compliance & Regulations",
    desc: "Legal requirements and regulatory compliance",
    cards: 28,
    avgScore: 83,
    sessions: 15,
    topics: ["Federal Laws", "State Regulations", "Licensing", "Labeling"],
  },
  {
    image: glassImg6,
    title: "Flavor Mapping",
    desc: "Understanding taste profiles and flavor characteristics",
    cards: 52,
    avgScore: 89,
    sessions: 12,
    topics: ["Hop Flavors", "Malt Profiles", "Off-Flavors", "Tasting Notes"],
  },
];

// Add flashcard data for each topic (for demo, 3 cards per topic)
const flashcardSets = {
  "3-Tier System": [
    {
      question: 'What does the "3-Tier System" refer to in the beer industry?',
      answer: 'The three-tier system separates the beer industry into three distinct levels: Producer (breweries), Distributor (wholesalers), and Retailer (bars, restaurants, stores). This system was established after Prohibition to prevent monopolies and ensure fair competition.'
    },
    {
      question: 'What is IBU and what does it measure?',
      answer: 'IBU stands for International Bitterness Units. It measures the bitterness of beer, specifically the concentration of compounds from hops that create bitter taste. Higher IBU values indicate more bitter beer.'
    },
    {
      question: 'What are the four main ingredients in beer?',
      answer: 'Water, malted grains (usually barley), hops, and yeast. Water makes up about 90-95% of beer, malted grains provide sugars for fermentation, hops add bitterness and flavor, and yeast converts sugars into alcohol and CO2.'
    }
  ],
  "Brewing Process": [
    {
      question: 'What is the first step in the brewing process?',
      answer: 'Mashing is typically the first step, where grains are mixed with water and heated to convert starches to sugars.'
    },
    {
      question: 'What is fermentation in brewing?',
      answer: 'Fermentation is the process where yeast converts sugars into alcohol and carbon dioxide.'
    },
    {
      question: 'What is the purpose of boiling the wort?',
      answer: 'Boiling sterilizes the wort and extracts bitterness and aroma from hops.'
    }
  ],
  "Beer Styles": [
    {
      question: 'Name two main categories of beer styles.',
      answer: 'Ales and lagers are the two main categories.'
    },
    {
      question: 'What is a stout?',
      answer: 'A stout is a dark, rich ale known for its roasted malt flavors.'
    },
    {
      question: 'What is a pilsner?',
      answer: 'A pilsner is a type of pale lager that is crisp and refreshing.'
    }
  ],
  "Sales Techniques": [
    {
      question: 'What is upselling in sales?',
      answer: 'Upselling is encouraging customers to purchase a higher-end product or add-ons.'
    },
    {
      question: 'Why is product knowledge important in sales?',
      answer: 'Product knowledge helps build trust and allows you to answer customer questions confidently.'
    },
    {
      question: 'What is a common negotiation tactic?',
      answer: 'Finding a win-win solution is a common and effective negotiation tactic.'
    }
  ],
  "Compliance & Regulations": [
    {
      question: 'What is the legal drinking age in most countries?',
      answer: 'The legal drinking age is typically 18 or 21, depending on the country.'
    },
    {
      question: 'Why are beer labels regulated?',
      answer: 'Labels are regulated to ensure consumers have accurate information and to comply with legal requirements.'
    },
    {
      question: 'What is a liquor license?',
      answer: 'A liquor license is a permit required to sell alcoholic beverages.'
    }
  ],
  "Flavor Mapping": [
    {
      question: 'What are off-flavors in beer?',
      answer: 'Off-flavors are undesirable tastes or aromas caused by issues in brewing, fermentation, or storage.'
    },
    {
      question: 'What does malt contribute to beer flavor?',
      answer: 'Malt provides sweetness, body, and color to beer.'
    },
    {
      question: 'What is a hop profile?',
      answer: 'A hop profile describes the bitterness, aroma, and flavor characteristics contributed by hops.'
    }
  ]
};

const FcCenter = () => {
  const [openModal, setOpenModal] = useState(null);
  const [studySession, setStudySession] = useState({
    topic: null,
    step: 0,
    showAnswer: false,
    correct: 0,
    failed: 0,
    complete: false,
  });

  // Helper to start a study session for a topic
  const startStudySession = (topic) => {
    setStudySession({
      topic,
      step: 0,
      showAnswer: false,
      correct: 0,
      failed: 0,
      complete: false,
    });
    setOpenModal(null);
  };

  // Helper to handle answer
  const handleAnswer = (isCorrect) => {
    const set = flashcardSets[studySession.topic] || [];
    const nextStep = studySession.step + 1;
    const correct = studySession.correct + (isCorrect ? 1 : 0);
    const failed = studySession.failed + (isCorrect ? 0 : 1);
    if (nextStep >= set.length) {
      setStudySession({ ...studySession, correct, failed, complete: true });
    } else {
      setStudySession({
        ...studySession,
        step: nextStep,
        showAnswer: false,
        correct,
        failed,
      });
    }
  };

  // Helper to reset session
  const resetSession = () => {
    setStudySession({
      topic: null,
      step: 0,
      showAnswer: false,
      correct: 0,
      failed: 0,
      complete: false,
    });
  };

  // Prevent background scrolling when modals are open
  useEffect(() => {
    if (openModal || studySession.topic) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scrolling when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [openModal, studySession.topic]);

  return (
    <div>
      {/* Main content with consistent horizontal padding */}
      <div className="">
        <div className="py-12 md:py-24 px-4 max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-center text-[#031F42] mb-3 md:mb-4">
            Flash Cards Center
          </h2>
          <p className="text-center text-[#5B6D84] text-[14px] md:text-[16px] font-normal mb-8 md:mb-10 max-w-5xl mx-auto px-2">
            Boost your retention and recall with flash cards tailored to key
            concepts and terminology. This section offers a quick and effective
            way to reinforce learning, making it easy to study anytime,
            anywhere.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#EAEAEAB0] rounded-xl shadow-sm p-4 md:p-6 flex flex-col items-start"
              >
                <div className="flex items-center w-full">
                  {stat.icon}
                  <span className="ml-auto text-[20px] md:text-[24px] font-semibold text-[#031F42]">
                    {stat.value}
                  </span>
                </div>
                <span className="text-[12px] md:text-[14px] font-normal text-[#5B6D84] mt-3 md:mt-4 text-left">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Flash Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
  {flashCards.map((card, idx) => (
    <div
      key={card.title || idx}
      className="flex flex-col rounded-2xl shadow max-w-sm w-full mx-auto border border-[#E5E7EB] bg-white overflow-hidden"
    >
      {/* Card Header */}
      <div className="relative h-40 md:h-48 w-full group">
  <img
    src={card.image}
    alt={card.title || "Flashcard image"}
    className="w-full h-full object-cover"
  />

  {/* Dark overlay on hover */}
  <div className="absolute inset-0 bg-[#00000099] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

  {/* Show badge, title & desc only for first card */}
  {idx === 0 && (
    <>
      <span
        className={`absolute top-[5.3125rem] left-3 px-3 py-1 text-[0.625rem] rounded-full font-normal ${card.badge.color}`}
      >
        {card.badge.label}
      </span>
      <div className="absolute bottom-4 left-4 text-white z-10">
        <h3 className="text-[18px] font-semibold mb-1">{card.title}</h3>
        <p className="text-[14px] opacity-90">{card.desc}</p>
      </div>
    </>
  )}
</div>


      {/* Card Body */}
      <div className="flex flex-col flex-1 px-4 md:px-6 pt-3 md:pt-4 pb-4 md:pb-6 rounded-b-2xl">
        <div className="flex items-center justify-between mb-4 md:mb-6">
        <span className="flex items-center text-secondary text-[12px] md:text-[14px]">
                      <img src={cardsIcon2} alt="Cards" className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                      {card.cards} cards
                    </span>
          <span className="text-secondary text-[12px] md:text-[14px]">
            {card.avgScore}% avg. score
          </span>
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="text-primary text-[13px] md:text-[15px] font-normal">
            Study Sessions
          </span>
          <span className="text-primary text-[13px] md:text-[14px] font-normal">
            {card.sessions}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-[#F3F4F6] rounded-full mb-4 md:mb-6">
          <div
            className="h-2 bg-primary rounded-full transition-all"
            style={{ width: `${Math.min((card.sessions / 15) * 100, 100)}%` }}
          />
        </div>

        {/* Topics */}
        <div className="mb-4 md:mb-6">
          <span className="block text-primary text-[13px] md:text-[15px] mb-2 font-normal">
            Topics:
          </span>
          <div className="flex flex-wrap gap-1.5 md:gap-2">
            {card.topics.map((topic) => (
              <span
                key={topic}
                className="bg-[#F3F4F6] text-secondary text-[10px] md:text-[12px] rounded-md px-2 md:px-3 py-1"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Button */}
        <button
          className="w-full bg-primary text-white rounded-lg py-2.5 md:py-3 font-semibold text-[14px] md:text-[16px] mt-auto"
          onClick={() => startStudySession(card.title)}
        >
          Start Case Study
        </button>
      </div>
    </div>
  ))}
</div>

        </div>

        {/* Modal */}
        {openModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full relative flex flex-col max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="bg-[#FFD25D] rounded-t-2xl px-4 md:px-8 pt-4 md:pt-5 pb-3 flex flex-col items-center relative">
                <button
                  className="absolute top-2 md:top-3 right-3 md:right-4 text-2xl md:text-2xl text-[#14213D] hover:text-black"
                  onClick={() => setOpenModal(null)}
                  aria-label="Close"
                >
                  &times;
                </button>
                {flashCards.find((c) => c.title === openModal)?.icon}
                <h3 className="text-[20px] md:text-[24px] font-semibold text-primary mt-2 mb-1 text-center">
                  {openModal}
                </h3>
                <p className="text-primary text-[14px] md:text-[16px] font-normal mb-1 text-center px-2">
                  {flashCards.find((c) => c.title === openModal)?.desc}
                </p>
              </div>
              {/* Modal Body */}
              <div className="px-4 md:px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-4">
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center mb-1">
                      <img
                        src={clockRecent}
                        alt="Time"
                        className="w-5 h-5"
                      />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[12px] md:text-[13px]">
                      {flashCards.find((c) => c.title === openModal)?.time}
                    </span>
                    <span className="text-[11px] md:text-[13px] font-normal text-[#5B6D84]">
                      Estimated Time
                    </span>
                  </div>
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center mb-1">
                      <img
                        src={cardsIcon2}
                        alt="Questions"
                        className="w-5 h-5"
                      />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[12px] md:text-[13px]">
                      {flashCards.find((c) => c.title === openModal)?.questions}
                    </span>
                    <span className="text-[11px] md:text-[13px] font-normal text-[#5B6D84]">
                      Total Items
                    </span>
                  </div>
                  <div className="bg-[#EAEAEA3D] rounded-xl flex flex-col items-center py-3 px-2">
                    <span className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center mb-1">
                      <img
                        src={clockRecent}
                        alt="Auto-Save"
                        className="w-5 h-5"
                      />
                    </span>
                    <span className="font-semibold text-[#031F42] text-[12px] md:text-[13px]">
                      Auto-Save
                    </span>
                    <span className="text-[11px] md:text-[13px] font-normal text-[#5B6D84]">
                      Progress Saved
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-3 md:p-4 mb-4 border border-black border-l-4 border-l-[#14213D]">
                  <h4 className="font-semibold text-[#031F42] text-[16px] md:text-[20px] mb-2">
                    Instructions
                  </h4>
                  <ul className="list-disc pl-4 md:pl-5 space-y-1 text-[12px] md:text-[13px] font-normal text-[#5B6D84]">
                    <li>
                      Read each question carefully before selecting your answer
                    </li>
                    <li>You can navigate back and forth between questions</li>
                    <li>Your progress is automatically saved</li>
                    <li>You can pause and resume the assessment at any time</li>
                    <li>Ensure you have a stable internet connection</li>
                  </ul>
                </div>
                <div className="flex justify-center">
                  <button
                    className="bg-[#14213D] text-white rounded-lg px-10 md:px-14 py-2.5 md:py-2 font-semibold text-[14px] md:text-[15px] w-full md:w-auto"
                    onClick={() => {
                      setOpenModal(null);
                    }}
                  >
                    Begin Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}


        {studySession.topic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full relative flex flex-col max-h-[90vh] md:max-h-[80vh] min-h-[400px] md:min-h-[500px] overflow-y-auto">
              {/* Header */}
              <div className="bg-[#FFD25D] rounded-t-2xl px-4 md:px-8 pt-5 md:pt-7 pb-3 md:pb-4 flex flex-col">
                <div className="flex items-center justify-between mb-2 gap-2">
                  <h3 className="text-[16px] md:text-lg lg:text-[24px] font-semibold text-[#031F42] flex-1">{flashcardSets[studySession.topic][studySession.step]?.question.split('"')[1] || studySession.topic}</h3>
                  <span className="text-primary text-[14px] md:text-lg font-semibold">{Math.round(((studySession.step+1)/(flashcardSets[studySession.topic].length))*100)}%</span>
                </div>
                <div className="text-primary/70 text-[12px] md:text-md mb-2">Flash Card {studySession.step+1}/{flashcardSets[studySession.topic].length}</div>
                <div className="w-full h-2 bg-white rounded-full mb-2">
                  <div
                    className="h-2 bg-[#14213D] rounded-full transition-all"
                    style={{ width: `${((studySession.step+1)/flashcardSets[studySession.topic].length)*100}%` }}
                  />
                </div>
              </div>
              {/* Progress Row */}
              <div className="flex justify-end gap-6 md:gap-12 px-4 md:px-8 pt-3 md:pt-4">
                <div className="flex gap-1.5 md:gap-2 items-center text-secondary text-[12px] md:text-md font-normal">
                  <span>Correct</span>
                  <span className="font-normal">{studySession.correct}</span>
                </div>
                <div className="flex gap-1.5 md:gap-2 items-center text-secondary text-[12px] md:text-md font-normal">
                  <span>Failed</span>
                  <span className="font-normal">{studySession.failed}</span>
                </div>
              </div>
              {/* Question/Answer */}
              <div className="flex flex-col items-center justify-center flex-1 px-4 md:px-4 py-6 md:py-8">
                <div className="text-center text-primary text-[15px] md:text-lg font-semibold mb-6 md:mb-8 px-2">
                  {flashcardSets[studySession.topic][studySession.step]?.question}
                </div>
                {!studySession.showAnswer ? (
                  <button
                    className="flex items-center gap-2 bg-primary text-white rounded-lg px-6 md:px-4 py-2.5 md:py-3 font-semibold text-[13px] md:text-sm"
                    onClick={() => setStudySession({ ...studySession, showAnswer: true })}
                  >
                    <MdOutlineRemoveRedEye className="text-lg md:text-xl" />
                    Show Answer
                  </button>
                ) : (
                  <>
                    <div className="w-full max-w-xl mb-4 md:mb-4">
                      <div className="bg-white border border-primary/40 rounded-lg px-4 md:px-6 py-3 md:py-4 text-left text-primary/50 text-[13px] md:text-sm">
                        <span className="block font-normal mb-1 text-primary/50">Answer:</span>
                        {flashcardSets[studySession.topic][studySession.step]?.answer}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center w-full max-w-md px-2">
                      <button
                        className="flex items-center justify-center gap-2 bg-[#F04F4F] text-white rounded-md px-6 md:px-8 py-2.5 md:py-2 font-semibold text-[13px] md:text-md w-full sm:w-auto"
                        onClick={() => handleAnswer(false)}
                      >
                        <span className="text-lg md:text-xl">&#10005;</span> Incorrect
                      </button>
                      <button
                        className="flex items-center justify-center gap-2 bg-[#008000] text-white rounded-md px-6 md:px-10 py-2.5 md:py-2 font-semibold text-[13px] md:text-md w-full sm:w-auto"
                        onClick={() => handleAnswer(true)}
                      >
                        <span className="text-lg md:text-xl">&#10003;</span> Correct
                      </button>
                    </div>
                  </>
                )}
              </div>
              {/* Completion Modal */}
              {studySession.complete && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-2xl z-10 px-4 md:px-2 py-6 md:py-4">
                  <h2 className="text-[20px] md:text-xl lg:text-3xl font-semibold text-primary mb-2 text-center">Session Complete!</h2>
                  {/* <p className="text-secondary text-[13px] md:text-sm lg:text-md text-center mb-6 md:mb-8">You've finished studying {studySession.topic}</p> */}
                  <p className="text-secondary text-[13px] md:text-sm lg:text-md text-center mb-6 md:mb-8">You've finished studying Beer Industry Basics</p>

                  <div className="grid grid-cols-3 md:grid-cols-3 gap-2 md:gap-3 lg:gap-6 mb-6 md:mb-8 w-full max-w-sm md:max-w-2xl px-2">
                    <div className="bg-white border border-b-4 border-[#FFD25D] rounded-xl px-3 py-3 md:px-6 md:py-4 lg:px-12 lg:py-10 flex flex-col items-center shadow-sm">
                      <span className="text-[18px] md:text-xl lg:text-2xl font-semibold text-primary">{studySession.correct}</span>
                      <span className="text-secondary text-[10px] md:text-xs lg:text-sm mt-1 md:mt-2">Correct</span>
                    </div>
                    <div className="bg-white border border-b-4 border-[#FFD25D] rounded-xl px-3 py-3 md:px-6 md:py-4 lg:px-12 lg:py-10 flex flex-col items-center shadow-sm">
                      <span className="text-[18px] md:text-xl lg:text-2xl font-semibold text-primary">{studySession.failed}</span>
                      <span className="text-secondary text-[10px] md:text-xs lg:text-sm mt-1 md:mt-2">Incorrect</span>
                    </div>
                    <div className="bg-white border border-b-4 border-[#FFD25D] rounded-xl px-3 py-3 md:px-6 md:py-4 lg:px-12 lg:py-10 flex flex-col items-center shadow-sm">
                      <span className="text-[18px] md:text-xl lg:text-2xl font-semibold text-primary">{Math.round((studySession.correct/(studySession.correct+studySession.failed))*100) || 0}%</span>
                      <span className="text-secondary text-[10px] md:text-xs lg:text-sm mt-1 md:mt-2">Score</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-3 md:gap-4 w-full max-w-sm md:max-w-2xl px-2">
                    <button
                      className="bg-primary text-white rounded-md px-6 md:px-8 py-3 md:py-4 font-semibold text-[13px] md:text-sm w-full"
                      onClick={() => startStudySession(studySession.topic)}
                    >
                      Study Again
                    </button>
                    <button
                      className="border border-primary text-primary rounded-md px-6 md:px-8 py-3 md:py-2 font-semibold text-[13px] md:text-sm bg-white w-full"
                      onClick={resetSession}
                    >
                      Back to Flash Cards
                    </button>
                  </div>
                </div>
              )}
              {/* Close button */}
              <button
                className="absolute top-[0.125rem] md:top-2 right-4 md:right-6 text-[1.25rem] md:text-xl text-primary hover:text-black z-20"
                onClick={resetSession}
                aria-label="Close"
              >
                &times;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FcCenter;
