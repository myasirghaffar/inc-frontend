import React from 'react';
import { buildingIcon } from '../../../../../assests/icons/icons';

const timelineEvents = [
  {
    id: '19',
    year: '1919',
    title: '18th Amendment Ratified',
    description: 'Prohibition becomes law nationwide'
  },
  {
    id: '20',
    year: '1920',
    title: 'Volstead Act',
    description: 'Enforcement legislation takes effect'
  },
  {
    id: '25',
    year: '1925',
    title: 'Speakeasy Peak',
    description: 'Underground drinking establishments flourish'
  },
  {
    id: '29',
    year: '1929',
    title: 'Stock Market Crash',
    description: 'Economic pressure builds for repeal'
  },
  {
    id: '33',
    year: '1933',
    title: '18th Amendment Repealed',
    description: 'Prohibition ends'
  },
  {
    id: '34',
    year: '1934',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '35',
    year: '1935',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },  
  {
    id: '37',
    year: '1937',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '36',
    year: '1936',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '38',
    year: '1938',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '39',
    year: '1939',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '40',
    year: '1940',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '41',
    year: '1941',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
  {
    id: '42',
    year: '1942',
    title: '21st Amendment Ratified',
    description: 'Prohibition ends'
  },
];

const ProhibitionTimeline = () => {
  return (
    <section className="bg-[#EAEAEA3D] p-8 md:p-16">
      <div className='bg-white rounded-lg pb-8 my-8 overflow-hidden border border-[#031F4220] max-w-6xl mx-auto'>
      <div className="bg-[#031F42] text-white p-4 mb-4 flex items-center gap-3">
        <div className="bg-[#D9D9D96B] rounded-full p-2 w-12 h-12 flex items-center justify-center">
          <img src={buildingIcon} alt="building" className='w-6 h-6 object-contain' />
        </div>
        <h2 className="font-semibold text-lg">Prohibition Timeline</h2>
      </div>
      
      <div className='max-h-[25rem] overflow-y-auto custom-scrollbar'>
        {timelineEvents.map(event => (
          <div key={event.id} className="pt-4 px-8">
            <div className="flex flex-col md:flex-row items-center border border-primary/50 rounded-lg p-4 gap-4">
              <div className="bg-[#031F42] text-white font-semibold rounded-full w-12 h-12 flex items-center justify-center text-lg">
                {event.id}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-primary text-lg">{event.title}</div>
                <div className="text-secondary text-sm">{event.description}</div>
              </div>
              <div className="bg-primary text-white font-normal text-lg rounded px-3 py-1">
                {event.year}
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default ProhibitionTimeline; 