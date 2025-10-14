"use client";
import { useState, useEffect } from "react";
import Banner from "../../../components/banner";
import { FaClock, FaLock } from "react-icons/fa";
import {
  assessmentStat1,
  assessmentStat4,
  yellowQuestion,
  questions,
  win,
  famicon,
  starIcon,
  Swot,
} from "../../../assests/images/images";

import Icon from "../../../assests/images/quizIcon.png";
import Hero from "../../../assests/images/quiztestHero.png";
import one from "../../../assests/images/1.png";
import two from "../../../assests/images/2.png";
import three from "../../../assests/images/3.png";
import book from "../../../assests/images/book.png";
import medal from "../../../assests/images/medal.png";
import gift from "../../../assests/images/gitft.png";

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
];

const cards = [
  {
    title: "Level 1",
    levelName: "Foundation Level",
    desc: "Basic beer industry knowledge and terminology",
    time: "15 minutes", // Used for timer initialization
    questions: "20 Questions",
    features: [
      "Industry Overview",
      "Basic Terminology",
      "3-Tier System",
      "Beer Styles",
    ],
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
    features: [
      "Brewing Process",
      "Quality Control",
      "Sales Techniques",
      "Compliance",
    ],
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
    features: [
      "Strategic Planning",
      "Market Analysis",
      "Leadership",
      "Innovation",
    ],
    img: famicon,
    percent: "70%",
    difficulty: "Advanced",
    showLockIcon: true,
  },
];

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
    question:
      "Which ingredient is primarily responsible for beer's alcohol content?",
    options: ["Hops", "Water", "Malt/Grain", "Yeast"],
  },
  {
    question: "What temperature range is optimal for serving most lagers?",
    options: [
      "32-36F(0°-2°C)",
      "38-42F(3°-6°C)",
      "45-50F(3°-6°C)",
      "48-52F(3°-6°C)",
    ], // Added new option
  },
];

const recentQuizzes = [
  {
    icon: Icon,
    text: "Learn fun facts about brewing, distribution, and retail.",
  },
  {
    icon: Icon,
    text: "Challenge your friends and see who's the real beer expert.",
  },
  {
    icon: Icon,
    text: "Perfect for beer enthusiasts, industry professionals, and trivia lovers.",
  },
];

const infoquiz = [
  {
    icon: one,
    title: "Answer 20 Questions",
    text: (
      <>
        Test your knowledge across brewing,
        <br />
        distribution, retail, and beer culture.
      </>
    ),
  },
  {
    icon: two,
    title: "Get Your Score",
    text: (
      <>
        Find out if you’re a Beer Beginner, <br /> Enthusiast, or Expert.
      </>
    ),
  },
  {
    icon: three,
    title: "Share Your Results",
    text: (
      <>
        Challenge your friends to beat your <br /> score!{" "}
      </>
    ),
  },
];

const quizCondition = [
  {
    icon: medal,
    title: "Bragging Rights",
    text: "Show off your beer knowledge.",
  },
  {
    icon: book,
    title: "Continuous Learning Culture",
    text: (
      <>
        Discover fun and surprising facts about the <br /> beer industry
      </>
    ),
  },
  {
    icon: gift,
    title: "Respect for Legacy",
    text: (
      <>
        Complete the quiz and unlock a special offer <br /> (e.g., a discount at
        a brewery, free beer- <br /> related content, or entry into a giveaway)
      </>
    ),
  },
];

// Helper function to format time for display (MM:SS)
const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};

const QuizCenter = () => {
  const [openModal, setOpenModal] = useState(null);
  const [activeQuizTitle, setActiveQuizTitle] = useState(null);
  const [quizStep, setQuizStep] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0); // State for timer
  const [timerRunning, setTimerRunning] = useState(false); // State to control timer

  const correctCount = quizAnswers.filter((ans, idx) => ans === 0).length;
  const percentScore = Math.round((correctCount / quizQuestions.length) * 100);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (openModal || quizStep !== null || showResult) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openModal, quizStep, showResult]);

  // Timer logic
  useEffect(() => {
    let interval;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerRunning) {
      // Quiz automatically completes when time runs out
      setQuizStep(null);
      setShowResult(true);
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  const currentCard = cards.find((c) => c.title === openModal); // Find the current card for modal

  return (
    <div className="">
      <Banner
        tagLine={`Quizzes & Tests`}
        title={`How Well Do You Know the Beer Industry?`}
        pageName={`Quizzes & Tests`}
      />
      <div className="bg-[#fff] pt-[100px] pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] font-semibold text-center text-[#031F42] mb-8">
            Are you a Beer Beginner or a <br /> Beer Industry Expert?
          </h2>
          <p className="text-center text-[#5B6D84] text-[0.875rem] sm:text-[1rem] font-normal mb-8 max-w-5xl mx-auto">
            Take the quiz to find out and learn something new about the world of
            beer!
          </p>
          <button className="bg-[#031F42] text-white px-9 py-3 rounded-[0.5rem] font-semibold text-[0.875rem] md:text-[1rem] leading-[25px] mx-auto block ">
            Start the Quiz Now
          </button>
        </div>

        {/* Why Take the Quiz? */}
        <div className="flex flex-col lg:flex-row items-center px-4 md:px-[20px] lg:px-[10px] gap-8 pt-[50px] md:pt-[100px] max-w-7xl mx-auto">
          {/* left text */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] font-semibold leading-[50px] text-[#031F42] mb-8">
              Why Take the Quiz?
            </h2>
            <p className="text-[#031F42] text-[0.875rem] sm:text-[1.5rem] leading-[34px] font-normal mb-8 max-w-5xl mx-auto">
              Think You Know Beer? Prove It!
            </p>
            <p className="text-[#5B6D84] text-[0.875rem] sm:text-[1rem] leading-[26px] font-normal mb-8 max-w-2xl mx-auto ">
              Test your beer knowledge with fun facts, exciting challenges, and
              friendly competition. Whether you're a casual enthusiast or an
              industry pro, our quiz makes learning about brewing and the beer
              world engaging and social.
            </p>
            {recentQuizzes.map((item, key) => (
              <div className="flex items-center gap-4 mb-3 " key={key}>
                <img src={item.icon} alt="" />
                <p className="text-[#5B6D84] text-[0.875rem] sm:text-[0.9375rem] leading-[26px] font-normal">
                  {" "}
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          {/* right images */}
          <div className="w-full lg:w-1/2">
            <div>
              <img
                src={Hero}
                alt=""
                className="w-full max-w-md mx-auto lg:ml-auto"
              />
            </div>
          </div>
        </div>

        {/* How it works: */}
        <div className="flex flex-col items-center justify-center px-4 md:px-[40px] lg:px-[80px] py-[40px] md:py-[70px] bg-[#EAEAEA3D]  mt-16">
          <h2 className="text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] font-semibold leading-[50px] text-[#031F42] mb-8">
            How It works
          </h2>
          <p className="text-[#5B6D84] text-[0.875rem] sm:text-[1rem] leading-[26px] font-normal mb-[40px] md:mb-[80px] max-w-2xl mx-auto text-center">
            Simple steps to test your beer smarts and see where you stand.
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center w-full gap-8 md:gap-4">
            {infoquiz.map((item, key) => (
              <div
                className="flex flex-col items-center gap-4 mb-3 w-full md:w-1/3"
                key={key}
              >
                <img src={item.icon} alt="" />
                <div className="flex flex-col items-center">
                  <h3 className="text-[#031F42] text-[0.7rem] sm:text-[1rem] md:text-[1.125rem] font-semibold leading-[34px] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#5B6D84] text-[0.7rem] text-center sm:text-[0.875rem] leading-[22px] font-normal">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* what's in it for you? */}
        <div className="flex flex-col items-center justify-center px-4 md:px-[40px] lg:px-[130px] pt-[40px] md:pt-[80px] pb-[40px]">
          <h2 className="text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] font-semibold leading-[50px] text-[#031F42] mb-8 text-center">
            What's in It for You?
          </h2>
          <p className="text-[#5B6D84] text-[0.875rem] sm:text-[1rem] leading-[26px] text-center font-normal mb-[40px] md:mb-[80px] max-w-2xl mx-auto">
            From bragging rights to exclusive rewards—here's why this quiz is
            worth it.
          </p>
          <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-6 lg:gap-4">
            {quizCondition.map((item, key) => (
              <div
                className="flex flex-col justify-center items-center gap-4 mb-3 bg-white border border-[#031F42] border-b-[5px] shadow-[4px_4px_40px_0px_#2B2B2B0D] rounded-[1.25rem] px-4 py-3 w-full lg:w-[375px] h-[204px]"
                key={key}
              >
                <img src={item.icon} alt="" />
                <div className="flex flex-col items-center">
                  <h3 className="text-[#031F42] text-[0.7rem] sm:text-[1rem] md:text-[1.125rem] font-semibold leading-[34px] mb-2 text-center">
                    {item.title}
                  </h3>
                  <p className="text-[#5B6D84] text-[0.7rem] text-center sm:text-[0.875rem] leading-[22px] font-normal">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ready to test  */}
          <div className="flex flex-col lg:flex-row justify-between items-center bg-[#031F42] w-full box-shadow-[0px_4px_4px_0px_#00000040] rounded-[1.25rem] mt-[80px] md:mt-[150px] px-4 md:px-[40px] lg:px-[80px] py-[40px] gap-6 lg:gap-0">
            <div className="flex flex-col text-center lg:text-left">
              <h2 className="text-[1.5rem] sm:text-[1.5rem] md:text-[2rem] font-semibold leading-[50px] text-[#FFFFFF] mb-4 lg:mb-8">
                Ready to Test Your Beer Knowledge?
              </h2>
              <p className="text-[#FFFFFFB2] text-[0.5rem] sm:text-[0.875rem] leading-[26px] font-normal max-w-2xl mx-auto lg:mx-0">
                From bragging rights to exclusive rewards—here's why this quiz
                is worth it.
              </p>
            </div>
            <div>
              <button className="bg-[#FFFFFF] text-[#031F42] px-6 py-[26px] rounded-[2rem] font-semibold text-[0.7rem] md:text-[0.9375rem] leading-[100%] font-semibold">
                Take the Quiz Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCenter;
