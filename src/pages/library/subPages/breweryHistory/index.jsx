import React from 'react';
import Section1 from './features/Section1';
import Section2 from './features/Section2';
import Section3 from './features/Section3';
import Banner from '../../../../components/banner';
import TimelineBoxView from "./features/timelineView"

const BreweryHistory = () => (
  <div>
    <Banner tagLine={`Brewery History`} title={`The Rise of Brewing — From Ritual to Revolution`} pageName={`Brewery History`} />
    <Section1 />
    {/* <Section2 /> */}
    <TimelineBoxView />
    <Section3 />
  </div>
);

export default BreweryHistory;
