import React from "react";
import Banner from "../../components/banner";
// import WhyChooseInc from './features/whyInc';
import Tiers from "./features/Tiers";
import BookDemo from "./features/bookDemo";

const PricePlans = () => {
  return (
    <div>
      <Banner
        tagLine={`Pricing Plan`}
        title={`Discover Your Path to Beer Industry Excellence`}
        pageName={`Pricing Plan`}
      />
      <Tiers />
      <BookDemo />
      {/* <WhyChooseInc /> */}
    </div>
  );
};

export default PricePlans;
