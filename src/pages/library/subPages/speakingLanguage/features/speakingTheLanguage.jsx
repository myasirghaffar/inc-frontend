import React from 'react';
import { IoTrendingUp } from 'react-icons/io5';

const cardData = [
  {
    title: 'Enhanced Collaboration',
    description: 'Improved communication among industry stakeholders through shared terminology understanding.',
  },
  {
    title: 'Industry Insights',
    description: 'Better comprehension of technical terms, product specifications, and market trends.',
  },
  {
    title: 'Professional Credibility',
    description: 'Build expertise and reputation within the dynamic beer industry ecosystem.',
  },
  {
    title: 'Career Opportunities',
    description: 'Open doors to new opportunities through enhanced industry knowledge and communication skills.',
  },
];

const SpeakingTheLanguage = () => (
  <div className='flex flex-col items-center justify-center bg-white'>
  <div className="py-16 px-4 max-w-6xl mx-auto">
    <h1 className="text-3xl md:text-[40px] font-semibold text-primary mb-8">Speaking the Language</h1>
    <p className="text-primary font-base text-lg mb-8 max-w-3xl">
      Master the comprehensive terminology of the beer industry to excel in communication, collaboration, and professional growth.
    </p>
    <p className="text-[#5B6D84] text-sm mb-8">
      Master the terminology and jargon of the beer industry. This section is your guide to understanding the language of brewing, from technical terms to cultural expressions, ensuring you can communicate with confidence and expertise. Moreover, it fosters a strong sense of credibility and expertise, significantly enhancing one’s professional reputation and trustworthiness. This, in turn, opens the door to valuable career opportunities, partnerships, and advancements within the dynamic, competitive, and ever-evolving beer industry.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      {cardData.map((card, idx) => (
        <div
          key={idx}
          className="border border-primary rounded-xl bg-white p-4 flex flex-col items-start shadow-sm hover:shadow-md transition-shadow min-h-[220px]"
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary mb-6">
            <IoTrendingUp className='text-white' />
          </div>
          <h3 className="font-semibold text-primary text-lg mb-2">{card.title}</h3>
          <p className="text-secondary text-md font-normal">{card.description}</p>
        </div>
      ))}
    </div>
  </div>
  </div>
);

export default SpeakingTheLanguage;
