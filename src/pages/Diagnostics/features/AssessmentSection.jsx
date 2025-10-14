import { past_assessment, recomendation, signature } from "../../../assests/icons/icons";
import { cross, shapeleft } from "../../../assests/images/images";
import AssessmentCard from "../../../components/AssessmentCard";
import TitleWithUnderline from "../../../components/TitleWithUnderline";



const AssessmentSection = () => {
    return (
        <div className="px-4 bg-[#F9F9F9] py-12 text-center relative">
            <div className="absolute top-0 z-0 left-0">
                <img src={shapeleft} alt="" />
            </div>
            <div className="absolute bottom-10 right-20 text-gray-700">
                <img src={cross} className="w-8 h-8" />
            </div>
            <div className="container mx-auto sticky z-10">
                <TitleWithUnderline title={`Assessments`} />
                <h2 className="text-4xl font-semibold text-primary mt-6">Our Assessments</h2>
                <p className="text-sm text-secondary font-normal my-5">
                    Take assessments to track your knowledge, review past results, and get personalized learning paths.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mt-8 max-w-[1200px] mx-auto">
                    <AssessmentCard
                        icon={signature}
                        title="Start Assessment"
                        description="Test your knowledge with a comprehensive assessment."
                        buttonText="Start Assessment"
                        link={`/gamification`}
                    />
                    <AssessmentCard
                        icon={past_assessment}
                        title="Past Assessment"
                        description="Review past results to identify areas for improvement."
                        buttonText="View History"
                        link={'/past-assessment'}
                    />
                    <AssessmentCard
                        icon={recomendation}
                        title="Recommendations"
                        description="Get personalized learning paths based on results."
                        buttonText="View Recr"
                        link={'/recomendation'}
                    />
                </div>
            </div>

        </div>
    );
};

export default AssessmentSection;
