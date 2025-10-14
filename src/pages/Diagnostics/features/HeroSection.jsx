import { diagnostics } from "../../../assests/images/images";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import { useState } from "react";
import { GoArrowUp, GoArrowDown } from "react-icons/go";
import React from "react";
import { useNavigate } from "react-router-dom";
import HeroImage from "../../../assests/images/diagnosticHero.png";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

// Comprehensive hexagon network data - 5 inner, 15 outer
const hexagonNetwork = [
  // Inner ring (5 hexagons - displayed on the image)
  {
    label: "Assessments",
    ring: "inner",
  },
  {
    label: "Quizzes & Tests",
    ring: "inner",
  },
  {
    label: "Case Studies",
    ring: "inner",
  },
  {
    label: "Presentations",
    ring: "inner",
  },
  {
    label: "Master Deck",
    ring: "inner",
  },

  // Outer ring (15 hexagons)
  {
    label: "Group Assessments",
    ring: "outer",
  },
  {
    label: "Decision Making",
    ring: "outer",
  },
  {
    label: "Departmental",
    ring: "outer",
  },
  {
    label: "Master Deck",
    ring: "outer",
  },
  {
    label: "By Library Sections",
    ring: "outer",
  },
  {
    label: "Oral",
    ring: "outer",
  },
  {
    label: "Written",
    ring: "outer",
  },
  {
    label: "Critical Analysis",
    ring: "outer",
  },
  {
    label: "Level 1",
    ring: "outer",
  },
  {
    label: "Level 2",
    ring: "outer",
  },
  {
    label: "Level 3",
    ring: "outer",
  },
  {
    label: "Risk",
    ring: "outer",
  },
  {
    label: "Roles & Responsibilities",
    ring: "outer",
  },
  {
    label: "Self Assessments",
    ring: "outer",
  },
  {
    label: "SWOT",
    ring: "outer",
  },
];

// Mobile view grouped data
const mobileHexes = [
  {
    parent: { label: "Assessments" },
    children: [
      { label: "Self Assessments" },
      { label: "Group Assessments" },
      { label: "SWOT" },
    ],
  },
  {
    parent: { label: "Quizzes & Tests" },
    children: [
      { label: "Level 1" },
      { label: "Level 2" },
      { label: "Level 3" },
    ],
  },
  {
    parent: { label: "Presentations" },
    children: [
      { label: "Oral" },
      { label: "Written" },
      { label: "Critical Analysis" },
    ],
  },
  {
    parent: { label: "Case Studies" },
    children: [
      { label: "Flash Cards" },
      { label: "Master Deck" },
      { label: "Decision Making" },
    ],
  },
];

function HexButton({
  label,
  size = 100,
  arrow = null,
  onClick,
  isConnected = false,
}) {
  const fontSize = size < 80 ? "0.6rem" : size < 100 ? "0.65rem" : "0.7rem";
  return (
    <div
      className="hex-btn flex flex-col items-center justify-center text-black font-semibold text-center select-none px-2 py-1"
      style={{
        width: size,
        height: size,
        fontSize,
        background: isConnected ? "#FFC300" : "#FFD25D",
        padding: size < 100 ? "1.5rem 0.5rem" : "2rem 0.8rem",
        position: "relative",
        cursor: onClick ? "pointer" : "default",
        border: isConnected ? "2px solid #FFA500" : "none",
      }}
      onClick={onClick}
    >
      <span
        className="leading-tight break-words"
        style={{
          whiteSpace: "normal",
          textAlign: "center",
          maxWidth: size - 20,
          display: "block",
          wordBreak: "break-word",
        }}
      >
        {label}
      </span>
      {arrow && <span style={{ marginTop: 2, display: "block" }}>{arrow}</span>}
    </div>
  );
}

const CONTAINER_SIZE = 800;
const CENTER = CONTAINER_SIZE / 2;
const OUTER_RADIUS = 310;
const INNER_RADIUS = 120; // Reduced for inner ring to be on the image
const CENTER_IMAGE_SIZE = 280; // Increased height
const CENTER_IMAGE_WIDTH = 200; // Width for the image
const OUTER_HEX_SIZE = 100;
const INNER_HEX_SIZE = 100; // Same size as outer hexagons

// Function to calculate hexagon positions based on the network diagram
const getHexagonPosition = (hex, index) => {
  const innerHexes = hexagonNetwork.filter((h) => h.ring === "inner");
  const outerHexes = hexagonNetwork.filter((h) => h.ring === "outer");

  if (hex.ring === "inner") {
    const innerIndex = innerHexes.findIndex((h) => h.label === hex.label);
    const angle = (2 * Math.PI * innerIndex) / innerHexes.length;
    const x = CENTER + INNER_RADIUS * Math.cos(angle) - INNER_HEX_SIZE / 2;
    const y = CENTER + INNER_RADIUS * Math.sin(angle) - INNER_HEX_SIZE / 2;
    return { x, y };
  } else {
    const outerIndex = outerHexes.findIndex((h) => h.label === hex.label);
    const angle = (2 * Math.PI * outerIndex) / outerHexes.length;
    const x = CENTER + OUTER_RADIUS * Math.cos(angle) - OUTER_HEX_SIZE / 2;
    const y = CENTER + OUTER_RADIUS * Math.sin(angle) - OUTER_HEX_SIZE / 2;
    return { x, y };
  }
};

const HeroSection = () => {
  const [openParents, setOpenParents] = useState([]);
  const navigate = useNavigate();

  return (
    <div className="container mx-auto py-20">
      {/* upper Section */}
      <div className="">
        <TitleWithUnderline title={"Diagnostics"} align="center" />
        <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8 my-16 max-w-6xl mx-auto">
          {/* Left */}
          <div className="flex-1 min-w-[260px] md:pr-8">
            <h1 className="text-3xl md:text-4xl font-semibold text-primary mb-4 leading-[60px]">
              Master the Industry with Diagnostics
            </h1>

            <p className="text-[#5B6D84] mb-6 leading-[28px]">
              Learning involves more than simply gaining knowledge; it includes
              maintaining continuous engagement that helps reinforce
              understanding and develop abilities.
            </p>

            <p className="text-[#5B6D84] mb-6 leading-[28px]">
              The INC Web Continuous Learning Platform’s Diagnostic Section is
              designed to make this process dynamic and effective through a
              range of interactive tools. Assessments, quizzes, tests, case
              studies, and flashcards are more than just activities—they are
              proven methods to deepen retention, boost recall, and enhance
              real-world application of knowledge.
            </p>

            {/* <button className="mt-2 px-6 py-2 bg-primary text-white rounded-md font-semibold shadow hover:bg-primary-dark transition">Read More</button> */}
          </div>
          {/* Right */}
          <div className="flex-1 flex flex-col items-start mt-8 md:mt-0">
            {/* Image */}
            <img
              src={HeroImage}
              alt="Futurist"
              className="rounded-xl object-cover w-[561px] h-[360px] shadow-[0px_4px_6px_-4px_#0000001A]"
            />

            {/* Quote */}
            <blockquote className="border-l-4 border-primary pl-4 text-[#5B6D84] text-sm  max-w-[500px] text-left">
              An Expert is not someone who gives you the answer, it is someone
              who asks you the right question.
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-start pl-5 mt-4 ">
              <span className="not-italic font-semibold text-primary font-bold text-sm">
                — Eliyahu M. Goldratt
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop View - Comprehensive Network */}
      <div className="hidden md:flex justify-center mt-10 md:mt-16">
        <div
          className="relative"
          style={{
            width: `${CONTAINER_SIZE}px`,
            height: `${CONTAINER_SIZE}px`,
            maxWidth: "100vw",
            maxHeight: "100vw",
          }}
        >
          {/* Futuristic Central Core */}
          <div
            className="rounded-full overflow-hidden shadow-2xl absolute flex items-center justify-center"
            style={{
              width: `${CENTER_IMAGE_SIZE}px`,
              height: `${CENTER_IMAGE_SIZE}px`,
              left: CENTER - CENTER_IMAGE_SIZE / 2,
              top: CENTER - CENTER_IMAGE_SIZE / 2,
              zIndex: 10,
            }}
          >
            <img
              src={diagnostics}
              alt="Diagnostics Center"
              className="w-[350px] h-[350px]"
            />
          </div>

          {/* Inner Ring Hexagons Around Core */}
          <div className="absolute inset-0 flex items-center justify-center">
            {hexagonNetwork
              .filter((hex) => hex.ring === "inner")
              .map((hex, i) => {
                const innerHexes = hexagonNetwork.filter(
                  (h) => h.ring === "inner"
                );
                const angle = (2 * Math.PI * i) / innerHexes.length;
                const radius = 140; // Distance from center
                const x =
                  CENTER + radius * Math.cos(angle) - INNER_HEX_SIZE / 2;
                const y =
                  CENTER + radius * Math.sin(angle) - INNER_HEX_SIZE / 2;

                return (
                  <div
                    key={hex.label}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y,
                      zIndex: 15,
                    }}
                  >
                    <HexButton
                      {...hex}
                      size={INNER_HEX_SIZE}
                      onClick={() => {
                        if (hex.route) {
                          navigate(hex.route);
                          scrollToTop();
                        }
                      }}
                    />
                  </div>
                );
              })}
          </div>

          {/* Connection Lines */}
          <svg
            width={CONTAINER_SIZE}
            height={CONTAINER_SIZE}
            style={{ position: "absolute", zIndex: 5 }}
          >
            {/* Lines from center to inner ring hexagons */}
            {hexagonNetwork
              .filter((hex) => hex.ring === "inner")
              .map((hex, i) => {
                const innerHexes = hexagonNetwork.filter(
                  (h) => h.ring === "inner"
                );
                const angle = (2 * Math.PI * i) / innerHexes.length;
                const radius = 140;
                const hexX = CENTER + radius * Math.cos(angle);
                const hexY = CENTER + radius * Math.sin(angle);

                return (
                  <line
                    key={`center-${hex.label}`}
                    x1={CENTER}
                    y1={CENTER}
                    x2={hexX}
                    y2={hexY}
                    stroke="rgba(255, 255, 255, 0.8)"
                    strokeWidth="1"
                  />
                );
              })}

            {/* Lines between hexagons - removed since hexagonNetwork doesn't have connections property */}
          </svg>

          {/* Outer Ring Hexagons Only */}
          {hexagonNetwork
            .filter((hex) => hex.ring === "outer")
            .map((hex, i) => {
              const position = getHexagonPosition(hex, i);
              return (
                <div
                  key={hex.label}
                  style={{
                    position: "absolute",
                    left: position.x,
                    top: position.y,
                    zIndex: 20,
                  }}
                >
                  <HexButton
                    {...hex}
                    size={OUTER_HEX_SIZE}
                    onClick={() => {
                      if (hex.route) {
                        navigate(hex.route);
                        scrollToTop();
                      }
                    }}
                  />
                </div>
              );
            })}
        </div>
      </div>

      {/* Mobile View with parent-child expand/collapse */}
      <div className="md:hidden w-full flex flex-col items-center gap-4 mt-8">
        <div
          className=" overflow-hidden shadow-lg bg-white mb-4"
          style={{ width: 200, height: 200 }}
        >
          <img
            src={diagnostics}
            alt="Diagnostics Center"
            className="w-full h-full"
          />
        </div>
        <div className="grid grid-cols-2 gap-5 mx-auto px-4 w-full">
          {mobileHexes.map((group, idx) => (
            <React.Fragment key={group.parent.label}>
              {/* Parent */}
              <div className="flex flex-col items-center w-full">
                <div
                  style={{ width: 110, height: 110 }}
                  onClick={() => {
                    setOpenParents((prev) =>
                      prev.includes(idx)
                        ? prev.filter((i) => i !== idx)
                        : [...prev, idx]
                    );
                  }}
                >
                  <HexButton
                    {...group.parent}
                    size={110}
                    arrow={
                      openParents.includes(idx) ? (
                        <GoArrowUp size={16} color="#000" />
                      ) : (
                        <GoArrowDown size={16} color="#000" />
                      )
                    }
                  />
                </div>
              </div>
              {/* Children: show in grid, same as parents, but faded */}
              {openParents.includes(idx) &&
                group.children.map((child) => (
                  <div
                    key={child.label}
                    className="flex flex-col items-center w-full"
                    style={{
                      opacity: 0.5,
                      pointerEvents: "none",
                    }}
                  >
                    <HexButton {...child} size={110} />
                  </div>
                ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hexagon CSS */}
      <style>{`
                .hex-btn {
                    clip-path: polygon(
                        25% 6%, 75% 6%,
                        100% 50%,
                        75% 94%, 25% 94%,
                        0% 50%
                    );
                    box-shadow: 0 2px 8px #0002;
                    transition: transform 0.15s;
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    word-break: break-word;
                }
                .hex-btn:hover {
                    transform: scale(1.07);
                    background: #FFC300;
                }
                .hex-btn span {
                    font-size: inherit;
                }
            `}</style>
    </div>
  );
};

export default HeroSection;
