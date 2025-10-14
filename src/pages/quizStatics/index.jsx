import React from 'react'
import Banner from '../../components/banner'
import { graph_game } from '../../assests/icons/icons'
import { checklistItems, staticsData } from '../../utils/data'

const QuizStatics = () => {
    return (
        <div>
            <Banner tagLine={`Gamification`} title={`Quiz Statistics`} pageName={`Gamification`} />
            <div className="bg-[#031f42]">
                <div className={`h-auto  md:py-20 py-10  start_quiz_bg`}>
                    <div className="gami_card px-6 pt-6 pb-24 rounded-2xl mx-auto max-w-[1000px]">
                        <div className=" text-white w-full max-w-4xl mx-auto md:p-6 rounded-2xl ">
                            <div className="flex items-center justify-between mb-10 border  border-[#FFFFFF8F]  p-5 rounded-full relative">

                                <div className="flex items-center space-x-3">
                                    <h2 className="text-white font-bold md:text-2xl text-base">
                                        Crip it and Rip it!!!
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
                            <div className="bg-[#FFFFFFB2] px-4 pt-4 mt-6 rounded-lg">
                                <div className=" md:p-4 rounded-lg mt-4">
                                    <div className="grid md:grid-cols-4 grid-cols-2  text-center">
                                        {staticsData.map((shot) => (
                                            <div key={shot?.id} className={`px-4 ${shot?.id < 4 ? 'md:border-r border-white ' : ''}`}>
                                                <p className="text-primary md:text-2xl text-lg font-normal">Hooked</p>
                                                <p className="bg-primary border border-white p-2 rounded-lg mt-2 font-bold md:text-lg text-sm">{shot.yards} <span className='font-normal' >Yards</span></p>
                                                <p className="md:text-sm text-xs text-primary mt-1">{shot.avg} Average</p>
                                                <p className="md:text-sm text-xs text-primary">{shot.longest} Longest</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="w-full md:-mt-20">
                                    <img src={graph_game} alt="Ball Path" className="w-full h-full object-contain" />
                                </div>

                            </div>


                            <div className="flex justify-center gap-6 mt-6">
                                <button className="w-fit bg-primary hover:bg-primary text-white border md:text-lg text-xs border-white font-semibold px-4 py-4  rounded-lg mt-6">
                                    Click To Approach Another Ball
                                </button>
                                <button className="w-fit bg-primary hover:bg-primary text-white border md:text-lg text-xs border-white font-semibold px-4 py-4  rounded-lg mt-6">
                                    Click To Change Club/Power
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="gami_card px-6 pt-6 pb-24 rounded-2xl max-w-[1000px] mx-auto my-6">
                        <div className="md:p-6">
                            <h2 className="md:text-5xl text-2xl text-primary font-semibold">Question Asked</h2>
                            <p className="my-4 md:text-2xl text-lg font-semibold text-white">
                                All Permanent Full Time Crown Employees Who Have Completed Five Years Of
                                Service With The Company Earn:
                            </p>

                            <div className="mt-4">
                                <p className="md:text-2xl text-lg text-primary font-medium">Your Answer</p>
                                <div className="bg-[#893F3C] border md:text-lg text-sm border-white text-white p-4 rounded-lg mt-2">
                                    4 Weeks Of Vacations
                                </div>
                            </div>

                            <div className="mt-4">
                                <p className="md:text-2xl text-lg text-primary font-medium">Correct Answer</p>
                                <div className="bg-primary md:text-lg text-sm  border border-white text-white p-4 rounded-lg mt-2">
                                    6 Weeks Of Vacations
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="gami_card p-6 rounded-2xl max-w-[1000px] mx-auto my-6">
                        {/* Notes Section */}
                        <div className=" md:p-6 ">
                            <h2 className="md:text-2xl text-lg text-primary font-medium">Add A Personal Note</h2>
                            <div className="mt-2 flex border border-white p-2 rounded-lg">
                                <input
                                    type="text"
                                    placeholder="Only You Will See This Note"
                                    className="w-full p-3 bg-transparent text-white rounded-lg outline-none"
                                />
                                <button className="bg-primary text-white px-4 py-2 rounded-lg ml-2">
                                    Submit
                                </button>
                            </div>

                            <h2 className="md:text-2xl text-lg text-primary font-medium mt-4">Add A Note For The Administrator</h2>
                            <div className="mt-2 flex border border-white p-2 rounded-lg">
                                <input
                                    type="text"
                                    placeholder="Only The Administrator Will See This Note"
                                    className="w-full p-3 bg-transparent text-white rounded-lg outline-none"
                                />
                                <button className="bg-primary text-white px-4 py-2 rounded-lg ml-2">
                                    Submit
                                </button>
                            </div>
                        </div>


                    </div>
                    <div className="gami_card p-6 rounded-2xl max-w-[1000px] mx-auto my-6">
                        {/* Vault Data Section */}
                        <div className=" md:p-6  ">
                            <h2 className="md:text-2xl text-lg font-semibold text-primary">Vault Data:</h2>
                            <h3 className="md:text-4xl text-2xl text-white font-semibold mt-2">
                                Vehicle And Equipment <br /> Standards With Fleet Manager.
                            </h3>
                            <ul className="mt-4 space-y-2 text-white ">
                                <ul>
                                    {checklistItems.map((item) =>
                                        item.type === "button" ? (
                                            // <li key={item.id}>
                                            <button key={item.id} className="w-fit md:mr-1 mr-[2px] bg-primary hover:bg-primary text-white border md:text-lg text-xs border-white font-semibold px-4 py-4 rounded-lg mt-3">
                                                {item.text}
                                            </button>
                                            // </li>
                                        ) : (
                                            <li key={item.id} className="py-2 md:text-xl text-base">
                                                <span className="text-primary mr-3 rounded-full">•</span> {item.text}
                                            </li>
                                        )
                                    )}
                                </ul>
                                {/* <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Review Pool Vehicle Use With Fleet Manager</li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Pre-Trip Inspection (Lights, Fluids, Tires, Leaks, Etc...)</li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Cleaning And Maintenance Expectations.</li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Security Loads For Safe Transit.</li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Driving A Billboard.</li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Fuel Pin Assigned.</li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Accident Reporting.</li>
                                <li>
                                    <div className="flex space-x-4">
                                        <button className="w-fit bg-primary hover:bg-primary text-white border text-lg border-white font-semibold px-4 py-4  rounded-lg mt-3">
                                            Accident Report - PDF
                                        </button>
                                        <button className="w-fit bg-primary hover:bg-primary text-white border text-lg border-white font-semibold px-4 py-4  rounded-lg mt-3">
                                            Near Miss Form - PDF
                                        </button>
                                    </div>
                                </li>
                                <li className='py-2 text-xl' ><span className='text-primary mr-3 rounded-full' >•</span> Pallet Jack Charging And Watering.</li> */}
                            </ul>

                            {/* PDF Buttons */}

                        </div>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default QuizStatics
