import React from "react";
import { IoTrendingUp } from "react-icons/io5";

const Mergers = () => {
  return (
    <section className="bg-white p-8 md:p-16">
      <div className="bg-white rounded-lg my-8 overflow-hidden max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-semibold mb-8 text-primary">
            Mergers & Acquisitions
          </h2>
          <p className="text-secondary text-md max-w-4xl mx-auto">
            Uncover the business side of brewing with insights into the mergers
            and acquisitions that have shaped the beer industry. This section
            provides case studies, trends, and analysis of how consolidation and
            partnerships have influenced the market.
          </p>
        </div>

        {/* Post-Prohibition Section */}
        <div className="border rounded-2xl border-l-4 border-primary p-6 mb-8 shadow-lg">
          <div className="flex flex-col items-start">
            <div className="flex items-start">
              <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center mr-4 shrink-0">
                <IoTrendingUp className="text-white" />
              </div>
              <div>
                <h3 className="text-xl md:text-[24px] font-semibold text-primary">
                  Post-Prohibition (1930 – 1959)
                </h3>
              </div>
            </div>

            <div className="ml-0 md:ml-14">
              <p className="text-secondary text-md mt-2 mb-4">
                The American brewing industry begins to rebuild after
                Prohibition, setting the stage for early consolidation, regional
                expansion, and the rise of future brewing giants.
              </p>
              <ul className="list-none space-y-1">
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary">
                    End of Prohibition triggers brewery re-openings and early
                    acquisitions
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary">
                    Improved production and distribution reduce brewery numbers
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Three Columns Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-6">
          {/* 1960-1989 */}
          <div className="border rounded-2xl border-l-4 border-primary p-6 shadow-lg">
            <div className="flex items-start align-middle">
              <div className="bg-primary rounded-full w-8 h-8 flex items-center justify-center mr-2 shrink-0">
                <IoTrendingUp className="text-white" />
              </div>
              <h3 className="text-lg md:text-[24px] font-semibold text-primary">
                1960-1989
              </h3>
            </div>
            <div className="flex flex-col gap-4 ml-0 xl:ml-12">
              <p className="text-secondary mt-3 mb-3 font-normal text-md">
                Major consolidation begins
              </p>

              <ul className="list-none space-y-1">
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-md">
                    Brewery Decline
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-md">
                    Craft Emergence
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-md">
                    Microbrew Growth
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 1990-2009 */}
          <div className="border rounded-2xl border-l-4 border-primary p-6 shadow-lg">
            <div className="flex items-start align-middle">
              <div className="bg-primary rounded-full w-8 h-8 flex items-center justify-center mr-2 shrink-0">
                <IoTrendingUp className="text-white" />
              </div>
              <h3 className="text-lg md:text-[24px] font-semibold text-primary">
                1990-2009
              </h3>
            </div>
            <div className="flex flex-col gap-4 ml-0 xl:ml-12">
              <p className="text-secondary mt-3 mb-3 font-normal text-md">
                Craft Growth & Global Deals
              </p>

              <ul className="list-none space-y-1">
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-sm">
                    Craft Acquisitions
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-sm">Global Mergers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-sm">Stake Sales</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 2010-2023 */}
          <div className="border rounded-2xl border-l-4 border-primary p-4 shadow-lg">
            <div className="flex items-start align-middle">
              <div className="bg-primary rounded-full w-8 h-8 flex items-center justify-center mr-2 shrink-0">
                <IoTrendingUp className="text-white" />
              </div>
              <h3 className="text-lg md:text-[24px] font-semibold text-primary">
                2010-2023
              </h3>
            </div>
            <div className="flex flex-col gap-4 ml-0 xl:ml-12">
              <p className="text-secondary mt-3 mb-3 font-normal text-sm">
                Mega Consolidation & Divestments
              </p>

              <ul className="list-none space-y-1">
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-sm">Craft Buyouts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-sm">Mega Mergers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary mx-2">•</span>
                  <span className="text-secondary text-sm">Brand Selloffs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mergers;
