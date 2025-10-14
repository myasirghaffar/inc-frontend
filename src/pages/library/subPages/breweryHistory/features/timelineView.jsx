import React, { useState, useMemo } from 'react';
import beerMugImage from '../../../../../assests/images/glass-red-beer 1.png';

const timelineData = [
  {
    year: '2019',
    description: 'Boston Beer and Dogfish Head Craft Brewery merge.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2018',
    description: 'For the first time in 16 years, the American IPA is not the most-entered Great American Beer Festival competition category. Entries in the Juicy/Hazy IPA category surpass it in the new category\'s first year as a competition style.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2018',
    description: '2018 marks a new milestone as the number of craft breweries operating in the U.S. reaches more than 7,000, according to the Brewers Association.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2018',
    description: 'Yuengling introduces its first new year-round brand in 17 years (Golden Pilsner).',
    company: 'History of Yuengling Brewing Company',
    link: 'Yuengling Brewing Company'
  },
  {
    year: '2017',
    description: 'The Brewers Association is part of a coalition that rallies together to lower excise taxes for breweries. With the reduced rate, breweries are able to reinvest in their businesses and employees. Currently, our excise tax is: 1-60,000 Barrels: $3.50/barrel 60,000-2 million Barrels: $16/barrel Over 2 million Barrels: $18/barrel Before 2017 it was $7 on first 60,000 barrels for brewers who produces less than 2 million barrels. $18 per barrel after the first 60,000 barrels.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2017',
    description: 'The Smithsonian launches the American Brewing History Initiative to collect and document brewing history to be included in the renovated Food History exhibit at the Museum of American History in Washington, DC.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2017',
    description: 'The Brewers Association, the Boulder-based trade group for U.S. craft breweries, introduces the Independent Craft Brewer Seal. The certification mark is launched to help beer lovers tell the difference between independent craft breweries and acquired breweries. The BA will later release a supporter seal for retailers, distributors, guilds, websites, beer lovers, and any organization that wants to show it supports small and independent craft breweries.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2017',
    description: 'Yuengling introduces new iconic "Eagle" packaging.',
    company: 'History of Yuengling Brewing Company',
    link: 'Yuengling Brewing Company'
  },
  {
    year: '2016',
    description: '2016 marks a new milestone as the number of craft breweries operating in the U.S. reaches more than 5,000, according to the Brewers Association.',
    company: 'U.S. Craft Beer History',
    link: 'CraftBeer.com'
  },
  {
    year: '2016',
    description: 'Molson Coors acquires the remaining shares of the Miller Coors joint venture from SABMiller and becomes the third largest brewer in the World.',
    company: 'History of Adolph Coors Company',
    link: 'Coors Brewing Company and Molson Coors'
  },
  {
    year: '2016',
    description: 'Molson Coors assumes 100% ownership of Miller Coors, creating its U.S. business unit.',
    company: 'History of Miller Brewing Company',
    link: 'Miller Brewing Company and SABMiller'
  }
];

const TimelineView = () => {
  // Flatten all events and sort by year (descending) then by order
  const allEvents = useMemo(() => {
    return timelineData.sort((a, b) => {
      if (a.year !== b.year) {
        return b.year - a.year; // Sort years descending
      }
      return 0;
    });
  }, []);

  // Get the latest year from the data
  const latestYear = useMemo(() => {
    return allEvents.length > 0 ? allEvents[0].year : '2019';
  }, [allEvents]);



  return (
    <div className="bg-[#EAEAEA3D] min-h-screen">
      {/* Left accent strip */}
      <div className="fixed left-0 top-0 w-1 h-full bg-[#F5E0D8] z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 ">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#031F42] mb-4">Timeline View</h2>
          <p className="text-[#5B6D84] max-w-3xl mx-auto">
            Track the Remarkable Growth of U.S. Breweries Through Decades of Innovation, Resilience, and the Rise of the Craft Beer Movement
          </p>
        </div>

        {/* Timeline Container */}


        <div className="relative max-w-6xl mx-auto pb-5 bg-[#EFEFEF] px-4 pt-8 rounded-t-[0.5rem]">
          {/* Central Timeline Line - Desktop */}
           <div className="w-full">
             <div className="flex md:justify-center">
               <div className="bg-[#031F42] text-white rounded-[0.375rem] md:h-[3.5rem] h-[2.5rem] md:w-[10.6875rem] w-[6.6875rem] text-center flex items-center justify-center">
                 {latestYear}
               </div>
             </div>
           </div>

          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#1A2B40]"></div>

          {/* Left Timeline Line - Mobile */}
          <div className="md:hidden absolute left-8 w-1 h-full bg-[#1A2B40]"></div>

          {/* Timeline Content */}
          <div className=" h-[3.125rem]"></div>
          <div className='hidden md:block'>
            {allEvents.map((event, index) => {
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
                        <span
                          className="text-[#0000FF] text-center text-[0.625rem] font-normal block"
                        >
                          {event.link}
                        </span>
                      </div>
                      <div className="flex items-end gap-5">
                        <div className="border-b-2 border-[#031F42] text-center min-w-[4.6875rem] flex items-center justify-center pb-3">
                          <img src={beerMugImage} alt="" />
                        </div>
                        <div className="flex items-center gap-4 relative z-50">
                          <h3 className='font-semibold text-primary text-[1rem]'>{event.year}</h3>
                          <div className='bg-[#031F42] border-2 border-[#fff] rounded-full h-[1.125rem] w-[1.125rem] mr-[-9px]'></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              }
              else {
                return (
                  <div className="space-y-16">
                    <div className="flex justify-between items-center gap-5 w-1/2 ml-auto">
                      <div className="flex items-end gap-5">
                        <div className="flex items-center gap-4 relative z-50 ">
                          <div className='bg-[#031F42] border-2 border-[#fff] rounded-full h-[1.125rem] w-[1.125rem] ml-[-9px]'></div>
                          <h3 className='font-semibold text-primary text-[1rem]'>{event.year}</h3>
                        </div>
                        <div className="border-b-2 border-[#031F42] text-center min-w-[4.6875rem] flex items-center justify-center pb-3">
                          <img src={beerMugImage} alt="" />
                        </div>
                      </div>
                      <div className="bg-white rounded-[0.75rem] shadow-sm p-4 md:p-5 w-[23.875rem] text-center">
                        <p className="text-[#031F42] text-center text-[0.875rem] font-normal leading-relaxed mb-3">
                          {event.description}
                        </p>
                        <p className="text-[#5B6D84] text-center text-xs font-normal mb-2">
                          {event.company}
                        </p>
                        <span
                          className="text-[#0000FF] text-center text-[0.625rem] font-normal block"
                        >
                          {event.link}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              }
            })}
          </div>
          <div className='md:hidden'>
            {allEvents.map((event, index) => (
              <div className="space-y-16 pl-8 mb-4">
              <div className="flex md:justify-between items-center gap-5 md:w-1/2 ml-auto">
                <div className="flex items-end gap-5">
                  <div className="flex items-center gap-4 relative z-50 ">
                    <div className='bg-[#031F42] border-2 border-[#fff] rounded-full h-[1.125rem] w-[1.125rem] ml-[-8px]'></div>
                    <h3 className='font-semibold text-primary text-[0.675rem] sm:text-[1rem]'>{event.year}</h3>
                  </div>
                  <div className="border-b-2 border-[#031F42] text-center min-w-[2rem] md:min-w-[4.6875rem] flex items-center justify-center pb-3">
                    <img src={beerMugImage} alt="" className='w-5 sm:w-auto ' />
                  </div>
                </div>
                <div className="bg-white rounded-[0.75rem] shadow-sm p-4 md:p-5 w-[23.875rem] text-center">
                  <p className="text-[#031F42] text-center text-[0.625rem] sm:text-[0.875rem] font-normal leading-relaxed mb-3">
                    {event.description}
                  </p>
                  <p className="text-[#5B6D84] text-center text-[0.625rem] sm:text-xs font-normal sm:mb-2">
                    {event.company}
                  </p>
                  <span
                    className="text-[#0000FF] text-center text-[0.625rem] font-normal block"
                  >
                    {event.link}
                  </span>
                </div>
              </div>
            </div>
            ))}
          </div>


        </div>
        <div className=" h-[8rem] bg-[#EFEFEF] rounded-b-[0.5rem]"></div>

      </div>
    </div>
  );
};

export default TimelineView; 