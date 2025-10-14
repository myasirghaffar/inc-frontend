import React from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../../../components/banner";
import {
  assessmentStat1,
  assessmentStat2,
  assessmentStat3,
  assessmentStat4,
  tv,
  document,
  Group,
  schedule,
  download,
} from "../../../assests/images/images";
import { MdScheduleSend } from "react-icons/md";

const stats = [
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={tv} alt="Total Presentations" className="w-6 h-6" />
      </div>
    ),
    label: "Total Presentations",
    value: 6,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={document} alt="Written Assignments" className="w-6 h-6" />
      </div>
    ),
    label: "Written Assignments",
    value: 8,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img
          src={assessmentStat4}
          alt="Upcoming Deadlines"
          className="w-6 h-6"
        />
      </div>
    ),
    label: "Upcoming Deadlines",
    value: 3,
  },
  {
    icon: (
      <div className="bg-[#14213D] rounded-full w-12 h-12 flex items-center justify-center">
        <img src={Group} alt="Average Score" className="w-6 h-6" />
      </div>
    ),
    label: "Average Score",
    value: "87%",
  },
];

const deadlines = [
  {
    icon: tv,
    title: "Beer Style Analysis Presentation",
    type: "Oral",
    due: "2024-02-15",
    status: "8 Days left",
  },
  {
    icon: document,
    title: "Regulatory Compliance Essay",
    type: "Written",
    due: "2024-02-10",
    status: "3 Days left",
  },
  {
    icon: document,
    title: "Industry Trend Analysis",
    type: "Written",
    due: "2024-02-20",
    status: "13 Days left",
  },
];

const guidelines = [
  {
    icon: tv,
    title: "Oral Presentations",
    bullets: [
      "Duration: 10-15 minutes plus Q&A",
      "Visual aids required (slides, charts, etc.)",
      "Professional attire expected",
      "Practice sessions available upon request",
      "Recording available for review",
    ],
  },
  {
    icon: document,
    title: "Written Assignments",
    bullets: [
      "Length: 1,500-3,000 words",
      "APA format required",
      "Plagiarism check performed",
      "Feedback provided within 5 business days",
    ],
  },
];

const oralList = [
  {
    icon: tv,
    title: "Beer Style Analysis",
    due: "2024-02-15",
    status: "Upcoming",
    statusColor: "bg-[#FFD25D1A] text-[#EAAE12]",
  },
  {
    icon: tv,
    title: "Market Trends Report",
    due: "2024-02-01",
    status: "Upcoming",
    statusColor: "bg-[#FFD25D1A] text-[#EAAE12]",
  },
  {
    icon: tv,
    title: "Brewery Case Study",
    due: "2024-01-20",
    status: "Completed",
    statusColor: "bg-[#031F421A] text-[#031F42]",
  },
];

const writtenList = [
  {
    icon: document,
    title: "Industry Trend Analysis",
    due: "2024-02-15",
    status: "In Progress",
    statusColor: "bg-[#0080001A] text-[#008000]",
  },
  {
    icon: document,
    title: "Regulatory Compliance Essay",
    due: "2024-02-01",
    status: "Upcoming",
    statusColor: "bg-[#FFD25D1A] text-[#EAAE12]",
  },
  {
    icon: document,
    title: "Supply Chain Analysis",
    due: "2024-01-20",
    status: "Completed",
    statusColor: "bg-[#031F421A] text-[#031F42]",
  },
];

const PresentationCenter = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <Banner
        tagLine="Presentations"
        title="Presentation Center: Track, Prepare, and Deliver"
        pageName="Presentations"
      />

      <div className="max-w-6xl mx-auto">
        <h2 className="sm:text-[40px] text-[30px] mt-8 font-semibold text-center text-[#031F42] mb-2 ">
          Presentation Center
        </h2>
        <p className="text-center text-[#5B6D84] px-4 text-[16px] font-normal mb-8 max-w-4xl mx-auto">
          Learn to showcase your foundational knowledge and acquired additional
          learnings by creating impactful presentations. This section empowers
          learners to design and deliver presentations that effectively
          communicate their insights, demonstrate expertise, and inspire their
          audience.
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8 px-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#EAEAEAB0] rounded-xl shadow-sm p-6 flex flex-col items-start"
            >
              <div className="flex items-center w-full">
                {stat.icon}
                <span className="ml-auto text-[24px] font-semibold text-[#031F42]">
                  {stat.value}
                </span>
              </div>
              <span className="text-[14px] font-normal text-[#5B6D84] mt-4 text-left">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Upcoming Deadlines */}
        <div className="px-4">
          <div className="rounded-2xl overflow-hidden border border-[#031F42] mb-0 max-w-full">
            <div className="bg-[#FFD25D] px-6 py-4 flex items-center text-[18px] font-semibold text-[#031F42]">
              <span className="bg-[#14213D] rounded-full w-8 h-8 flex items-center justify-center mr-2">
                <img src={assessmentStat4} alt="Upcoming" className="w-5 h-5" />
              </span>
              Upcoming Deadlines
            </div>
            <div className="bg-white px-12 py-6">
              <div className="flex flex-col gap-4">
                {deadlines.map((d, idx) => (
                  <div
                    key={d.title}
                    className="flex items-center justify-between border border-[#031F42] rounded-xl px-5 py-4 bg-white"
                  >
                    <div className="flex items-center">
                      <span className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center mr-4">
                        <img src={d.icon} alt={d.type} className="w-6 h-6" />
                      </span>
                      <div>
                        <span className="font-semibold text-[18px] text-[#031F42] block leading-tight">
                          {d.title}
                        </span>
                        <span className="text-[#5B6D84] text-[14px] font-normal block">
                          {d.type} • Due {d.due}
                        </span>
                      </div>
                    </div>
                    <span className="bg-[#14213D] text-white rounded-lg px-4 py-2 text-[18px] font-normal ml-2 min-w-[90px] text-center">
                      {d.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gray BG Section - full width */}
      <div className="bg-[#F9FAFB] w-full py-12 mt-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Presentation Guidelines Heading */}
          <h2 className="text-[40px] font-semibold text-center text-[#031F42] mb-6">
            Presentation Guidelines
          </h2>
          {/* Presentation Guidelines Card */}
          <div className="rounded-2xl overflow-hidden border border-[#031F42] bg-white">
            <div className="flex flex-col md:flex-row">
              {/* Oral Presentations */}
              <div className="md:w-1/2 w-full">
                <div className="bg-[#FFD25D] flex items-center px-8 py-4">
                  <span className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center mr-3">
                    <img src={tv} alt="Oral" className="w-6 h-6" />
                  </span>
                  <span className="font-semibold text-[18px] text-[#031F42]">
                    Oral Presentations
                  </span>
                </div>
                <ul className="pl-8 pr-6 py-8 text-[#5B6D84] text-[14px] font-normal space-y-4">
                  {guidelines[0].bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        position: "relative",
                        paddingLeft: "1.1em",
                        marginBottom: "0.4em",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "50%",
                          width: "0.65em",
                          height: "0.65em",
                          background: "#000",
                          borderRadius: "50%",
                          display: "inline-block",
                          transform: "translateY(-50%)",
                        }}
                      />
                      <span style={{ marginLeft: "0.4em" }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Written Assignments */}
              <div className="md:w-1/2 w-full">
                <div className="bg-[#FFD25D] flex items-center px-8 py-4">
                  <span className="bg-[#14213D] rounded-full w-10 h-10 flex items-center justify-center mr-3">
                    <img src={document} alt="Written" className="w-6 h-6" />
                  </span>
                  <span className="font-semibold text-[18px] text-[#031F42]">
                    Written Assignments
                  </span>
                </div>
                <ul className="pl-8 pr-6 py-8 text-[#5B6D84] text-[14px] font-normal space-y-4" style={{ listStyle: "none" }}>
                  {guidelines[1].bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        position: "relative",
                        paddingLeft: "1.1em",
                        marginBottom: "0.4em",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "50%",
                          width: "0.65em",
                          height: "0.65em",
                          background: "#000",
                          borderRadius: "50%",
                          display: "inline-block",
                          transform: "translateY(-50%)",
                        }}
                      />
                      <span style={{ marginLeft: "0.4em" }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Last Section Cards */}
          <div className="flex flex-col md:flex-row md:gap-6 gap-4 justify-center items-stretch mt-10">
            {/* Oral Presentations Card */}
            <div className="flex flex-col rounded-2xl shadow max-w-sm w-full border border-[#031F42] bg-white">
              <div className="rounded-t-2xl w-full bg-[#FFD25D] flex flex-col items-center justify-center pt-6 pb-4 px-6">
                <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
                  <img src={tv} alt="Oral" className="w-8 h-8" />
                </div>
                <h3 className="text-[18px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                  Oral Presentations
                </h3>
                <div className="text-[14px] text-[#031F4299] font-normal text-center mb-2">
                  Live presentations on beer industry topics
                </div>
              </div>
              <div className="bg-white flex flex-col flex-1 px-6 pt-4 pb-6 rounded-b-2xl">
                <div className="space-y-4">
                  {oralList.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        {/* <span className="bg-[#14213D] rounded-full w-8 h-8 flex items-center justify-center mr-3">
                          <img src={item.icon} alt="Oral" className="w-5 h-5" />
                        </span> */}
                        <div>
                          <span className="font-normal text-[#031F42] text-[15px] block">
                            {item.title}
                          </span>
                          <span className="text-[#5B6D84] text-[12px] font-normal block">
                            Due: {item.due}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`ml-2 rounded px-3 py-1 text-[12px] font-normal ${item.statusColor}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  className="w-full bg-white border border-[#031F42] text-[#14213D] rounded-lg py-2 font-semibold text-[16px] flex items-center justify-center gap-2 mt-6"
                  onClick={() => navigate("/presentations/oral")}
                >
                  <span className="mr-1 flex items-center justify-center">
                    <img src={schedule} alt="Schedule" className="w-4 h-4" />
                  </span>
                  Schedule Presentation
                </button>
                <button
                  className="w-full bg-[#14213D] text-white rounded-lg py-2 font-semibold text-[16px] flex items-center justify-center gap-2 mt-3"
                  onClick={() => navigate("/presentations/oral/submit")}
                >
                  <span className="mr-1 flex items-center justify-center">
                    <img src={download} alt="Download" className="w-5 h-5" />
                  </span>
                  Submit New Oral Presentation
                </button>
              </div>
            </div>
            {/* Written Assignments Card */}
            <div className="flex flex-col rounded-2xl shadow max-w-sm w-full border border-[#031F42] bg-white md:ml-0">
              <div className="rounded-t-2xl w-full bg-[#FFD25D] flex flex-col items-center justify-center pt-6 pb-4 px-6">
                <div className="bg-[#14213D] rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-2">
                  <img src={document} alt="Written" className="w-8 h-8" />
                </div>
                <h3 className="text-[18px] font-semibold text-[#031F42] mt-2 mb-1 text-center">
                  Written Assignments
                </h3>
                <div className="text-[14px] text-[#031F4299] font-normal text-center mb-2">
                  In-depth written analysis and reports
                </div>
              </div>
              <div className="bg-white flex flex-col flex-1 px-6 pt-4 pb-6 rounded-b-2xl">
                <div className="space-y-4">
                  {writtenList.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        {/* <span className="bg-[#14213D] rounded-full w-8 h-8 flex items-center justify-center mr-3">
                          <img
                            src={item.icon}
                            alt="Written"
                            className="w-5 h-5"
                          />
                        </span> */}
                        <div>
                          <span className="font-normal text-[#031F42] text-[15px] block">
                            {item.title}
                          </span>
                          <span className="text-[#5B6D84] text-[12px] font-normal block">
                            Due: {item.due}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`ml-2 rounded px-3 py-1 text-[12px] font-normal ${item.statusColor}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  className="w-full bg-white border border-[#031F42] text-[#14213D] rounded-lg py-2 font-semibold text-[16px] flex items-center justify-center gap-2 mt-6"
                  onClick={() => navigate("/presentations/written")}
                >
                  <span className="mr-1 flex items-center justify-center">
                    <img src={schedule} alt="Schedule" className="w-4 h-4" />
                  </span>
                  Schedule Presentation
                </button>
                <button
                  className="w-full bg-[#14213D] text-white rounded-lg py-2 font-semibold text-[16px] flex items-center justify-center gap-2 mt-3"
                  onClick={() => navigate("/presentations/written/submit")}
                >
                  <span className="mr-1 flex items-center justify-center">
                    <img src={download} alt="Download" className="w-5 h-5" />
                  </span>
                  Submit New Written Presentation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresentationCenter;
