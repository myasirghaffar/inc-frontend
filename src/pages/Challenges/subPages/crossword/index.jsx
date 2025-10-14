import React from 'react';
import Banner from '../../../../components/banner';
import TitleWithUnderline from '../../../../components/TitleWithUnderline';
import GameMain from './features/GameMain';

const CrosswordPage = () => {
    return (
        <div>
            <Banner tagLine={`Crossword Puzzle Game`} title={`The Ultimate Beer Industry Crossword Experience`} pageName={`Crossword Puzzle Game`} />
            <div className="py-10 px-2 md:px-4">
                <div className="container mx-auto">
                    <div className="text-center">
                        {/* <TitleWithUnderline
                            title={"Crossword Puzzle Game"}
                            align="center"
                            style={{ fontSize: "2rem" }}
                        /> */}
                    </div>
                </div>
               
            </div>
            <GameMain />
        </div>
    );
};

export default CrosswordPage;
