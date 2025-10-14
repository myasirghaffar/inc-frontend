import React from 'react';

const ProhibitionImpact = () => {
  return (
    <section className="mb-8 p-8 md:p-16">
      <div className='bg-white rounded-lg my-8 overflow-hidden max-w-6xl mx-auto'>
      <h2 className="text-4xl md:text-[40px] font-semibold text-primary mb-6">How Prohibition Reshaped America's Beer Industry</h2>
      
      {/* Impact on Breweries */}
      <div className="bg-white rounded-lg p-6 mb-8 border border-l-4 border-[#031F42]">
        <h3 className="font-semibold text-primary text-2xl mb-4">Impact on Breweries</h3>
        <div className="text-sm text-secondary mb-6">
        How America's Beer Industry Was Transformed from 1920 to 1933
        </div>
        <ul className="list-disc pl-5 text-sm text-secondary space-y-2">
          <li>Many breweries closed permanently</li>
          <li>Survivors pivoted to non-alcoholic products</li>
          <li>Underground speakeasies flourished</li>
          <li>Recipe knowledge was nearly lost</li>
        </ul>
      </div>
      
      {/* The Repeal */}
      <div className="bg-white rounded-lg p-6 border border-l-4 border-[#031F42]">
        <h3 className="font-semibold text-primary text-2xl mb-4">The Repeal</h3>
        <div className="text-sm text-secondary mb-6">
        How the 21st Amendment Ended a National Experiment
        </div>
        <ul className="list-disc pl-5 text-sm text-secondary space-y-2">
          <li>The 21st Amendment was ratified in 1933.</li>
          <li>It officially repealed the 18th Amendment, ending Prohibition.</li>
          <li>This marked the only time in U.S. history that one constitutional amendment fully overturned another.</li>
          <li>The repeal restored the legal production and sale of alcohol, revitalizing the brewing industry.</li>
        </ul>
      </div>
      </div>
    </section>
  );
};

export default ProhibitionImpact; 