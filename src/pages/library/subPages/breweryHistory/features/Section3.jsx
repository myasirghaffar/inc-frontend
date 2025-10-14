import React from 'react';
import mapimage from '../../../../../assests/images/mapimage.png';
import { useNavigate } from 'react-router-dom';

const topBreweries = [
  { id: 1, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 2, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 3, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 4, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 5, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 6, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 7, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 8, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 9, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
  { id: 10, name: 'D.G. Yuengling and Son Inc', location: 'Brewing' },
];

const Section3 = () => {
  const navigate = useNavigate();
  return (
  <section className="bg-white rounded-xl p-8 mb-10 max-w-6xl mx-auto">
    <h2 className="text-[32px] font-bold text-[#031F42] leading-12 mb-2 text-center">Top 50 Craft Breweries in the U.S. - 2024</h2>
    <p className="text-[#5B6D84] text-center leading-8 mb-8 max-w-3xl mx-auto">
      Discover the leading craft breweries shaping America's beer scene in 2024,<br />
      recognized for innovation, quality, and community impact.
    </p>

    <div className="flex flex-col md:flex-row gap-4 mb-8">
      {/* Map */}
      <div className="md:w-3.5/5">
        <div className="w-full h-[458px] w-[700px] border border-[#031F4250] bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={mapimage}
            alt="Brewery Map"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Selected Brewery */}
      <div className="md:w-2/5">
        <div className="bg-white border border-[#031F4250] overflow-hidden rounded-lg h-[458px] flex flex-col">
          <div className="bg-white py-3 border-b border-[#031F4250]">
            <h3 className="text-center font-semibold text-[#031F42] text-[22px]">Selected Brewery</h3>
            <div className="bg-[#031F42] text-white text-xs rounded-full py-1 px-3 mx-auto w-fit mt-1">40th</div>
          </div>

          <div className="p-4 flex-grow flex flex-col">
            <div className="mb-12">
              <h4 className="font-normal text-primary text-[18px]">Shipyard Brewing Co</h4>
              <p className="text-xs text-secondary">Shipyard Brewing Co</p>
            </div>

            <div className="border-2 border-dashed border-[#031F4250] rounded-lg p-4 mb-8 flex-grow flex items-center justify-center bg-[#031F420D] gap-4">
              <div className="text-center flex flex-col gap-2">
                <div className="font-normal text-primary text-[18px]">Shipyard</div>
                <div className="text-[10px] text-secondary ">Brewing Logo</div>
              </div>
            </div>
          </div>

          <div className="text-xs text-[#5B6D84] border-t border-[#031F4250] py-4 text-center pt-6 pb-12">
            Ranked #45 in the top 50 craft breweries of 2024
          </div>
        </div>
      </div>
    </div>

    {/* Top 10 Breweries */}
    <div className="bg-white border border-[#031F4250] rounded-lg p-6">
      <h3 className="font-semibold text-[22px] text-primary mb-4">Top 10 Breweries</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {topBreweries.map((brewery) => (
          <div key={brewery.id} className="flex items-center gap-3 border border-[#031F4250] rounded-lg">
            <div className="bg-primary text-white rounded-lg w-16 h-16 flex items-center justify-center font-normal text-2xl">
              #{brewery.id}
            </div>
            <div className="grid grid-cols-1 gap-2">
              <div className="text-sm font-medium text-[#031F42]">{brewery.name}</div>
              <div className="text-xs text-secondary">{brewery.location}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="flex justify-center mt-10">
      <div onClick={() => navigate("/library/top-brewery-history")} className="bg-[#031F42] text-white cursor-pointer rounded-[0.375rem] h-[3.5rem] w-[10.6875rem] text-center flex items-center justify-center">
        Explore More
      </div>
    </div>
  </section>
    );
};

export default Section3; 