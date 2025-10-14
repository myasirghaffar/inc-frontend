import React from "react";

const cards = [
  {
    year: "1978",
    title: "Historic Low",
    desc: "Only 89 breweries nationwide",
  },
  {
    year: "1996",
    title: "First Thousand",
    desc: "Breweries surpass 1,000",
  },
  {
    year: "2015",
    title: "Craft Boom",
    desc: "Over 4,000 breweries",
  },
  {
    year: "2021",
    title: "Record High",
    desc: "Peak at 9,247 breweries",
  },
];

const Section1 = () => (
  <section className="bg-white p-8 mb-10 my-16 max-w-6xl mx-auto">
    <div className="flex flex-col md:flex-row gap-8">
      {/* Left side - Title and text */}
      <div className="md:w-1/2">
        <h2 className="text-3xl md:text-[40px] leading-[50px] font-semibold text-[#031F42] mb-4">
          Brewery History Archives – The Story of Beer Through Time
        </h2>

        <p className="text-[#5B6D84] mb-6">
          Ancient societies in Mesopotamia and Egypt not only brewed beer but
          celebrated it as a cultural staple and spiritual offering. Beer has
          held a meaningful place in human history.
        </p>

        <p className="text-[#5B6D84] mb-4">
          Dive into the rich and storied past of the beer industry. From ancient
          brewing techniques to the rise of modern craft breweries, this section
          explores the milestones, innovations, and cultural significance of the
          beer industry.
        </p>
      </div>

      {/* Right side - Cards with staggered layout in two columns */}
      <div className="md:w-1/2">
        <div className="flex gap-6">
          {/* First Column */}
          <div className="w-1/2 flex flex-col gap-6">
            {/* Card 1 */}
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-8 flex flex-col items-center gap-2">
              <div className="bg-[#031F42] text-white rounded-full py-2 px-6 text-sm font-medium mb-4">
                {cards[0].year}
              </div>
              <h3 className="text-[#031F42] font-semibold text-base mb-1">
                {cards[0].title}
              </h3>
              <p className="text-[#5B6D84] text-sm text-center">
                {cards[0].desc}
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-8 flex flex-col items-center gap-2">
              <div className="bg-[#031F42] text-white rounded-full py-2 px-6 text-sm font-medium mb-4">
                {cards[2].year}
              </div>
              <h3 className="text-[#031F42] font-semibold text-base mb-1">
                {cards[2].title}
              </h3>
              <p className="text-[#5B6D84] text-sm text-center">
                {cards[2].desc}
              </p>
            </div>
          </div>

          {/* Second Column */}
          <div className="w-1/2 flex flex-col gap-6 mt-12">
            {/* Card 2 */}
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-8 flex flex-col items-center gap-2">
              <div className="bg-[#031F42] text-white rounded-full py-2 px-6 text-sm font-medium mb-4">
                {cards[1].year}
              </div>
              <h3 className="text-[#031F42] font-semibold text-base mb-1">
                {cards[1].title}
              </h3>
              <p className="text-[#5B6D84] text-sm text-center">
                {cards[1].desc}
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-8 flex flex-col items-center gap-2">
              <div className="bg-[#031F42] text-white rounded-full py-2 px-6 text-sm font-medium mb-4">
                {cards[3].year}
              </div>
              <h3 className="text-[#031F42] font-semibold text-base mb-1">
                {cards[3].title}
              </h3>
              <p className="text-[#5B6D84] text-sm text-center">
                {cards[3].desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Section1;
