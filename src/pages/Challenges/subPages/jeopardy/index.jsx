import React from 'react';
import Banner from '../../../../components/banner';
import TitleWithUnderline from '../../../../components/TitleWithUnderline';
import GameMain from './features/GameMain';

const JeopardyPage = () => {
    return (
        <div>
            <Banner tagLine={`Jeopardy Game`} title={`Discovering Industry Skills with Beer Jeopardy`} pageName={`Jeopardy Game`} />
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

export default JeopardyPage;
