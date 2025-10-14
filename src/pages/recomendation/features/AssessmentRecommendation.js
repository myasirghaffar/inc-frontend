import React from "react";
import { recommendations } from "../../../utils/data";
import TitleWithUnderline from "../../../components/TitleWithUnderline";

import AssessmentCardGami from "../../../components/AssessmentCardGami";



const AssessmentRecommendation = () => {
    return (
        <div className=" bg-primary text-white flex flex-col items-center py-20 px-4">
            {/* Header Section */}
            <div className="text-center">
                <TitleWithUnderline title={`Gamification`} />
                <h1 className="text-4xl font-semibold my-6">Assessment Recommendation</h1>
                <p className="mt-2 text-sm font-normal  max-w-xl">
                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero aliquam faucibus neque. Adipiscing suspendisse fames eu accumsan nisl.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 w-full container mx-auto">
                {recommendations.map((rec) => (
                    <AssessmentCardGami recomention={true} key={rec.title} title={rec.title} icon={rec.icon} />
                ))}
            </div>
        </div>
    );
};

export default AssessmentRecommendation;
