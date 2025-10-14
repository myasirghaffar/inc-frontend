import React, { useEffect, useState } from 'react'
import Banner from '../../components/banner'
import { vacationOptions } from '../../utils/data'
import { useGetSingleDiagnosticsQuery } from '../../services/Api';
import { useParams } from 'react-router-dom';
import Spiner from '../../components/spinner';
import { toast } from 'react-toastify';

const StartQuiz = () => {
    const { id } = useParams();
    const { data, isLoading, error } = useGetSingleDiagnosticsQuery(id, {
        skip: !id, // Skip the query if ID is not present
    });
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const questions = data?.questions;

    const handleAnswerClick = (selectedOption) => {
        const newAnswer = {
            questionId: questions[currentIndex]._id,
            selectedOption: selectedOption,
        };

        setAnswers([...answers, newAnswer]);

        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(currentIndex + 1);
        } else {
            toast.success('Quiz Completed')
            setCurrentIndex(questions?.length + 1);
        }
    };

    console.log("data in data", data);
    return (
        <div>
            <Banner tagLine={`Assessments`} title={`Start Assessments`} pageName={`Gamification`} />
            <div className="bg-[#031f42]">
                {isLoading ?
                    <div className="relative h-[70vh]">
                        <Spiner />
                    </div>
                    :
                    <>
                        <div className={`h-auto flex items-center justify-center py-20  start_quiz_bg`}>
                            <div className="gami_card px-6 pt-6 pb-24 rounded-2xl w-[1000px]">
                                <div className="mx-auto max-w-[700px]">
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-10 border  border-[#FFFFFF8F] md:pl-20 pl-12 p-5 rounded-full relative">
                                        <div className="md:w-16 w-8 md:h-16 h-8 flex items-center justify-center absolute left-[-15px] top-1/2 translate-y-[-50%] md:text-lg text-xs bg-white text-black font-bold rounded-full">
                                            1
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <h2 className="text-white font-bold md:text-2xl text-base">
                                                {data?.type}
                                                {/* Crip it and Rip it!!! */}
                                            </h2>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button className="bg-[#031F42] text-white md:px-6 px-2 md:py-2 py-1 rounded-lg md:text-lg text-xs font-semibold">
                                                3 - Iron
                                            </button>
                                            <button className="bg-[#031F42] text-white md:px-6 px-2 md:py-2 py-1 rounded-lg md:text-lg text-xs font-semibold">
                                                Normal Swing
                                            </button>
                                        </div>
                                    </div>
                                    {questions.length === 0 ? (
                                        <div className="w-full max-w-2xl bg-[#893F3C] p-6 rounded-lg shadow-lg text-center">
                                            <h2 className="text-xl font-semibold">No Questions Available</h2>
                                            {/* <p className="mt-2">Please add some questions to start the quiz.</p> */}
                                        </div>
                                    ) : currentIndex < questions.length ? (
                                        <>
                                            <div className="bg-[#FFFFFFB2] p-6 relative rounded-lg text-center text-gray-900 font-semibold mb-16">
                                                <p className='text-primary md:text-2xl text-base font-semibold pb-8' >
                                                    {questions[currentIndex]?.questionText}
                                                    {/* All Permanent Full Time Crown Employees Who Have Completed Five
                                                    Years Of Service With The Company Earn: */}
                                                </p>
                                                <div className="flex justify-center my-4 absolute bottom-[-40px] left-[50%] translate-x-[-50%] ">
                                                    <div className="w-12 h-12 flex items-center justify-center bg-primary text-white  font-bold md:text-lg text-sm rounded-full border-4 border-[#FFFFFF]">
                                                        {currentIndex + 1}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {questions[currentIndex]?.options?.map((option) => (
                                                    <button
                                                        key={option}
                                                        onClick={() => handleAnswerClick(option)}
                                                        id={`vacation-${option}`}
                                                        className="bg-primary border border-white text-lg sm:text-xl md:text-2xl text-white px-4 py-3 rounded-lg font-semibold"
                                                    >
                                                        {option}
                                                    </button>
                                                ))}
                                            </div>

                                        </>

                                    ) : (
                                        <div className="w-full max-w-2xl bg-gray-800 p-6 rounded-lg shadow-lg">
                                            <h2 className="text-2xl font-semibold text-center text-white">Quiz Completed!</h2>
                                            {/* <ul className="mt-4">
                                                {answers.map((item, index) => (
                                                    <li key={index} className="mb-2 text-gray-300">
                                                        <strong>Question ID:</strong> {item.questionId} <br />
                                                        <strong>Your Answer:</strong> <span className="text-blue-400">{item.selectedOption}</span>
                                                    </li>
                                                ))}
                                            </ul> */}
                                        </div>
                                    )}
                                    {/* Question */}
                                    {/* <div className="bg-[#FFFFFFB2] p-6 relative rounded-lg text-center text-gray-900 font-semibold mb-16">
                                        <p className='text-primary md:text-2xl text-base font-semibold pb-8' >
                                            All Permanent Full Time Crown Employees Who Have Completed Five
                                            Years Of Service With The Company Earn:
                                        </p>
                                        <div className="flex justify-center my-4 absolute bottom-[-40px] left-[50%] translate-x-[-50%] ">
                                            <div className="w-12 h-12 flex items-center justify-center bg-primary text-white  font-bold md:text-lg text-sm rounded-full border-4 border-[#FFFFFF]">
                                                6
                                            </div>
                                        </div>
                                    </div>

                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {vacationOptions.map((option) => (
                                            <button
                                                key={option.id}
                                                id={`vacation-${option.id}`}
                                                className="bg-primary border border-white text-lg sm:text-xl md:text-2xl text-white px-4 py-3 rounded-lg font-semibold"
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </>
                }

            </div>
        </div>
    )
}

export default StartQuiz
