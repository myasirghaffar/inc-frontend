import TitleWithUnderline from "../../../components/TitleWithUnderline";
import {
  ambassador,
  blog,
  brewing,
  centerImg,
  compliance,
  flavor,
  history,
  icon1,
  icon11,
  icon2,
  icon8,
  Leadership,
  Resource,
  size,
  speak,
  styles,
  supportResources,
  termsConditions,
  timeline,
} from "../../../assests/images/images";
import { useState } from "react";
import React from "react";
import { GoArrowUp } from "react-icons/go";
import { GoArrowDown } from "react-icons/go";
// Outer ring (clockwise from top-right, matching screenshot)
const outerHexes = [
  // Leadership group (top-right)
  { label: "Ambassador Academy", icon: ambassador },
  { label: "Sag's Table", icon: icon1 },
  { label: "Documents", icon: icon8 },
  { label: "Blog Articles", icon: blog },
  { label: "Books/ Bibliography", icon: icon8 },
  { label: "White Papers", icon: termsConditions },

  // Resource Collection group (mid-right)
  { label: "Flavor Mapping", icon: flavor },
  { label: "Styles", icon: styles },
  { label: "Brewing Layout", icon: brewing },
  { label: "Key Functions", icon: ambassador },
  { label: "Terms & Definition", icon: icon8 },
  { label: "Packaging", icon: Resource },

  // Brewing Process group (bottom-right)
  { label: "Serving Ware", icon: Resource },
  { label: "Compliance Regulations", icon: compliance },
  { label: "Functions", icon: ambassador },

  // Speaking the Language group (bottom-left) - no connections in screenshot

  // US Beer Industry Structure group (mid-left)
  { label: "Roles & Responsibilities", icon: ambassador },
  { label: "Quotes about Beer", icon: icon8 },
  { label: "Prohibition", icon: icon8 },
  { label: "Events and Timelines", icon: timeline },

  // History group (top-left)
  { label: "Vendors", icon: ambassador },
  { label: "Associations", icon: ambassador },
  { label: "Education", icon: supportResources },
];

// Inner ring (clockwise from top-right, matching screenshot)
const innerHexes = [
  { label: "Leadership", icon: Leadership },
  { label: "Resource Collection", icon: Resource },
  { label: "Brewing Process", icon: brewing },
  { label: "Speaking the Language", icon: speak },
  { label: "US Beer Industry Structure", icon: supportResources },
  { label: "History", icon: history },
];

// Define parent-child relationships for mobile (matching screenshot structure)
const mobileHexes = [
  {
    parent: { label: "Leadership", icon: Leadership },
    children: [
      { label: "Ambassador Academy", icon: ambassador },
      { label: "Sag's Table", icon: icon1 },
      { label: "Documents", icon: icon8 },
      { label: "Blog Articles", icon: blog },
      { label: "Books/ Bibliography", icon: icon8 },
      { label: "White Papers", icon: termsConditions },
    ],
  },
  {
    parent: { label: "Resource Collection", icon: Resource },
    children: [
      { label: "Flavor Mapping", icon: flavor },
      { label: "Styles", icon: styles },
      { label: "Brewing Layout", icon: brewing },
      { label: "Key Functions", icon: ambassador },
      { label: "Terms & Definition", icon: icon8 },
      { label: "Packaging", icon: Resource },
    ],
  },
  {
    parent: { label: "Brewing Process", icon: brewing },
    children: [
      { label: "Serving Ware", icon: Resource },
      { label: "Compliance Regulations", icon: compliance },
      { label: "Functions", icon: ambassador },
    ],
  },
  {
    parent: { label: "Speaking the Language", icon: speak },
    children: [],
  },
  {
    parent: { label: "US Beer Industry Structure", icon: supportResources },
    children: [
      { label: "Roles & Responsibilities", icon: ambassador },
      { label: "Quotes about Beer", icon: icon8 },
      { label: "Prohibition", icon: icon8 },
      { label: "Events and Timelines", icon: timeline },
    ],
  },
  {
    parent: { label: "History", icon: history },
    children: [
      { label: "Vendors", icon: ambassador },
      { label: "Associations", icon: ambassador },
      { label: "Education", icon: supportResources },
    ],
  },
];

// Define connection groups for desktop (matching screenshot)
const connectionGroups = [
  {
    innerIndex: 0, // Leadership
    outerIndices: [0, 1, 2, 3, 4, 5], // Ambassador Academy, Sag's Table, Documents, Blog Articles, Books/ Bibliography, White Papers
  },
  {
    innerIndex: 1, // Resource Collection
    outerIndices: [6, 7, 8, 9, 10, 11], // Flavor Mapping, Styles, Brewing Layout, Key Functions, Terms & Definition, Packaging
  },
  {
    innerIndex: 2, // Brewing Process
    outerIndices: [12, 13, 14], // Serving Ware, Compliance Regulations, Functions
  },
  {
    innerIndex: 3, // Speaking the Language
    outerIndices: [], // No connections shown in screenshot
  },
  {
    innerIndex: 4, // US Beer Industry Structure
    outerIndices: [15, 16, 17, 18], // Roles & Responsibilities, Quotes about Beer, Prohibition, Events and Timelines
  },
  {
    innerIndex: 5, // History
    outerIndices: [19, 20, 21], // Vendors, Associations, Education
  },
];

// Update HexButton to use <img>
function HexButton({ label, icon, size = 100, arrow = null }) {
  return (
    <div
      className="hex-btn flex flex-col items-center justify-center text-white bg-[#008000] font-semibold text-center select-none px-2 py-1"
      style={{
        width: size,
        height: size,
        fontSize: "0.75rem",
        padding: size < 100 ? "0.25rem 0.15rem" : "0.5rem 0.25rem",
        position: "relative",
      }}
    >
      <span className="text-lg mb-1">
        <img
          src={icon}
          alt={label}
          style={{
            width: 18,
            height: 18,
            objectFit: "contain",
            display: "block",
          }}
        />
      </span>
      <span
        className="leading-tight break-words"
        style={{
          whiteSpace: "normal",
          textAlign: "center",
          maxWidth: "90px",
          display: "block",
        }}
      >
        {label}
      </span>
      {arrow && <span style={{ marginTop: 2, display: "block" }}>{arrow}</span>}
    </div>
  );
}

const CONTAINER_SIZE = 650;
const CENTER = CONTAINER_SIZE / 2;
// Increase OUTER_RADIUS for more space between outer cards
const OUTER_RADIUS = 420;
const INNER_RADIUS = 190;
const CENTER_IMAGE_SIZE = 320;
const OUTER_HEX_SIZE = 110;
const OUTER_HEX_HALF = OUTER_HEX_SIZE / 2;

const FeaturedResources = () => {
  const [openParents, setOpenParents] = useState([]);

  return (
    <section className="py-10 px-2 md:py-20 md:px-4 min-h-0 md:min-h-[80rem]">
      <div className="container mx-auto">
        <div className="text-center">
          <TitleWithUnderline
            title={"Library"}
            align="center"
            style={{ fontSize: "2rem" }}
          />
          <h2
            className="text-primary mt-6 pb-0 md:pb-36"
            style={{
              fontSize: "2.5rem",
              fontWeight: 600,
            }}
          >
            <span className="block md:hidden" style={{ fontSize: "1.25rem" }}>
              Explore the Beer Industry
              <br /> Digital Library
            </span>
            <span className="hidden md:block">
              Explore the Beer Industry <br /> Digital Library
            </span>
          </h2>
        </div>

        {/* Desktop: Centered, fixed-size container */}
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
            {/* Central Image */}
            <div
              className="rounded-full overflow-hidden shadow-lg bg-white absolute flex items-center justify-center"
              style={{
                width: `${CENTER_IMAGE_SIZE}px`,
                height: `${CENTER_IMAGE_SIZE}px`,
                left: CENTER - CENTER_IMAGE_SIZE / 2,
                top: CENTER - CENTER_IMAGE_SIZE / 2,
                zIndex: 10,
              }}
            >
              <img
                src={centerImg}
                alt="Main Library"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Connection Lines SVG */}
            <svg
              width={CONTAINER_SIZE}
              height={CONTAINER_SIZE}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 5,
                pointerEvents: "none",
              }}
            >
              {/* Define arrow marker */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="12"
                  markerHeight="8"
                  refX="11"
                  refY="4"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <polygon
                    points="0 0, 12 4, 0 8"
                    fill="#00000033"
                    stroke="none"
                  />
                </marker>
              </defs>

              {/* Connection Lines - Center to Inner Ring */}
              {innerHexes.map((item, i) => {
                const angle =
                  (i / innerHexes.length) * 2 * Math.PI - Math.PI / 2;

                // Calculate positions for shorter arrows
                const centerOffset = 30; // Start closer to center hexagon edge
                const innerOffset = 30; // End closer to inner hexagon edge

                const centerX = CENTER + centerOffset * Math.cos(angle);
                const centerY = CENTER + centerOffset * Math.sin(angle);
                const innerX =
                  CENTER + (INNER_RADIUS - innerOffset) * Math.cos(angle);
                const innerY =
                  CENTER + (INNER_RADIUS - innerOffset) * Math.sin(angle);

                return (
                  <line
                    key={`center-to-inner-${i}`}
                    x1={centerX}
                    y1={centerY}
                    x2={innerX}
                    y2={innerY}
                    stroke="#00000033"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Connection Lines - Inner Ring to Outer Ring */}
              {connectionGroups.map((group) => {
                const innerIndex = group.innerIndex;
                const innerAngle =
                  (innerIndex / innerHexes.length) * 2 * Math.PI - Math.PI / 2;

                // Calculate inner position for shorter arrows
                const innerOffset = 30; // Start closer to inner hexagon edge
                const innerX =
                  CENTER + (INNER_RADIUS + innerOffset) * Math.cos(innerAngle);
                const innerY =
                  CENTER + (INNER_RADIUS + innerOffset) * Math.sin(innerAngle);

                // Connect to specific outer hexes based on screenshot
                const connections = [];

                group.outerIndices.forEach((outerIndex) => {
                  const outerAngle =
                    (outerIndex / outerHexes.length) * 2 * Math.PI -
                    Math.PI / 2;

                  // Calculate outer position for shorter arrows
                  const outerOffset = 30; // End closer to outer hexagon edge
                  const outerX =
                    CENTER +
                    (OUTER_RADIUS - outerOffset) * Math.cos(outerAngle);
                  const outerY =
                    CENTER +
                    (OUTER_RADIUS - outerOffset) * Math.sin(outerAngle);

                  connections.push(
                    <line
                      key={`inner-to-outer-${innerIndex}-${outerIndex}`}
                      x1={innerX}
                      y1={innerY}
                      x2={outerX}
                      y2={outerY}
                      stroke="#00000033"
                      strokeWidth="1"
                    />
                  );
                });

                return connections;
              })}
            </svg>

            {/* Outer ring */}
            {outerHexes.map((item, i) => {
              const angle = (i / outerHexes.length) * 2 * Math.PI - Math.PI / 2;
              const x =
                CENTER + OUTER_RADIUS * Math.cos(angle) - OUTER_HEX_HALF;
              const y =
                CENTER + OUTER_RADIUS * Math.sin(angle) - OUTER_HEX_HALF;
              return (
                <div
                  key={item.label}
                  style={{
                    position: "absolute",
                    left: x,
                    top: y,
                    width: OUTER_HEX_SIZE,
                    height: OUTER_HEX_SIZE,
                    zIndex: 2,
                  }}
                >
                  <HexButton {...item} size={OUTER_HEX_SIZE} />
                </div>
              );
            })}
            {/* Inner ring */}
            {innerHexes.map((item, i) => {
              const angle = (i / innerHexes.length) * 2 * Math.PI - Math.PI / 2;
              const x = CENTER + INNER_RADIUS * Math.cos(angle) - 60;
              const y = CENTER + INNER_RADIUS * Math.sin(angle) - 60;
              return (
                <div
                  key={item.label}
                  style={{
                    position: "absolute",
                    left: x,
                    top: y,
                    width: 120,
                    height: 120,
                    zIndex: 15,
                  }}
                >
                  <HexButton {...item} size={120} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: Parent-child expand/collapse */}
        <div className="md:hidden w-full flex flex-col items-center gap-4 mt-8">
          <div
            className="rounded-full overflow-hidden shadow-lg bg-white mb-4"
            style={{ width: 200, height: 200 }}
          >
            <img
              src={centerImg}
              alt="Main Library"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-6 mx-auto px-4 w-full">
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
                          <GoArrowUp size={16} color="#fff" />
                        ) : (
                          <GoArrowDown size={16} color="#fff" />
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
      </div>

      {/* Styles */}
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
                    background: #007a2a;
                }
                .hex-btn span {
                    font-size: inherit;
                }
            `}</style>
    </section>
  );
};

export default FeaturedResources;
