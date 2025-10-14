import React from "react";
import { assessments } from "../../../utils/data";
import TitleWithUnderline from "../../../components/TitleWithUnderline";



const MyPastAssessments = () => {
    return (
        <div className="min-h-screen bg-primary text-white flex flex-col items-center py-20 px-4">
            {/* Header Section */}
            <div className="text-center">
                <TitleWithUnderline title={`Gamification`} />
                <h1 className="text-4xl font-semibold my-6">My Past Assessments</h1>
                <p className="mt-2 text-sm font-normal  max-w-xl">
                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero aliquam faucibus neque.
                </p>
            </div>

            {/* Table Section */}
            <div className="mt-8 w-full max-w-5xl gami_card p-8 overflow-x-auto rounded-lg shadow-lg">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="text-gray-300 border-b border-gray-600">
                            <th className="p-3 text-2xl font-semibold">Date</th>
                            <th className="p-3 text-2xl font-semibold text-center">Assessment Name</th>
                            <th className="p-3 text-2xl font-semibold">Score</th>
                            <th className="p-3 text-2xl font-semibold">Status</th>
                            <th className="p-3 text-2xl font-semibold"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {assessments.map((assessment) => (
                            <tr key={assessment.id} className="border-b border-gray-700">
                                <td className="p-3 text-base font-normal">{assessment.date}</td>
                                <td className="p-3 text-base font-normal text-center">{assessment.name}</td>
                                <td className="p-3 text-base font-normal">{assessment.score}</td>
                                <td className="p-3 text-base font-normal flex items-center">
                                    <span className="mr-3">{assessment.status}</span>

                                </td>
                                <td className="p-3 text-base font-normal text-center" >
                                    {assessment.status === "Completed" ? (
                                        <button className="bg-[#153859] px-4 py-1 rounded-md button_shadow text-white text-sm">Done</button>
                                    ) : (
                                        <button className="bg-[#153859] px-4 py-1 rounded-md button_shadow text-white text-sm">Resume</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyPastAssessments;
