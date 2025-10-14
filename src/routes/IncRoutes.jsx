import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Home from "../pages/homePage";
import Layout from "../layout";
import AboutPage from "../pages/about";
import LibraryPage from "../pages/library";
import Diagnostics from "../pages/Diagnostics";
import ContactUs from "../pages/contactUs";
import Gamification from "../pages/Gamification";
import LoginPage from "../pages/login";
import SignUpPage from "../pages/signup";
import PasstAssessment from "../pages/passAssessment";
import Recomendation from "../pages/recomendation";
import StartQuiz from "../pages/startQuiz";
import GamificationChallenge from "../pages/gamificationChallenge";
import CrownDistribution from "../pages/crownDistribution";
import QuizStatics from "../pages/quizStatics";
// import Challenges from '../pages/Challenges/Challenges';
import ChallengesPage from "../pages/Challenges/ChallengesPage";
import BeerTimelineChallengePage from "../pages/Challenges/subPages/beerTimelineChallenge";
import JeopardyPage from "../pages/Challenges/subPages/jeopardy";
import MatchingRankingGamePage from "../pages/Challenges/subPages/rankingGame";
import ResultPage from "../pages/Result/ResultPage";
import Introduction from "../pages/library/subPages/introduction";
import BreweryHistory from "../pages/library/subPages/breweryHistory";
import TopBreweryHistory from "../pages/library/subPages/topBreweryHistory";
import ProhibitionPage from "../pages/library/subPages/prohabitation";
import VideoLibraryPage from "../pages/library/subPages/videoLibrary";
import Mergers from "../pages/library/subPages/maHistory";
import SalesDataPage from "../pages/library/subPages/salesData";
import AssessmentCenter from "../pages/Diagnostics/features/AssessmentCenter";
import QuizCenter from "../pages/Diagnostics/features/QuizCenter";
import PresentationCenter from "../pages/Diagnostics/features/PresentationCenter";
import SpeakingLanguagePage from "../pages/library/subPages/speakingLanguage";
import Regulations from "../pages/Regulations";
import Ambassador from "../pages/Ambassador";
import CaseStudyCenter from "../pages/Diagnostics/features/CaseStudyCenter";
import PricingPlan from "../pages/pricePlans";
import FlashCards from "../pages/Diagnostics/subPages/flashCards";
import SWOTAnalysisPage from "../pages/swotAnalysis";
import NotFound from "../pages/NotFound";
import DnaLibrary from "../pages/dnaLibrary";
import Books from "../pages/books";
import SWOTGame from "../pages/Diagnostics/swotGame";
import CrosswordPage from "../pages/Challenges/subPages/crossword";

const IncRoutes = () => {
  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <AboutPage />,
        },
        {
          path: "/library",
          element: <LibraryPage />,
        },
        {
          path: "/library/introduction",
          element: <Introduction />,
        },
        {
          path: "/library/brewery-history",
          element: <BreweryHistory />,
        },
        {
          path: "/library/top-brewery-history",
          element: <TopBreweryHistory />,
        },
        {
          path: "/library/prohibition-era",
          element: <ProhibitionPage />,
        },
        {
          path: "/library/video-library",
          element: <VideoLibraryPage />,
        },
        {
          path: "/library/dna-of-beer",
          element: <DnaLibrary />,
        },
        {
          path: "/library/books",
          element: <Books />,
        },
        {
          path: "/library/mergers-acquisitions",
          element: <Mergers />,
        },
        {
          path: "/library/sales-data",
          element: <SalesDataPage />,
        },
        {
          path: "/diagnostics/case-studies",
          element: <CaseStudyCenter />,
        },
        {
          path: "/library/speaking-language",
          element: <SpeakingLanguagePage />,
        },
        {
          path: "/library/regulations",
          element: <Regulations />,
        },
        {
          path: "/pricing-plans",
          element: <PricingPlan />,
        },
        {
          path: "/ambassador",
          element: <Ambassador />,
        },
        {
          path: "/diagnostics",
          element: <Diagnostics />,
        },
        {
          path: "/diagnostics/flash-cards",
          element: <FlashCards />,
        },
        {
          path: "/diagnostics/presentations",
          element: <PresentationCenter />,
        },
        {
          path: "/diagnostics/assessment-center",
          element: <AssessmentCenter />,
        },
        {
          path: "/diagnostics/quizzes-tests",
          element: <QuizCenter />,
        },
        {
          path: "/challenges",
          element: <ChallengesPage />,
        },
        {
          path: "/challenges/jeopardy-game",
          element: <JeopardyPage />,
        },
        {
          path: "/challenges/crossword-puzzle-game",
          element: <CrosswordPage />,
        },
        {
          path: "/challenges/jeopardy-game",
          element: <JeopardyPage />,
        },
        {
          path: "/challenges/beer-timeline-challenge",
          element: <BeerTimelineChallengePage />,
        },
        {
          path: "/challenges/matching-ranking-game",
          element: <MatchingRankingGamePage />,
        },
        {
          path: "/results",
          element: <ResultPage />,
        },
        {
          path: "/contact",
          element: <ContactUs />,
        },
        {
          path: "/gamification",
          element: <Gamification />,
        },
        {
          path: "/past-assessment",
          element: <PasstAssessment />,
        },
        {
          path: "/recomendation",
          element: <Recomendation />,
        },
        {
          path: "/startquiz",
          element: <StartQuiz />,
        },
        {
          path: "/startquiz/:id",
          element: <StartQuiz />,
        },
        {
          path: "/gamigication_challenge",
          element: <GamificationChallenge />,
        },
        {
          path: "/crown_distribution",
          element: <CrownDistribution />,
        },

        {
          path: "/quiz_statics",
          element: <QuizStatics />,
        },
        {
          path: "/diagnostics/swot-analysis",
          element: <SWOTAnalysisPage />,
        },
        {
            path: "/diagnostics/swot-game",
            element: <SWOTGame />,
        },
        {
          path: "*",
          element: <NotFound />,
        },

        // {
        //     element: <PrivateRouteTraveller />,
        //     children: [
        //         {
        //             path: '/profile',
        //             element: <TravellerProfile />
        //         },

        //     ]
        // },
      ],
    },
    // {
    //     element: <AdminLayout />,
    //     children: [
    //         {
    //             element: <PrivateRouteAdmin />,
    //             children: [
    //                 {
    //                     path: "/destination",
    //                     element: <DestinationPage />,
    //                 },
    //             ]
    //         }
    //     ]

    // },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/sign-up",
      element: <SignUpPage />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default IncRoutes;
