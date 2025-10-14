import React from 'react';
import ProhibitionHeader from './features/ProhibitionHeader';
import ProhibitionTimeline from './features/ProhibitionTimeline';
import ProhibitionImpact from './features/ProhibitionImpact';
import Banner from '../../../../components/banner';

const ProhibitionPage = () => {
  return (
    <div>
      <Banner tagLine={`Prohibition`} title={`Surviving Prohibition — The Industry’s Turning Point`} pageName={`Prohibition`} />
      <ProhibitionHeader />
      <ProhibitionTimeline />
      <ProhibitionImpact />
    </div>
  );
};

export default ProhibitionPage;
