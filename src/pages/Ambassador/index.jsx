import React from "react";
import Banner from "../../components/banner";
import BeerProgram from "./features/beerProgram";
import ProgramGoals from "./features/programGoals";
import WhoCanAmb from "./features/whoCanAmb";
import ProgramBenefits from "./features/programBenefits";
import IndustryCareer from "./features/industryCareer";
import BecomeAnAmb from "./features/becomeAnAmb";

const Ambassador = () => (
  <div>
    <Banner
      tagLine={`Ambassadors Program`}
      title={`Become an Industry Ambassador and Make an Impact`}
      pageName={`Ambassador's Program`}
    />
    <BeerProgram />
    <ProgramGoals />
    <WhoCanAmb />
    <ProgramBenefits />
    <IndustryCareer />
    <BecomeAnAmb />
  </div>
);

export default Ambassador;
