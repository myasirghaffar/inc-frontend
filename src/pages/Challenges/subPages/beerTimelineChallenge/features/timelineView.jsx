import React, { useState, useMemo } from "react";
import {
  ArrowUpIcon,
  ArrowDownIcon,
} from "../../../../../assests/icons/SettingsIcon";

const timelineData = [
  {
    year: "1637",
    description: "Boston Beer and Dogfish Head Craft Brewery merge.",
    company: "U.S. Craft Beer History",
    link: "CraftBeer.com",
    before: "1637",
    after: "1852",
  },
  {
    year: "1852",
    description:
      "For the first time in 16 years, the American IPA is not the most-entered Great American Beer Festival competition category. Entries in the Juicy/Hazy IPA category surpass it in the new category's first year as a competition style.",
    company: "U.S. Craft Beer History",
    link: "CraftBeer.com",
    before: "1852",
    after: "1993",
  },
  {
    year: "1993",
    description:
      "2018 marks a new milestone as the number of craft breweries operating in the U.S. reaches more than 7,000, according to the Brewers Association.",
    company: "U.S. Craft Beer History",
    link: "CraftBeer.com",
    after: "1993",
  },
];

const TimelineView = () => {
  // Flatten all events and sort by year (descending) then by order
  // const allEvents = useMemo(() => {
  //   return timelineData.sort((a, b) => {
  //     if (a.year !== b.year) {
  //       return b.year - a.year; // Sort years descending
  //     }
  //     return 0;
  //   });
  // }, []);

  // Get the latest year from the data
  // const latestYear = useMemo(() => {
  //   return allEvents.length > 0 ? allEvents[0].year : '2019';
  // }, [allEvents]);

  return (
    <div className="">
      {/* Left accent strip */}
      <div className="fixed left-0 top-0 w-1 h-full bg-[#F5E0D8] z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 ">
        <div className="text-center mb-8">
          <p className="text-[#031F42] max-w-4xl mx-auto bg-[#F3F3F3] rounded-[0.5rem] p-4 shadow-xl text-[1rem] font-semibold">
            The Anti-Saloon League overshadowed the "Women's Movement" and
            became "The Power Group" of American Politics - very few dared to
            oppose them. - 2001
          </p>
        </div>

        {/* Timeline Container */}

        <div className="relative max-w-6xl mx-auto pb-5 px-4 pt-8 rounded-t-[0.5rem]">
          {/* Central Timeline Line - Desktop */}
          <div className="w-full">
            <div className="flex md:justify-center">
              <div className="bg-[#031F42] py-2 text-white rounded-[0.375rem] md:w-[10.6875rem] w-[10.6875rem] text-center flex flex-col items-center justify-center">
                <p className="text-[0.75rem] font-normal mb-1">
                  Event Happened Before
                </p>
                <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                  <ArrowUpIcon />
                  1637
                  <ArrowUpIcon />
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-[90%] bg-[#1A2B40]"></div>

          {/* Left Timeline Line - Mobile */}
          <div className="md:hidden absolute left-8 w-1 h-[90%] bg-[#1A2B40]"></div>

          {/* Timeline Content */}
          <div className=" h-[3.125rem]"></div>
          <div className="hidden md:block">
            {timelineData?.map((event, index) => {
              if (index % 2 === 0) {
                return (
                  <div className="space-y-16">
                    <div className="flex justify-between items-center gap-5 w-1/2">
                      <div className="bg-white rounded-[0.75rem] shadow-sm p-4 md:p-5 w-[23.875rem] text-center">
                        <p className="text-[#031F42] text-center text-[0.875rem] font-normal leading-relaxed mb-3">
                          {event.description}
                        </p>
                        <p className="text-[#5B6D84] text-center text-xs font-normal mb-2">
                          {event.company}
                        </p>
                        <button
                          className="text-[#0000FF] text-center text-[0.625rem] font-normal hover:text-[#0056B3] transition-colors cursor-pointer bg-transparent border-none p-0"
                          onClick={() => window.open(event.link, "_blank")}
                        >
                          {event.link}
                        </button>
                      </div>
                      <div className="flex items-center gap-5">
                        <div className="flex items-center justify-center">
                          <span className="min-w-[4.6875rem] md:min-w-[4.6875rem]  h-[0.0625rem] bg-[#031F42]"></span>
                        </div>
                        <div className="flex items-center gap-4 relative z-50">
                          <h3 className="font-semibold text-primary text-[1rem]">
                            {event.year}
                          </h3>
                          <div className="bg-[#031F42] border-2 border-[#fff] rounded-full h-[1.125rem] w-[1.125rem] mr-[-9px]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="w-full relative z-50">
                      <div className="flex md:justify-center">
                        <div className="bg-[#031F42] py-2 text-white rounded-[0.375rem] md:w-[10.6875rem] w-[10.6875rem] text-center flex flex-col items-center justify-center">
                          <p className="text-[0.75rem] font-normal mb-1">
                            Event Happened{" "}
                            {event.before && event.after
                              ? "Between"
                              : event.before
                              ? "Before"
                              : "After"}
                          </p>

                          {event.before && event.after ? (
                            <>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowDownIcon />
                                {event.before}
                                <ArrowDownIcon />
                              </span>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowUpIcon />
                                {event.after}
                                <ArrowUpIcon />
                              </span>
                            </>
                          ) : event.before ? (
                            <>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowUpIcon />
                                {event.before}
                                <ArrowUpIcon />
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowDownIcon />
                                {event.after}
                                <ArrowDownIcon />
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div className="space-y-16">
                    <div className="flex justify-between items-center gap-5 w-1/2 ml-auto">
                      <div className="flex items-center gap-5">
                        <div className="flex items-center gap-4 relative z-50 ">
                          <div className="bg-[#031F42] border-2 border-[#fff] rounded-full h-[1.125rem] w-[1.125rem] ml-[-9px]"></div>
                          <h3 className="font-semibold text-primary text-[1rem]">
                            {event.year}
                          </h3>
                        </div>
                        <div className="flex items-center justify-center">
                          <span className="min-w-[4.6875rem] md:min-w-[4.6875rem]  h-[0.0625rem] bg-[#031F42]"></span>
                        </div>
                      </div>
                      <div className="bg-white rounded-[0.75rem] shadow-sm p-4 md:p-5 w-[23.875rem] text-center">
                        <p className="text-[#031F42] text-center text-[0.875rem] font-normal leading-relaxed mb-3">
                          {event.description}
                        </p>
                        <p className="text-[#5B6D84] text-center text-xs font-normal mb-2">
                          {event.company}
                        </p>
                        <button
                          className="text-[#0000FF] text-center text-[0.625rem] font-normal hover:text-[#0056B3] transition-colors cursor-pointer bg-transparent border-none p-0"
                          onClick={() => window.open(event.link, "_blank")}
                        >
                          {event.link}
                        </button>
                      </div>
                    </div>
                    <div className="w-full relative z-50">
                      <div className="flex md:justify-center">
                        <div className="bg-[#031F42] py-2 text-white rounded-[0.375rem] md:w-[10.6875rem] w-[10.6875rem] text-center flex flex-col items-center justify-center">
                          <p className="text-[0.75rem] font-normal mb-1">
                            Event Happened{" "}
                            {event.before && event.after
                              ? "Between"
                              : event.before
                              ? "Before"
                              : "After"}
                          </p>
                          {event.before && event.after ? (
                            <>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowDownIcon />
                                {event.before}
                                <ArrowDownIcon />
                              </span>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowUpIcon />
                                {event.after}
                                <ArrowUpIcon />
                              </span>
                            </>
                          ) : event.before ? (
                            <>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowUpIcon />
                                {event.before}
                                <ArrowUpIcon />
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                                <ArrowDownIcon />
                                {event.after}
                                <ArrowDownIcon />
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </div>
          <div className="md:hidden">
            {timelineData?.map((event, index) => (
              <div className="space-y-16 pl-8 mb-4">
                <div className="flex md:justify-between items-center gap-5 md:w-1/2 ml-auto">
                  <div className="flex items-center gap-5">
                    <div className="flex items-center gap-4 relative z-50 ">
                      <div className="bg-[#031F42] border-2 border-[#fff] rounded-full h-[1.125rem] w-[1.125rem] ml-[-8px]"></div>
                      <h3 className="font-semibold text-primary text-[0.675rem] sm:text-[1rem]">
                        {event.year}
                      </h3>
                    </div>
                    <div className="flex items-center justify-center">
                      <span className="min-w-[2rem] md:min-w-[4.6875rem] h-[0.0625rem] bg-[#031F42]"></span>
                    </div>
                  </div>
                  <div className="bg-white rounded-[0.75rem] shadow-sm p-4 md:p-5 w-[23.875rem] text-center">
                    <p className="text-[#031F42] text-center text-[0.625rem] sm:text-[0.875rem] font-normal leading-relaxed mb-3">
                      {event.description}
                    </p>
                    <p className="text-[#5B6D84] text-center text-[0.625rem] sm:text-xs font-normal sm:mb-2">
                      {event.company}
                    </p>
                    <button
                      className="text-[#0000FF] text-center text-[0.625rem] font-normal hover:text-[#0056B3] transition-colors cursor-pointer bg-transparent border-none p-0"
                      onClick={() => window.open(event.link, "_blank")}
                    >
                      {event.link}
                    </button>
                  </div>
                </div>
                <div className="w-full relative z-50">
                  <div className="flex md:justify-start">
                    <div className="bg-[#031F42] py-2 text-white rounded-[0.375rem] md:w-[10.6875rem] w-[10.6875rem] text-center flex flex-col items-center justify-center">
                      <p className="text-[0.75rem] font-normal mb-1">
                        Event Happened{" "}
                        {event.before && event.after
                          ? "Between"
                          : event.before
                          ? "Before"
                          : "After"}
                      </p>

                      {event.before && event.after ? (
                        <>
                          <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                            <ArrowDownIcon />
                            {event.before}
                            <ArrowDownIcon />
                          </span>
                          <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                            <ArrowUpIcon />
                            {event.after}
                            <ArrowUpIcon />
                          </span>
                        </>
                      ) : event.before ? (
                        <>
                          <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                            <ArrowUpIcon />
                            {event.before}
                            <ArrowUpIcon />
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="flex items-center gap-2 text-[0.8125rem] font-semibold w-full justify-center">
                            <ArrowDownIcon />
                            {event.after}
                            <ArrowDownIcon />
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* <div className=" h-[3rem] rounded-b-[0.5rem]"></div> */}
      </div>
    </div>
  );
};

export default TimelineView;
