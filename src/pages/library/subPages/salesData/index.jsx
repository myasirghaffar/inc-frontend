import React from 'react';
import Banner from '../../../../components/banner';
import BeerSalesData from './features/beerSalesData';
import MarketData from './features/marketData';

const SalesDataPage = () => {
  return (
    <div>
      <Banner 
        tagLine={`Library`} 
        title={`Sales Trends That Drive Smarter Brewing Decisions`} 
        pageName={`Sales Data`} 
      />
      <BeerSalesData />
      <MarketData />
    </div>
  );
};

export default SalesDataPage;
