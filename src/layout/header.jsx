"use client";

import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";
import { useSelector, useDispatch } from "react-redux";
import { userLogout } from "../redux/AuthSlice";
import { User } from "lucide-react";
import { logo } from "../assests/images/images";
import SettingsIcon from "../assests/icons/SettingsIcon";
import { CgArrowTopRight } from "react-icons/cg";
import { IoBookOutline, IoTimeOutline, IoTrendingUp } from "react-icons/io5";
import {
  HiOutlineBuildingOffice2,
  HiOutlineVideoCamera,
} from "react-icons/hi2";
import { TbChartBarPopular } from "react-icons/tb";
import { TfiReload } from "react-icons/tfi";
import { HiOutlineCog } from "react-icons/hi2";
import { HiOutlineDna } from "react-icons/hi2";
import AssessmentHeaderIcon, {
  SWOTGameIcon,
  SWOTAnalysisIcon,
} from "../assests/images/AssessmentHeaderIcon";
import { QuizTestIcon } from "../assests/images/AssessmentHeaderIcon";
import { PresentationIcon } from "../assests/images/AssessmentHeaderIcon";
import { CaseStudyIcon } from "../assests/images/AssessmentHeaderIcon";
import { FlashCardIcon } from "../assests/images/AssessmentHeaderIcon";
import {
  DoubleCrossIcon,
  BarStarIcon,
  ChartIcon,
} from "../assests/images/AssessmentHeaderIcon";
import { BalanceIcon } from "../assests/icons/icons_new";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMegaMenuLabel, setOpenMegaMenuLabel] = useState(null);
  const [diagnosticsOpen, setDiagnosticsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [resourcesTimeout, setResourcesTimeout] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useSelector((data) => data?.auth);
  const userDetails = auth?.userDetail;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (resourcesTimeout) {
        clearTimeout(resourcesTimeout);
      }
    };
  }, [resourcesTimeout]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const LogoutHandle = () => {
    dispatch(userLogout(null));
    navigate("/");
  };

  const handleResourcesMouseEnter = () => {
    if (resourcesTimeout) {
      clearTimeout(resourcesTimeout);
      setResourcesTimeout(null);
    }
    setResourcesOpen(true);
  };

  const handleResourcesMouseLeave = () => {
    const timeout = setTimeout(() => {
      setResourcesOpen(false);
    }, 200); // 200ms delay before closing
    setResourcesTimeout(timeout);
  };

  return (
    <nav className="bg-white shadow-md w-full z-50">
      <div className="max-w-[1500px] mx-auto px-4">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img
                src={logo || "/placeholder.svg"}
                alt="logo"
                className="h-32 mt-10 z-50 w-auto object-contain"
              />
            </Link>
          </div>
          {/* Centered Navigation Links */}
          <div className="hidden xl:flex items-center justify-center flex-1 mx-2">
            <div className="flex items-center flex-wrap space-x-2 lg:space-x-3 xl:space-x-4 min-w-0">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                {
                  to: "/library",
                  label: "Library",
                  isMegaMenu: true,
                  matchPaths: [
                    "/library/introduction",
                    "/library/brewery-history",
                    "/library/prohibition-era",
                    "/library/video-library",
                    "/library/books",
                    "/library/dna-of-beer",
                    "/library/mergers-acquisitions",
                    "/library/sales-data",
                    "/library/speaking-language",
                    "/library/regulations",
                  ],
                  megaMenuItems: [
                    {
                      icon: <IoBookOutline className="text-inherit" />,
                      label: "Introduction",
                      to: "/library/introduction",
                    },
                    {
                      icon: <IoTimeOutline className="text-inherit" />,
                      label: "Brewery History",
                      to: "/library/brewery-history",
                    },
                    {
                      icon: (
                        <HiOutlineBuildingOffice2 className="text-inherit" />
                      ),
                      label: "Prohibition Era",
                      to: "/library/prohibition-era",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <SettingsIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Resources",
                      isSubMenu: true,
                      subMenuItems: [
                        {
                          icon: (
                            <HiOutlineVideoCamera className="text-inherit" />
                          ),
                          label: "Video Library",
                          to: "/library/video-library",
                        },
                        {
                          icon: <IoBookOutline className="text-inherit" />,
                          label: "Books",
                          to: "/library/books",
                        },
                        {
                          icon: <IoTrendingUp className="text-inherit" />,
                          // icon: ({ isActive, isHovered }) => (
                          //   <DNAIcon
                          //     className="w-5 h-5 transition-colors text-inherit"
                          //     // color={isActive || isHovered ? "#fff" : "#031F42"}
                          //   />
                          // ),
                          label: "DNA of a Beer",
                          to: "/library/dna-of-beer",
                        },
                      ],
                    },
                    {
                      icon: <IoTrendingUp className="text-inherit" />,
                      label: "M&A History",
                      to: "/library/mergers-acquisitions",
                    },
                    {
                      icon: <TbChartBarPopular className="text-inherit" />,
                      label: "Sales Data",
                      to: "/library/sales-data",
                    },
                    {
                      icon: <TfiReload className="text-inherit" />,
                      label: "Speaking the Language",
                      to: "/library/speaking-language",
                    },
                    {
                      icon: <BalanceIcon className="text-inherit" />,
                      label: "Regulations",
                      to: "/library/regulations",
                    },
                  ],
                },
                {
                  to: "/diagnostics",
                  label: "Diagnostics",
                  isMegaMenu: true,
                  matchPaths: [
                    "/diagnostics/assessment-center",
                    "/diagnostics/quizzes-tests",
                    "/diagnostics/presentations",
                    "/diagnostics/case-studies",
                    "/diagnostics/flash-cards",
                  ],
                  megaMenuItems: [
                    {
                      icon: ({ isActive, isHovered }) => (
                        <AssessmentHeaderIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Assessments",
                      to: "/diagnostics/assessment-center",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <QuizTestIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Quizzes & Tests",
                      to: "/diagnostics/quizzes-tests",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <PresentationIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Presentations",
                      to: "/diagnostics/presentations",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <CaseStudyIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Case Studies",
                      to: "/diagnostics/case-studies",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <FlashCardIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Flash Cards",
                      to: "/diagnostics/flash-cards",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <SWOTGameIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "SWOT Game",
                      to: "/diagnostics/swot-game",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <SWOTAnalysisIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "SWOT Analysis",
                      to: "/diagnostics/swot-analysis",
                    },
                  ],
                },
                {
                  to: "/challenges",
                  label: "Challenges",
                  isMegaMenu: true,
                  matchPaths: [
                    "/challenges/jeopardy-game",
                    "/challenges/beer-timeline-challenge",
                    "/challenges/matching-ranking-game",
                    "/challenges/black-swan-game",
                    "/challenges/crossword-puzzle-game",
                  ],
                  megaMenuItems: [
                    {
                      icon: ({ isActive, isHovered }) => (
                        <DoubleCrossIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Jeopardy Game",
                      to: "/challenges/jeopardy-game",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <DoubleCrossIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Beer Timeline Challenge",
                      to: "/challenges/beer-timeline-challenge",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <BarStarIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Matching & Ranking Game",
                      to: "/challenges/matching-ranking-game",
                    },

                    {
                      icon: ({ isActive, isHovered }) => (
                        <DoubleCrossIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Black Swan Game",
                      to: "/challenges/black-swan-game",
                    },
                    {
                      icon: ({ isActive, isHovered }) => (
                        <ChartIcon
                          className="w-5 h-5 transition-colors duration-200"
                          color={isActive || isHovered ? "#fff" : "#031F42"}
                        />
                      ),
                      label: "Crossword Puzzle Game",
                      to: "/challenges/crossword-puzzle-game",
                    },
                  ],
                },
                { to: "/results", label: "Results" },
                { to: "/ambassador", label: "Ambassador's Program" },
                { to: "/contact", label: "Contact Us" },
                { to: "/pricing-plans", label: "Pricing Plan", special: true },
              ].map(
                ({
                  to,
                  label,
                  special,
                  isMegaMenu,
                  megaMenuItems,
                  diagnosticsMenuitems,
                  isDiagnosticsMenuitems,
                  onClick,
                  matchPaths,
                }) => (
                  <div
                    key={`${label}-${to}`}
                    className="group h-full"
                    onMouseEnter={() => {
                      if (isMegaMenu) setOpenMegaMenuLabel(label);
                    }}
                    onMouseLeave={() => {
                      if (isMegaMenu) setOpenMegaMenuLabel(null);
                    }}
                  >
                    <NavLink
                      to={to}
                      isActive={(_, location) =>
                        matchPaths
                          ? matchPaths.some(
                              (path) =>
                                location.pathname === path ||
                                location.pathname.startsWith(path + "/")
                            )
                          : false
                      }
                      className={({ isActive }) =>
                        `text-primary text-[12px]  px-1 min-w-0 flex items-center ${
                          isActive ? "font-semibold" : "font-normal"
                        } ${special ? "underline" : ""}`
                      }
                    >
                      {label}
                      {(isMegaMenu || isDiagnosticsMenuitems) && (
                        <HiChevronDown className="ml-1" size={14} />
                      )}
                      {special && (
                        <CgArrowTopRight className="ml-1" size={14} />
                      )}
                    </NavLink>
                    {isMegaMenu && (
                      <div
                        className={`absolute left-1/2 transform -translate-x-1/2 px-4 top-28 bg-[#F5F5F5] text-primary shadow-lg z-50 transition-all duration-300 rounded-lg ${
                          openMegaMenuLabel === "Diagnostics" ? "" : ""
                        } ${
                          openMegaMenuLabel === label
                            ? "opacity-100 visible"
                            : "opacity-0 invisible"
                        }`}
                        onMouseEnter={() => setOpenMegaMenuLabel(label)}
                        onMouseLeave={() => setOpenMegaMenuLabel(null)}
                      >
                        <div className="py-3">
                          <div className="flex justify-between">
                            {megaMenuItems.map((item, index) => (
                              <React.Fragment key={index}>
                                <div
                                  onMouseEnter={() => {
                                    setHoveredIndex(index);
                                    if (item.isSubMenu) {
                                      handleResourcesMouseEnter();
                                    }
                                  }}
                                  onMouseLeave={() => {
                                    setHoveredIndex(null);
                                    if (item.isSubMenu) {
                                      handleResourcesMouseLeave();
                                    }
                                  }}
                                  className="group flex items-center relative"
                                >
                                  {item.isSubMenu ? (
                                    <button
                                      className={`flex items-center px-4 py-2 whitespace-nowrap transition-all duration-200 ease-in-out relative text-[12px] font-normal
                                    ${
                                      resourcesOpen
                                        ? "text-white bg-primary border-b-2 border-primary rounded-md [&>svg]:text-white shadow-md"
                                        : "text-primary hover:text-white hover:bg-primary hover:border-primary hover:shadow-md rounded-md [&>svg]:text-inherit"
                                    }`}
                                      style={{
                                        minWidth: "120px",
                                        justifyContent: "center",
                                      }}
                                    >
                                      <span className="mr-2 text-lg flex-shrink-0">
                                        {typeof item.icon === "function"
                                          ? item.icon({
                                              isActive: resourcesOpen,
                                              isHovered: hoveredIndex === index,
                                            })
                                          : item.icon}
                                      </span>
                                      <span className="font-normal text-[12px]">
                                        {item.label}
                                      </span>
                                      <HiChevronDown
                                        className="ml-1"
                                        size={12}
                                      />
                                    </button>
                                  ) : (
                                    <NavLink
                                      to={item.to}
                                      className={({ isActive }) =>
                                        `flex items-center px-4 py-2 whitespace-nowrap transition-all duration-200 ease-in-out relative text-[12px] font-normal
                                      ${
                                        isActive
                                          ? "text-white bg-primary border-b-2 border-primary rounded-md [&>svg]:text-white shadow-md"
                                          : "text-primary hover:text-white hover:bg-primary hover:border-primary hover:shadow-md rounded-md [&>svg]:text-inherit"
                                      }
                                      `
                                      }
                                      onClick={() => setOpenMegaMenuLabel(null)}
                                      style={{
                                        minWidth: "120px",
                                        justifyContent: "center",
                                      }}
                                    >
                                      {({ isActive }) => (
                                        <>
                                          <span className="mr-2 text-lg flex-shrink-0">
                                            {typeof item.icon === "function"
                                              ? item.icon({
                                                  isActive,
                                                  isHovered:
                                                    hoveredIndex === index,
                                                })
                                              : item.icon}
                                          </span>
                                          <span className="font-normal text-[12px]">
                                            {item.label}
                                          </span>
                                        </>
                                      )}
                                    </NavLink>
                                  )}

                                  {/* Resources Submenu */}
                                  {item.isSubMenu && resourcesOpen && (
                                    <div
                                      className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50  min-w-[6.25rem] transition-all duration-200 ease-in-out"
                                      onMouseEnter={handleResourcesMouseEnter}
                                      onMouseLeave={handleResourcesMouseLeave}
                                    >
                                      <div className="py-[0.0625rem]">
                                        {item.subMenuItems.map(
                                          (subItem, subIndex) => (
                                            <NavLink
                                              key={subIndex}
                                              to={subItem.to}
                                              className={({ isActive }) =>
                                                `flex items-center px-4 py-2 text-[12px] font-normal rouded rounded-t-sm transition-colors
                                            ${
                                              isActive
                                                ? "text-white bg-primary [&>svg]:text-white"
                                                : "text-primary hover:text-white hover:bg-primary [&>svg]:text-inherit"
                                            }`
                                              }
                                              onClick={() => {
                                                setOpenMegaMenuLabel(null);
                                                setResourcesOpen(false);
                                              }}
                                            >
                                              {({ isActive }) => (
                                                <>
                                                  <span className="mr-2 text-lg flex-shrink-0">
                                                    {typeof subItem.icon ===
                                                    "function"
                                                      ? subItem.icon({
                                                          isActive,
                                                          isHovered: false,
                                                        })
                                                      : subItem.icon}
                                                  </span>
                                                  <span className="font-normal text-[12px]">
                                                    {subItem.label}
                                                  </span>
                                                </>
                                              )}
                                            </NavLink>
                                          )
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>
                                {index !== megaMenuItems.length - 1 && (
                                  <div className="h-10 w-0.5 bg-primary mx-1 self-stretch" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    {isDiagnosticsMenuitems && (
                      <div
                        className={`absolute left-1/2 transform -translate-x-1/2 w-full max-w-[900px] px-4 top-28 bg-[#F5F5F5] text-primary shadow-lg z-50 transition-all duration-300 rounded-lg ${
                          diagnosticsOpen
                            ? "opacity-100 visible"
                            : "opacity-0 invisible"
                        }`}
                        onMouseEnter={() => setDiagnosticsOpen(true)}
                        onMouseLeave={() => setDiagnosticsOpen(false)}
                      >
                        <div className="py-3">
                          <div className="flex justify-between">
                            {diagnosticsMenuitems.map((item, index) => (
                              <React.Fragment key={index}>
                                <NavLink
                                  to={item.to}
                                  className={({ isActive }) =>
                                    `group flex items-center px-4 py-2 whitespace-nowrap transition-colors relative text-[12px] font-normal
                                  ${
                                    isActive
                                      ? "text-white bg-primary border-b-2 border-primary rounded-md"
                                      : "text-primary hover:text-white hover:bg-primary hover:border-primary rounded-md"
                                  }`
                                  }
                                  onClick={() => setDiagnosticsOpen(false)}
                                  style={{
                                    minWidth: "150px",
                                    justifyContent: "center",
                                  }}
                                >
                                  {({ isActive }) => (
                                    <>
                                      <span className="mr-2 text-lg flex-shrink-0">
                                        {item.icon(isActive)}
                                      </span>
                                      <span className="font-normal text-[12px]">
                                        {item.label}
                                      </span>
                                    </>
                                  )}
                                </NavLink>
                                {index !== diagnosticsMenuitems.length - 1 && (
                                  <div className="h-10 w-0.5 bg-primary mx-1 self-stretch" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
          {/* Login/Signup - Right */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <div className="hidden xl:flex items-center space-x-4">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1 min-w-0 ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-primary border border-primary hover:bg-primary hover:text-white transition-colors"
                  }`
                }
              >
                <User size={16} /> Login
              </NavLink>
              <NavLink
                to="/sign-up"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md text-xs font-semibold min-w-0 ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-primary text-white hover:bg-primary-dark transition-colors"
                  }`
                }
              >
                Signup Now
              </NavLink>
            </div>
            {/* Mobile Menu Button */}
            <div className="xl:hidden">
              <button onClick={toggleMenu} className="text-primary text-2xl">
                <HiMenu />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] bg-white shadow-md transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out xl:hidden z-50`}
      >
        <div className="flex justify-between items-center px-4 py-5 border-b">
          <Link to="/" onClick={toggleMenu}>
            <img
              src={logo || "/placeholder.svg"}
              alt="logo"
              className="h-16 w-auto"
            />
          </Link>
          <button onClick={toggleMenu} className="text-primary text-2xl">
            <HiX />
          </button>
        </div>
        <div className="flex flex-col p-4 space-y-3">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About Us" },
            {
              to: "/library",
              label: "Library",
              isMegaMenu: true,
              matchPaths: [
                "/library/introduction",
                "/library/brewery-history",
                "/library/prohibition-era",
                // "/library/resources",
                "/library/video-library",
                "/library/books",
                "/library/dna-of-beer",
                "/library/mergers-acquisitions",
                "/library/sales-data",
                "/library/speaking-language",
                "/library/regulations",
              ],
              megaMenuItems: [
                {
                  icon: <IoBookOutline className="text-inherit" />,
                  label: "Introduction",
                  to: "/library/introduction",
                },
                {
                  icon: <IoTimeOutline className="text-inherit" />,
                  label: "Brewery History",
                  to: "/library/brewery-history",
                },
                {
                  icon: <HiOutlineBuildingOffice2 className="text-inherit" />,
                  label: "Prohibition Era",
                  to: "/library/prohibition-era",
                },
                {
                  icon: ({ isActive, isHovered }) => (
                    <SettingsIcon
                      className="w-5 h-5 transition-colors duration-200"
                      color={isActive || isHovered ? "#fff" : "#031F42"}
                    />
                  ),
                  label: "Resources",
                  // to: "/library/resources",
                  isSubMenu: true,
                  subMenuItems: [
                    {
                      icon: <HiOutlineVideoCamera className="text-inherit" />,
                      label: "Video Library",
                      to: "/library/video-library",
                    },
                    {
                      icon: <IoBookOutline className="text-inherit" />,
                      label: "Books",
                      to: "/library/books",
                    },
                    {
                      icon: <IoTrendingUp className="text-inherit" />,
                      // icon: ({ isActive, isHovered }) => (
                      //   <DNAIcon
                      //     className="w-5 h-5 transition-colors duration-200"
                      //     color={isActive || isHovered ? "#fff" : "#031F42"}
                      //   />
                      // ),
                      label: "DNA of a Beer",
                      to: "/library/dna-of-beer",
                    },
                  ],
                },
                {
                  icon: <IoTrendingUp className="text-inherit" />,
                  label: "M&A History",
                  to: "/library/mergers-acquisitions",
                },
                {
                  icon: <TbChartBarPopular className="text-inherit" />,
                  label: "Sales Data",
                  to: "/library/sales-data",
                },
                {
                  icon: <TfiReload className="text-inherit" />,
                  label: "Speaking the Language",
                  to: "/library/speaking-language",
                },
                {
                  icon: <BalanceIcon className="text-inherit" />,
                  label: "Regulations",
                  to: "/library/regulations",
                },
              ],
            },
            {
              to: "/diagnostics",
              label: "Diagnostics",
              isMegaMenu: true,
              matchPaths: [
                "/diagnostics/assessment-center",
                "/diagnostics/quizzes-tests",
                "/diagnostics/presentations",
                "/diagnostics/case-studies",
                "/diagnostics/flash-cards",
              ],
              megaMenuItems: [
                {
                  icon: (
                    <AssessmentHeaderIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "Assessments",
                  to: "/diagnostics/assessment-center",
                },
                {
                  icon: (
                    <QuizTestIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "Quizzes & Tests",
                  to: "/diagnostics/quizzes-tests",
                },
                {
                  icon: (
                    <PresentationIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "Presentations",
                  to: "/diagnostics/presentations",
                },
                {
                  icon: (
                    <CaseStudyIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "Case Studies",
                  to: "/diagnostics/case-studies",
                },
                {
                  icon: (
                    <FlashCardIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "Flash Cards",
                  to: "/diagnostics/flash-cards",
                },
                {
                  icon: (
                    <SWOTGameIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "SWOT Game",
                  to: "/diagnostics/swot-game",
                },
                {
                  icon: (
                    <SWOTAnalysisIcon className="w-5 h-5 transition-colors duration-200" />
                  ),
                  label: "SWOT Analysis",
                  to: "/diagnostics/swot-analysis",
                },
              ],
            },
            {
              to: "/challenges",
              label: "Challenges",
              isMegaMenu: true,
              matchPaths: [
                "/challenges/jeopardy-game",
                "/challenges/beer-timeline-challenge",
                "/challenges/matching-ranking-game",
                "/challenges/black-swan-game",
                "/challenges/crossword-puzzle-game",
              ],
              megaMenuItems: [
                {
                  icon: ({ isActive, isHovered }) => (
                    <DoubleCrossIcon
                      className="w-5 h-5 transition-colors duration-200"
                      color={isActive || isHovered ? "#fff" : "#031F42"}
                    />
                  ),
                  label: "Jeopardy Game",
                  to: "/challenges/jeopardy-game",
                },
                {
                  icon: ({ isActive, isHovered }) => (
                    <DoubleCrossIcon
                      className="w-5 h-5 transition-colors duration-200"
                      color={isActive || isHovered ? "#fff" : "#031F42"}
                    />
                  ),
                  label: "Beer Timeline Challenge",
                  to: "/challenges/beer-timeline-challenge",
                },
                {
                  icon: ({ isActive, isHovered }) => (
                    <BarStarIcon
                      className="w-5 h-5 transition-colors duration-200"
                      color={isActive || isHovered ? "#fff" : "#031F42"}
                    />
                  ),
                  label: "Matching & Ranking Game",
                  to: "/challenges/matching-ranking-game",
                },
                {
                  icon: ({ isActive, isHovered }) => (
                    <DoubleCrossIcon
                      className="w-5 h-5 transition-colors duration-200"
                      color={isActive || isHovered ? "#fff" : "#031F42"}
                    />
                  ),
                  label: "Black Swan Game",
                  to: "/challenges/black-swan-game",
                },
                {
                  icon: ({ isActive, isHovered }) => (
                    <ChartIcon
                      className="w-5 h-5 transition-colors duration-200"
                      color={isActive || isHovered ? "#fff" : "#031F42"}
                    />
                  ),
                  label: "Crossword Puzzle Game",
                  to: "/challenges/crossword-puzzle-game",
                },
              ],
            },
            { to: "/results", label: "Results" },
            { to: "/ambassador", label: "Ambassador's Program" },
            { to: "/contact", label: "Contact Us" },
            { to: "/pricing-plans", label: "Pricing Plan", special: true },
          ].map(
            (
              {
                to,
                label,
                special,
                isMegaMenu,
                megaMenuItems,
                diagnosticsMenuitems,
                isDiagnosticsMenuitems,
                onClick,
                matchPaths,
              },
              idx
            ) =>
              isMegaMenu ? (
                <div key={label} className="">
                  <button
                    type="button"
                    className="flex items-center w-full text-primary text-sm font-normal hover:font-semibold min-w-0 py-2"
                    onClick={() =>
                      setOpenMegaMenuLabel(
                        openMegaMenuLabel === label ? null : label
                      )
                    }
                  >
                    {label}
                    <HiChevronDown
                      className={`ml-1 transition-transform ${
                        openMegaMenuLabel === label ? "rotate-180" : ""
                      }`}
                      size={16}
                    />
                  </button>
                  {openMegaMenuLabel === label && (
                    <div className="pl-4 border-l-2 border-gray-200 mt-2 flex flex-col gap-1">
                      {megaMenuItems.map((item, i) => (
                        <div key={item.label}>
                          {item.isSubMenu ? (
                            <div>
                              <button
                                type="button"
                                className="flex items-center gap-2 px-2 py-2 rounded-md text-primary text-[12px] font-normal hover:bg-primary hover:text-white transition-colors w-full text-left"
                                onClick={() => setResourcesOpen(!resourcesOpen)}
                              >
                                <span className="text-lg">
                                  {typeof item.icon === "function"
                                    ? item.icon({
                                        isActive: false,
                                        isHovered: false,
                                      })
                                    : item.icon}
                                </span>
                                <span>{item.label}</span>
                                <HiChevronDown
                                  className={`ml-auto transition-transform ${
                                    resourcesOpen ? "rotate-180" : ""
                                  }`}
                                  size={12}
                                />
                              </button>
                              {resourcesOpen && (
                                <div className="pl-4 border-l-2 border-gray-200 mt-1 flex flex-col gap-1">
                                  {item.subMenuItems.map(
                                    (subItem, subIndex) => (
                                      <NavLink
                                        key={subItem.label}
                                        to={subItem.to}
                                        onClick={toggleMenu}
                                        isActive={(_, location) =>
                                          location.pathname === subItem.to ||
                                          location.pathname.startsWith(
                                            subItem.to + "/"
                                          )
                                        }
                                        className={({ isActive }) =>
                                          `flex items-center gap-2 px-2 py-2 rounded-md text-primary text-[12px] font-normal transition-colors ${
                                            isActive
                                              ? "bg-primary text-white"
                                              : "hover:bg-primary hover:text-white"
                                          }`
                                        }
                                      >
                                        {({ isActive }) => (
                                          <>
                                            <span className="text-lg">
                                              {typeof subItem.icon ===
                                              "function"
                                                ? subItem.icon({
                                                    isActive,
                                                    isHovered: false,
                                                  })
                                                : subItem.icon}
                                            </span>
                                            <span>{subItem.label}</span>
                                          </>
                                        )}
                                      </NavLink>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          ) : (
                            <NavLink
                              to={item.to}
                              onClick={toggleMenu}
                              isActive={(_, location) =>
                                location.pathname === item.to ||
                                location.pathname.startsWith(item.to + "/")
                              }
                              className={({ isActive }) =>
                                `flex items-center gap-2 px-2 py-2 rounded-md text-primary text-[12px] font-normal transition-colors ${
                                  isActive
                                    ? "bg-primary text-white"
                                    : "hover:bg-primary hover:text-white"
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <span className="text-lg">
                                    {typeof item.icon === "function"
                                      ? item.icon({
                                          isActive,
                                          isHovered: false,
                                        })
                                      : item.icon}
                                  </span>
                                  <span>{item.label}</span>
                                </>
                              )}
                            </NavLink>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : isDiagnosticsMenuitems ? (
                <div key={label} className="">
                  <button
                    type="button"
                    className="flex items-center w-full text-primary text-sm font-normal hover:font-semibold min-w-0 py-2"
                    onClick={onClick}
                  >
                    {label}
                    <HiChevronDown
                      className={`ml-1 transition-transform ${
                        diagnosticsOpen ? "rotate-180" : ""
                      }`}
                      size={16}
                    />
                  </button>
                  {diagnosticsOpen && (
                    <div className="pl-4 border-l-2 border-gray-200 mt-2 flex flex-col gap-1">
                      {diagnosticsMenuitems.map((item, i) => (
                        <NavLink
                          key={item.label}
                          to={item.to}
                          onClick={() => {
                            setDiagnosticsOpen(false);
                            toggleMenu();
                          }}
                          className={({ isActive }) =>
                            `group flex items-center gap-2 px-2 py-2 rounded-md text-primary text-sm font-medium transition-colors ${
                              isActive
                                ? "bg-primary text-white"
                                : "hover:bg-primary hover:text-white"
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span className="text-lg">
                                {typeof item.icon === "function"
                                  ? item.icon({ isActive, isHovered: false })
                                  : item.icon}
                              </span>
                              <span>{item.label}</span>
                            </>
                          )}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={to}
                  to={to}
                  onClick={toggleMenu}
                  className={({ isActive }) =>
                    `text-primary text-sm font-normal hover:font-semibold min-w-0 flex items-center ${
                      isActive ? "font-semibold" : ""
                    } ${
                      special ? "underline underline-offset-4 decoration-2" : ""
                    }`
                  }
                >
                  {label}
                  {special && <CgArrowTopRight className="ml-1" size={14} />}
                </NavLink>
              )
          )}
          <div className="pt-4 border-t mt-4">
            <Link
              to="/login"
              onClick={toggleMenu}
              className="text-primary text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2 min-w-0"
            >
              <User size={16} /> Login
            </Link>

            <Link
              to="/sign-up"
              onClick={toggleMenu}
              className="text-sm font-semibold mt-3 px-4 py-2 rounded-md bg-primary text-white min-w-0"
            >
              Signup
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
