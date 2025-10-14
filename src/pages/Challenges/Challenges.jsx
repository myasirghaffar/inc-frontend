import React from 'react';
import TitleWithUnderline from '../../components/TitleWithUnderline';
import { blackSwan, bookClub, challenge, Decision, drivingRange, Jeopardy, mortem, Ranking, timeline } from '../../assests/images/images';



// Outer ring (clockwise)
const outerHexes = [
  { label: "Black Swan Games", img: blackSwan},
  { label: "Timeline Game", img: timeline },
  { label: "Jeopardy", img: Jeopardy },
  { label: "Driving Range Simulation", img: drivingRange },
  { label: "Pre-Mortem Challenge", img: mortem },
  { label: "Portfolio Placement", img: mortem },
  { label: "Crossword Puzzles", img: mortem },
  { label: "Balanced Decision Making", img: Decision },
];

// Inner ring (clockwise)
const innerHexes = [
  { label: "Match Games", img: Jeopardy },
  { label: "Tap Handle Game", img: Jeopardy },
  { label: "Ranking Games", img: Ranking },
  { label: "Book Club", img: bookClub },
];

function HexButton({ label, img, size = OUTER_HEX_SIZE }) {
  return (
    <div
      className="hex-btn flex flex-col items-center justify-center text-white font-semibold text-center select-none px-2 py-1"
      style={{
        width: size,
        height: size,
        fontSize: "12px",
        background: "#0B2C48",
      }}
    >
      <span className="mb-1 flex items-center justify-center" style={{ height: 28 }}>
        <img
          src={img}
          alt={label}
          style={{ width: 24, height: 24, objectFit: 'contain' }} // icon-like size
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
    </div>
  );
}

const CONTAINER_SIZE = 650;
const CENTER = CONTAINER_SIZE / 2;
const OUTER_RADIUS = 420; 
const INNER_RADIUS = 200; 
const CENTER_IMAGE_SIZE = 400; 
const OUTER_HEX_SIZE = 140; 
const OUTER_HEX_HALF = OUTER_HEX_SIZE / 2;

const Challenges = () => {
  return (
    <section className="py-10 px-2 md:px-4 min-h-[73rem] md:mb-32 mb-16">
      <div className="container mx-auto">
        <div className="text-center">
          <TitleWithUnderline
            title={"Challenges"}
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
            <span
              className="block md:hidden"
              style={{ fontSize: "1.25rem" }}
            >
            Explore Key Obstacles Facing the Beer Industry Today
            </span>
            <span className="hidden md:block">
            Explore Key Obstacles Facing <br /> the Beer Industry Today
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
                src={challenge}
                alt="Main Challenges"
                className="w-full h-full object-cover"
              />
            </div>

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
              const x = CENTER + INNER_RADIUS * Math.cos(angle) - 75;
              const y = CENTER + INNER_RADIUS * Math.sin(angle) - 75;
              return (
                <div
                  key={item.label}
                  style={{
                    position: "absolute",
                    left: x,
                    top: y,
                    width: 150,
                    height: 150,
                    zIndex: 15,
                  }}
                >
                  <HexButton {...item} size={150} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: Center image, then all hexes in grid */}
        <div className="md:hidden w-full flex flex-col items-center gap-4 mt-8">
          <div
            className="rounded-full overflow-hidden shadow-lg bg-white mb-4"
            style={{ width: 300, height: 300 }} 
          >
            <img
              src={challenge}
              alt="Main Challenges"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-12 mx-auto px-4">
            {[...innerHexes, ...outerHexes].map((item) => (
              <HexButton key={item.label} {...item} size={140} />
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
          background: #16406b;
        }
        .hex-btn span {
          font-size: inherit;
        }
      `}</style>
    </section>
  );
};

export default Challenges;
