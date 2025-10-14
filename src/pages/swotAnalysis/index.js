import React from 'react';
import SWOTAnalysis from './features/SWOTAnalysis';
import Banner from '../../components/banner.jsx';

const SWOTAnalysisPage = () => {
  return (
  <>
  <Banner tagLine={`SWOT Analysis`} title={`Complete SWOT Breakdown of the U.S. Beer Industry`} pageName={`SWOT Analysis`} />
  <SWOTAnalysis />
  </>
  );
};

export default SWOTAnalysisPage;
