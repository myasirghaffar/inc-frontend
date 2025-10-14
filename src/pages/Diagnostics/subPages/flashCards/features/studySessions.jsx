import React from "react";

const recentStudySessions = [
  {
    category: "Beer Industry Basics",
    cardStudied: "45",
    date: "2024-01-15",
    score: "92%",
  },
  {
    category: "Brewing Process",
    cardStudied: "34%",
    date: "2024-01-15",
    score: "72%",
  },
  {
    category: "Beer Styles",
    cardStudied: "23",
    date: "2024-01-15",
    score: "91%",
  },
  {
    category: "Flavor Mapping",
    cardStudied: "57%",
    date: "2024-01-15",
    score: "90%",
  },
  {
    category: "Compliance & Regulations",
    cardStudied: "23%",
    date: "2024-01-15",
    score: "86%",
  },
  {
    category: "Brewing Process",
    cardStudied: "46",
    date: "2024-01-15",
    score: "62%",
  },
];

const StudySessions = () => (
  <section className="w-full flex justify-center bg-transparent">
    <div className="bg-[#F9FAFB] w-full py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[40px] font-semibold text-center text-[#031F42] mb-4">
          Recent Study Sessions
        </h2>
        <p className="text-center text-[#5B6D84] text-[16px] font-normal mb-10 max-w-2xl mx-auto">
          Gain insights into your skills, team dynamics, and strategic potential
          through interactive assessments tailored for the beer industry.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-primary">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-[#FFD25D] text-[#031F42] text-left">
                <th className="py-4 px-6 font-semibold text-[18px] rounded-tl-2xl">
                  Category
                </th>
                <th className="py-4 px-6 font-semibold text-[18px]">Cards Studied</th>
                <th className="py-4 px-6 font-semibold text-[18px]">Date</th>
                <th className="py-4 px-6 font-semibold text-[18px] rounded-tr-2xl">
                  Score
                </th>
              </tr>
            </thead>
            <tbody>
              {recentStudySessions.map((row, idx) => (
                <tr key={idx} className="">
                  <td className="py-4 px-6 text-[#5B6D84] text-[15px] font-normal">
                    {row.category}
                  </td>
                  <td className="py-4 px-6 text-[#5B6D84] text-[15px] font-normal">
                    {row.cardStudied}
                  </td>
                  <td className="py-4 px-6 text-[#5B6D84] text-[15px] font-normal">
                    {row.date}
                  </td>
                  <td className="py-4 px-6">
                    <span className="bg-[#031F42] text-white rounded-lg px-12 py-2 text-[15px] font-semibold inline-block text-center min-w-[64px]">
                      {row.score}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
);

export default StudySessions;
