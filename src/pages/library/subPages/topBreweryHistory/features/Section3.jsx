import React from 'react';
import mapimage from '../../../../../assests/images/mapimage.png';

const topBreweries = [
  { id: 1, rank: 1, company: 'D.G. Yuengling and Son Inc', city: 'Pottsville', state: 'PA' },
  { id: 2, rank: 2, company: 'Boston Beer Co', city: 'Boston', state: 'MA' },
  { id: 3, rank: 3, company: 'Sierra Nevada Brewing Co', city: 'Chico', state: 'CA' },
  { id: 4, rank: 4, company: 'Tilray Beer Brands', city: 'New York', state: 'NY' },
  { id: 5, rank: 5, company: 'Duvel Moortgat USA', city: 'Cooperstown', state: 'NY' },
  { id: 6, rank: 6, company: 'Gambrinus', city: 'Shiner', state: 'TX' },
  { id: 7, rank: 7, company: 'Matt Brewing Co', city: 'Utica', state: 'NY' },
  { id: 8, rank: 8, company: 'Athletic Brewing Company', city: 'Milford', state: 'CT' },
  { id: 9, rank: 9, company: 'Brooklyn Brewery', city: 'Brooklyn', state: 'NY' },
  { id: 10, rank: 10, company: 'Monster Brewing', city: 'Longmont', state: 'CO' },
  { id: 11, rank: 11, company: 'Deschutes Brewery', city: 'Bend', state: 'OR' },
  { id: 12, rank: 12, company: 'New Glarus Brewing Co', city: 'New Glarus', state: 'WI' },
  { id: 13, rank: 13, company: 'Sierra Nevada Brewing Co', city: 'Chico', state: 'CA' },
  { id: 14, rank: 14, company: 'Tilray Beer Brands', city: 'New York', state: 'NY' },
  { id: 15, rank: 15, company: 'Duvel Moortgat USA', city: 'Cooperstown', state: 'NY' },
  { id: 16, rank: 16, company: 'Gambrinus', city: 'Shiner', state: 'TX' },
  { id: 17, rank: 17, company: 'Matt Brewing Co', city: 'Utica', state: 'NY' },
  { id: 18, rank: 18, company: 'Athletic Brewing Company', city: 'Milford', state: 'CT' },
  { id: 19, rank: 19, company: 'Brooklyn Brewery', city: 'Brooklyn', state: 'NY' },
  { id: 20, rank: 20, company: 'Monster Brewing', city: 'Longmont', state: 'CO' },
  { id: 21, rank: 21, company: 'Deschutes Brewery', city: 'Bend', state: 'OR' },
  { id: 22, rank: 22, company: 'New Glarus Brewing Co', city: 'New Glarus', state: 'WI' },
  { id: 23, rank: 23, company: 'Sierra Nevada Brewing Co', city: 'Chico', state: 'CA' },
  { id: 24, rank: 24, company: 'Tilray Beer Brands', city: 'New York', state: 'NY' },
  { id: 25, rank: 25, company: 'Duvel Moortgat USA', city: 'Cooperstown', state: 'NY' },
  { id: 26, rank: 26, company: 'Gambrinus', city: 'Shiner', state: 'TX' },
  { id: 27, rank: 27, company: 'Matt Brewing Co', city: 'Utica', state: 'NY' },
  { id: 28, rank: 28, company: 'Athletic Brewing Company', city: 'Milford', state: 'CT' },
  { id: 29, rank: 29, company: 'Brooklyn Brewery', city: 'Brooklyn', state: 'NY' },
  { id: 30, rank: 30, company: 'Monster Brewing', city: 'Longmont', state: 'CO' },
  { id: 31, rank: 31, company: 'Deschutes Brewery', city: 'Bend', state: 'OR' },
  { id: 32, rank: 32, company: 'New Glarus Brewing Co', city: 'New Glarus', state: 'WI' },
  { id: 33, rank: 33, company: 'Sierra Nevada Brewing Co', city: 'Chico', state: 'CA' },
  { id: 34, rank: 34, company: 'Tilray Beer Brands', city: 'New York', state: 'NY' },
  { id: 35, rank: 35, company: 'Duvel Moortgat USA', city: 'Cooperstown', state: 'NY' },
  { id: 36, rank: 36, company: 'Gambrinus', city: 'Shiner', state: 'TX' },
  { id: 37, rank: 37, company: 'Matt Brewing Co', city: 'Utica', state: 'NY' },
  { id: 38, rank: 38, company: 'Athletic Brewing Company', city: 'Milford', state: 'CT' },
  { id: 39, rank: 39, company: 'Brooklyn Brewery', city: 'Brooklyn', state: 'NY' },
  { id: 40, rank: 40, company: 'Monster Brewing', city: 'Longmont', state: 'CO' },
  { id: 41, rank: 41, company: 'Deschutes Brewery', city: 'Bend', state: 'OR' },
  { id: 42, rank: 42, company: 'New Glarus Brewing Co', city: 'New Glarus', state: 'WI' },
  { id: 43, rank: 43, company: 'Sierra Nevada Brewing Co', city: 'Chico', state: 'CA' },
  { id: 44, rank: 44, company: 'Tilray Beer Brands', city: 'New York', state: 'NY' },
  { id: 45, rank: 45, company: 'Duvel Moortgat USA', city: 'Cooperstown', state: 'NY' },
  { id: 46, rank: 46, company: 'Gambrinus', city: 'Shiner', state: 'TX' },
  { id: 47, rank: 47, company: 'Matt Brewing Co', city: 'Utica', state: 'NY' },
  { id: 48, rank: 48, company: 'Athletic Brewing Company', city: 'Milford', state: 'CT' },
  { id: 49, rank: 49, company: 'Brooklyn Brewery', city: 'Brooklyn', state: 'NY' },
  { id: 50, rank: 50, company: 'Monster Brewing', city: 'Longmont', state: 'CO' },
];

const Section3 = () => (
  <>
    <section className="bg-white rounded-xl p-8 mb-10 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:gap-10 gap-4 mb-8 mt-10">

        <div className="md:w-1/2">
          <div >
            <h2 className='md:text-[2.5rem] leading-[3.125rem] md:mb-[2.125rem] mb-2 text-[1.5rem] font-semibold text-[#031F42]'>Exploring the Top U.S. Brewing Companies of 2024</h2>
            <p className='text-[#5B6D84] text-base leading-7 font-normal md:text-sm'>From community-rooted craft breweries to multinational corporations, this list highlights the diversity and scale of beer production in America. These rankings showcase leaders who balance tradition, creativity, and market influence in shaping the future of beer.</p>
          </div>
        </div>
        <div className="md:w-1/2">
          <div className="w-full h-[330px]  border border-[#031F4250] bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={mapimage}
              alt="Brewery Map"
              className="w-full h-full object-cover"
            />
          </div>
        </div>


      </div>
    </section>

    <div className="bg-[#EAEAEA3D] pt-[100px] pb-[50px] px-5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 mb-8  justify-between">

          <h2 className="md:text-[2rem] text-[1.5rem] font-bold text-[#031F42] leading-12 mb-2 text-center">Top 50 Craft Breweries in the U.S. - 2024</h2>
          <div onClick={() => console.log("Top 50 Companies")} className="bg-[#031F42] text-white cursor-pointer rounded-[0.375rem] h-[3.5rem] px-6 text-center flex items-center justify-center gap-3">

            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 10.5H14M10 12.5H13M2.5 3H12.5V5L8.864 9.5V14L6.136 13V9.5L2.5 5V3Z" stroke="white" stroke-linejoin="round" />
            </svg>

            Top 50 Companies
          </div>
        </div>

        <div className="overflow-x-auto  overflow-hidden">
          <table className="min-w-full bg-white shadow-lg">
            <thead>
              <tr className="bg-[#0A2342] text-white">
                <th className="px-6 py-4 md:text-[1.5rem] text-[1rem] font-semibold tracking-wider text-center">Rank</th>
                <th className="px-6 py-4 md:text-[1.5rem] text-[1rem] font-semibold tracking-wider text-center">Company</th>
                <th className="px-6 py-4 md:text-[1.5rem] text-[1rem] font-semibold tracking-wider text-center">City</th>
                <th className="px-6 py-4 md:text-[1.5rem] text-[1rem] font-semibold tracking-wider text-center">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDDDDD]">
              {topBreweries.map((brewery, index) => (
                <tr 
                  key={brewery.id} 
                  className={`${
                    index % 2 === 0 
                      ? 'bg-[#fff]' 
                      : 'bg-[#031F420D]'
                  } hover:bg-gray-50 transition-colors duration-200`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-[0.8rem] sm:text-[1.25rem] font-medium text-[#031F42] text-center">
                    {brewery.rank}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-[0.8rem] sm:text-[1.25rem] text-[#031F42] text-center">
                    {brewery.company}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-[0.8rem] sm:text-[1.25rem] text-[#031F42] text-center">
                    {brewery.city}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-[0.8rem] sm:text-[1.25rem] text-[#031F42] text-center">
                    {brewery.state}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
);

export default Section3; 