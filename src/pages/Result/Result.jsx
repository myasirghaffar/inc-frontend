import { diagnostics } from "../../assests/images/images";
import { useState } from "react";
import { GoArrowUp, GoArrowDown } from "react-icons/go";
import React from "react";
import { useNavigate } from "react-router-dom";
import HeroImage from "../../assests/images/diagnosticHero.png";
import {
  Awards,
  badges,
  leaderboards,
  Result,
  underline,
} from "../../assests/images/images";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

// Comprehensive hexagon network data - 5 inner, 15 outer
const hexagonNetwork = [
  // Inner ring
  {
    label: "White Paper (Continuous Learning)",
    img: badges,
    ring: "inner",
  },
  {
    label: "Results Dashboard",
    img: badges,
    ring: "inner",
  },
  // outer ring
  { label: "Just Because", img: badges, ring: "outer" },
  { label: "Just in Case", img: leaderboards, ring: "outer" },
  { label: "Just in Time", img: badges, ring: "outer" },
  { label: "Just Developed", img: Awards, ring: "outer" },
  { label: "Recommendations", img: badges, ring: "outer" },
  { label: "Diagnostic Results", img: Awards, ring: "outer" },
  { label: "Challenge Results", img: Awards, ring: "outer" },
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
  img,
  size = 100,
  arrow = null,
  onClick,
  isConnected = false,
}) {
  const fontSize = size < 80 ? "0.6rem" : size < 100 ? "0.65rem" : "0.75rem";
  const iconSize = size < 80 ? 20 : size < 100 ? 22 : 24;

  return (
    <div
      className="hex-btn flex flex-col items-center justify-center text-white font-semibold text-center select-none px-3 py-1"
      style={{
        width: size,
        height: size,
        fontSize,
        background: isConnected ? "#F04F4F" : "#F04F4F",
        padding: size < 100 ? "2rem 0.5rem" : "2rem 0.8rem",
        position: "relative",
        cursor: onClick ? "pointer" : "default",
        border: "0.5px solid #00000033",
      }}
      onClick={onClick}
    >
      <span
        className="mb-1 flex items-center justify-center"
        style={{ height: iconSize + 4 }}
      >
        <img
          src={img}
          alt={label}
          style={{ width: iconSize, height: iconSize, objectFit: "contain" }}
        />
      </span>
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
const OUTER_RADIUS = 360;
const INNER_RADIUS = 120; // Reduced for inner ring to be on the image
const CENTER_IMAGE_SIZE = 400;
const OUTER_HEX_SIZE = 120;
const INNER_HEX_SIZE = 115;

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
    const angle = (2 * Math.PI * outerIndex) / outerHexes.length + Math.PI / 14; // Rotate slightly
    const x = CENTER + OUTER_RADIUS * Math.cos(angle) - OUTER_HEX_SIZE / 2;
    const y = CENTER + OUTER_RADIUS * Math.sin(angle) - OUTER_HEX_SIZE / 2;
    return { x, y };
  }
};

const Results = () => {
  const [openParents, setOpenParents] = useState([]);
  const navigate = useNavigate();

  return (
    <div className="container mx-0 md:mx-auto py-10">
      <div className="text-center">
        <div className="inline-block">
          <h1 className="font-semibold text-[#FFAE5D] text-[1.125rem]">
            Results
          </h1>
          <img src={underline} alt="Underline" className="mt-0 w-[70px]" />
        </div>
        <h2
          className="text-primary mt-6 pb-[3.75rem]"
          style={{ fontSize: "2.5rem", fontWeight: 600 }}
        >
          <span className="block md:hidden" style={{ fontSize: "1.25rem" }}>
            Discover Outcomes That Drive Growth and Innovation
          </span>
          <span className="hidden md:block">
            Discover Outcomes That Drive <br /> Growth and Innovation
          </span>
        </h2>
      </div>

      {/* Desktop View */}
      <div className="hidden md:flex justify-center mt-10 md:mt-4 pb-[3.75rem]">
        <div
          className="relative"
          style={{
            width: `${CONTAINER_SIZE}px`,
            height: `${CONTAINER_SIZE}px`,
            maxWidth: "100vw",
            maxHeight: "100vw",
          }}
        >
          {/* Center Image */}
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
              src={Result}
              alt="Diagnostics Center"
              style={{ width: "400px", height: "400px" }}
            />
          </div>

          {/* Inner Ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            {hexagonNetwork
              .filter((hex) => hex.ring === "inner")
              .map((hex, i) => {
                const innerHexes = hexagonNetwork.filter(
                  (h) => h.ring === "inner"
                );
                const angle =
                  (2 * Math.PI * i) / innerHexes.length + Math.PI / 2;
                const radius = 190;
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
            {/* Arrow marker */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="6"
                markerHeight="6"
                refX="5"
                refY="2"
                orient="auto"
                fill="#00000033"
              >
                <path d="M0,0 L5,2 L0,4 Z" />
              </marker>
            </defs>

            {/* Lines from inner to outer rings */}
            {(() => {
              const innerHexes = hexagonNetwork.filter(
                (h) => h.ring === "inner"
              );
              const outerHexes = hexagonNetwork.filter(
                (h) => h.ring === "outer"
              );

              const lines = [];

              innerHexes.forEach((innerHex, innerIndex) => {
                const innerPos = getHexagonPosition(innerHex, innerIndex);
                const innerX = innerPos.x + INNER_HEX_SIZE / 2;
                const innerY = innerPos.y + INNER_HEX_SIZE / 2;

                // Define specific connections for each inner hexagon
                let targetOuterHexes = [];

                if (innerHex.label === "Results Dashboard") {
                  // Results Dashboard connects to: Diagnostic Results, Challenge Results, Recommendations
                  targetOuterHexes = outerHexes.filter(
                    (hex) =>
                      hex.label === "Diagnostic Results" ||
                      hex.label === "Challenge Results" ||
                      hex.label === "Recommendations"
                  );
                } else if (
                  innerHex.label === "White Paper (Continuous Learning)"
                ) {
                  // White Paper connects to: Just Because, Just in Case, Just in Time, Just Developed
                  targetOuterHexes = outerHexes.filter(
                    (hex) =>
                      hex.label === "Just Because" ||
                      hex.label === "Just in Case" ||
                      hex.label === "Just in Time" ||
                      hex.label === "Just Developed"
                  );
                }

                // Create lines to target outer hexagons
                targetOuterHexes.forEach((outerHex) => {
                  const outerPos = getHexagonPosition(
                    outerHex,
                    outerHexes.indexOf(outerHex)
                  );
                  const outerX = outerPos.x + OUTER_HEX_SIZE / 2;
                  const outerY = outerPos.y + OUTER_HEX_SIZE / 2;

                  lines.push(
                    <line
                      key={`${innerHex.label}-to-${outerHex.label}`}
                      x1={innerX}
                      y1={innerY}
                      x2={outerX}
                      y2={outerY}
                      stroke="#00000033"
                      strokeWidth="0.5"
                      markerEnd="url(#arrowhead)"
                    />
                  );
                });
              });

              return lines;
            })()}
          </svg>

          {/* Outer Ring */}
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

      {/* Mobile View */}
      <div className="md:hidden w-full flex flex-col items-center mt-12">
        <div
          className="rounded-full overflow-hidden shadow-lg bg-white flex items-center justify-center mb-10"
          style={{ width: 180, height: 180 }}
        >
          <img
            src={Result}
            alt="Diagnostics Center"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-6">
          {hexagonNetwork
            .filter((hex) => hex.ring === "outer" || hex.ring === "inner")
            .map((hex, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center"
              >
                <HexButton
                  {...hex}
                  size={110}
                  onClick={() => {
                    if (hex.route) {
                      navigate(hex.route);
                      scrollToTop();
                    }
                  }}
                />
              </div>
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

export default Results;
