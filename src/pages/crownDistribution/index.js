import React, { useEffect } from 'react'
import Banner from '../../components/banner'
import { quizAnswer, quizQuestions } from '../../utils/data'

const CrownDistribution = () => {

    return (
        <div>
            <Banner tagLine={`Gamification`} title={`Crown Distributers`} pageName={`Gamification`} />
            <div className="bg-[#031f42]">
                <div className={`h-auto flex items-center justify-center py-20  start_quiz_bg`}>
                    <div className="gami_card px-6 pt-6 pb-24 rounded-2xl w-[1000px]">
                        <div className="max-w-3xl mx-auto">
                            <h1 className="md:text-4xl text-2xl my-5 font-semibold text-center text-white ">
                                Crown Distributers Driving Range Quiz
                            </h1>
                            <p className="text-center md:text-base text-sm font-normal text-white mt-2">
                                Lorem ipsum dolor sit amet consectetur. Elementum nunc libero aliquam faucibus neque.
                                Adipiscing suspendisse fames eu accumsan nisl.
                            </p>

                            <div className="border border-[#0000008F]  text-center p-3 rounded-lg mt-4">
                                <p className='text-white md:text-base text-sm' >
                                    Current Leader is <span className="font-bold text-white">Don Irvine</span> with{" "}
                                    <span className="font-bold">2387</span> correct Shots
                                </p>
                                <p className='text-white md:text-base text-sm'>
                                    You are <span className="font-bold">2387</span> shots behind the leader with{" "}
                                    <span className="font-bold">0</span> correct Shots
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto">
                                <div className="bg-[#FFFFFF40] py-5  rounded-lg">
                                    {/* <h2 className="text-lg font-semibold text-white text-center p-2">Driver</h2> */}
                                    <ul className="space-y-2">
                                        {quizQuestions.map((club) => (
                                            <li
                                                key={club?.id}
                                                className={`p-2 text-center md:text-base text-sm text-white  cursor-pointer ${club.question === "3 - Iron" ? "bg-primary" : "hover:bg-primary"
                                                    }`}
                                            >
                                                {club?.question}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-[#FFFFFF40] py-5  rounded-lg h-fit self-center">
                                    {/* <h2 className="text-lg font-semibold text-white text-center p-2">Swing</h2> */}
                                    <ul className="space-y-2">
                                        {quizAnswer.map((swing) => (
                                            <li
                                                key={swing?.id}
                                                className={`p-2 text-center md:text-base text-sm text-white  cursor-pointer ${swing?.answer === "Normal Swing" ? "bg-primary" : "hover:bg-primary"
                                                    }`}
                                            >
                                                {swing?.answer}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="text-center mt-5">
                                <button className="w-fit bg-primary  hover:bg-primary text-white border md:text-lg text-sm border-white font-semibold px-4 py-4 mx-auto rounded-lg mt-6">
                                    Click Here To Approach The Ball
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CrownDistribution
