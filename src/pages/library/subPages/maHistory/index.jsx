import React from "react";
import Banner from "../../../../components/banner";
import Mergers from "./features/Mergers";

const MAHistoryPage = () => {
  return (
    <div>
      <Banner
        tagLine={`Library`}
        title={`How Mergers Reshaped the Beer Landscape`}
        pageName={`M&A History`}
      />
      <Mergers />
    </div>
  );
};

export default MAHistoryPage;
