import React from 'react';
import Banner from '../../../../components/banner';
import TitleWithUnderline from '../../../../components/TitleWithUnderline';
import GameMain from './features/GameMain';

const BeerTimelineChallengePage = () => {
    return (
        <div>
            <Banner tagLine={`Beer Timeline Challenge`} title={`Unfolding History in the Beer Timeline Challenge`} pageName={`Beer Timeline Challenge`} />
            <div className="py-10 px-2 md:px-4">
                <div className="container mx-auto">
                    <div className="text-center">
                        <TitleWithUnderline
                            title={"Game"}
                            align="center"
                            style={{ fontSize: "2rem" }}
                        />
                    </div>
                </div>
               
            </div>
            <GameMain />
        </div>
    );
};

export default BeerTimelineChallengePage;
