import React from "react";
import Banner from "../../../../components/banner";
import TitleWithUnderline from "../../../../components/TitleWithUnderline";
import GameMain from "./features/GameMain";

const MatchingRankingGamePage = () => {
  return (
    <div>
      <Banner
        tagLine={`Matching & Ranking Game`}
        title={`The Ultimate Beer Ranking & Matching Challenge`}
        pageName={`Matching & Ranking Game`}
      />
      <div className="py-10 px-2 md:px-4">
        <GameMain />
      </div>
    </div>
  );
};

export default MatchingRankingGamePage;
