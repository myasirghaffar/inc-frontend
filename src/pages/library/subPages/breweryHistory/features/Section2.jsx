import React, { useState, useMemo } from 'react';

const eras = ['All Eras', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

const timelineData = [
  {
    count: '100',
    year: '1970',
    decade: '1970s',
    description: 'Fewer than 100 breweries in operation'
  },
  {
    count: '89',
    year: '1978',
    decade: '1970s',
    description: 'Brewery count hits a low of 89'
  },
  {
    count: '80',
    year: '1983',
    decade: '1980s',
    description: '51 brewing companies operate 80 breweries'
  },
  {
    count: '500',
    year: '1990',
    decade: '1990s',
    description: 'Approximately 500 breweries in operation'
  },
  {
    count: '1,000',
    year: '1996',
    decade: '1990s',
    description: 'The number of breweries surpasses 1,000'
  },
  {
    count: '1,460',
    year: '2006',
    decade: '2000s',
    description: 'Brewery count reaches 1,460'
  },
  {
    count: '1,600',
    year: '2009',
    decade: '2000s',
    description: 'The craft beer boom accelerates over 1,600'
  },
  {
    count: '1,800',
    year: '2010',
    decade: '2010s',
    description: 'Increased Amount 1,800 breweries'
  },
  {
    count: '4,847',
    year: '2015',
    decade: '2010s',
    description: 'Brewery count surpasses 4,000'
  },
  {
    count: '8,557',
    year: '2019',
    decade: '2010s',
    description: 'Brewery count skyrockets to 8,530'
  },
  {
    count: '9092',
    year: '2020',
    decade: '2020s',
    description: 'Over 9,000 breweries, despite COVID-19'
  },
  {
    count: '9,384',
    year: '2021',
    decade: '2020s',
    description: 'Brewery count reaches a record high of 9,247'
  },
  {
    count: '9,906',
    year: '2023',
    decade: '2020s',
    description: 'Brewery count is 9,838 in 2020s'
  },
  {
    count: '9,922',
    year: '2024',
    decade: '2020s',
    description: 'Brewery count increases to 9,922'
  }
];

const Section2 = () => {
  const [selectedEra, setSelectedEra] = useState('All Eras');
  
  // Filter timeline data based on selected era
  const filteredData = useMemo(() => {
    if (selectedEra === 'All Eras') {
      return timelineData;
    } else {
      return timelineData.filter(item => item.decade === selectedEra);
    }
  }, [selectedEra]);
  
  // Separate data for layout purposes
  const mainGridData = useMemo(() => {
    // If we have 4 or fewer items, they all go in the main grid
    if (filteredData.length <= 4) {
      return filteredData;
    }
    // If we have more than 4 items, take all but the last two
    const remainder = filteredData.length % 4;
    if (remainder === 0 || remainder === 1 || remainder === 2) {
      return filteredData.slice(0, filteredData.length - remainder);
    }
    // If remainder is 3, take all but the last 3
    return filteredData.slice(0, filteredData.length - 3);
  }, [filteredData]);
  
  const lastRowData = useMemo(() => {
    if (filteredData.length <= 4) {
      return [];
    }
    const remainder = filteredData.length % 4;
    if (remainder === 0) {
      return [];
    }
    return filteredData.slice(filteredData.length - remainder);
  }, [filteredData]);

  // Determine the grid columns class based on number of items
  const getGridColsClass = (itemCount) => {
    if (itemCount <= 1) return "grid-cols-1 md:grid-cols-1";
    if (itemCount === 2) return "grid-cols-1 md:grid-cols-2";
    if (itemCount === 3) return "grid-cols-1 md:grid-cols-3";
    return "grid-cols-1 md:grid-cols-4";
  };
  
  return (
    <section className="bg-[#F5F8FA] p-16 mb-10 my-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#031F42] text-center mb-4">Timeline View</h2>
      <p className="text-[#5B6D84] text-center max-w-3xl mx-auto mb-8">
        Track the Remarkable Growth of U.S. Breweries Through Decades of Innovation, Resilience, and the Rise of the Craft Beer Movement
      </p>
      
      {/* Era filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {eras.map(era => (
          <button
            key={era}
            onClick={() => setSelectedEra(era)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              selectedEra === era 
                ? 'bg-[#031F42] text-white' 
                : 'bg-transparent text-[#031F42] border border-gray-300 hover:bg-gray-100'
            }`}
          >
            {era}
          </button>
        ))}
      </div>
      
      {/* Timeline cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 my-24 max-w-6xl mx-auto gap-10 justify-items-center">
        {filteredData.length > 0 ? (
          <>
            {/* Main grid */}
            {mainGridData.length > 0 && (
              <div className={`col-span-full grid ${getGridColsClass(mainGridData.length)} gap-10 justify-items-center`}>
                {mainGridData.map((item, index) => (
                  <div key={index} className="bg-[#EAEAEAB0] rounded-lg p-8 flex flex-col items-center w-full">
                    <div className="text-[#031F42] font-bold text-2xl mb-3">{item.count}</div>
                    <div className="text-primary font-semibold text-sm px-2 py-1 rounded-full border border-primary mb-4">{item.year}</div>
                    <div className="text-[#5B6D84] text-center text-sm">{item.description}</div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Last row centered */}
            {lastRowData.length > 0 && (
              <div className="col-span-full flex flex-col md:flex-row justify-center gap-10">
                {lastRowData.map((item, index) => (
                  <div key={index} className="bg-[#EAEAEAB0] rounded-lg p-8 flex flex-col items-center w-full max-w-[250px] mx-auto">
                    <div className="text-[#031F42] font-bold text-2xl mb-3">{item.count}</div>
                    <div className="text-primary text-sm px-4 py-1 rounded-full border border-primary mb-4">{item.year}</div>
                    <div className="text-[#5B6D84] text-center text-sm">{item.description}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="col-span-full text-center py-10">
            <p className="text-lg text-[#5B6D84]">No brewery data available for this era.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Section2; 