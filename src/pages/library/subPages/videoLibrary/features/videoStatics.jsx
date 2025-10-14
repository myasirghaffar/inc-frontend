import React from 'react';

const statsData = [
  {
    id: 1,
    value: '40+',
    label: 'Total Videos'
  },
  {
    id: 2,
    value: '25',
    label: 'Hours Content'
  },
  {
    id: 3,
    value: '8',
    label: 'Series'
  },
  {
    id: 4,
    value: '5',
    label: 'PBS Specials'
  }
];

const VideoStatics = () => {
  return (
    <section className="bg-[#EAEAEA3D] py-16">
      <div className="rounded-lg my-12 overflow-hidden max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center">
          {/* Left Column */}
          <div className="md:w-1/2 md:pr-16 mb-8 md:mb-0 ml-12 sm:ml-0 px-4">
            <h2 className="text-3xl md:text-[32px] font-semibold mb-4 text-primary">Video Collection Statistics</h2>
            <p className="text-secondary text-lg max-w-md">
              Explore a wide range of curated videos, featuring hours of 
              engaging content, multiple educational series.
            </p>
          </div>
          
          {/* Right Column - Stats Grid */}
          <div className="md:w-1/2 px-4">
            <div className="grid grid-cols-2 gap-1">
              {statsData.map((stat) => (
                <div key={stat.id} className="text-center bg-white p-6 flex flex-col items-center group text-center transition hover:cursor-pointer mb-4">
                  <p className="text-4xl md:text-[32px] font-semibold text-primary mb-1">{stat.value}</p>
                  <p className="text-secondary text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoStatics;
