import React, { useEffect } from 'react'
import Banner from '../../components/banner'
import { driveRange } from '../../assests/images/images'
import TitleWithUnderline from '../../components/TitleWithUnderline'
import ChallengeCard from '../../components/challengeCard'
import { caseStudy, crossedPuzzel, driveRangeData, facilitated, matchGames, rankingGames, timeline, topHandle } from '../../utils/data'
import { Link } from 'react-router-dom'

const GamificationChallenge = () => {

    return (
        <div>
            <Banner tagLine={`Gamification`} pageName={`Gamification`} title={`Gamification Challenge`} />
            <div className="min-h-screen bg-[#031F42] text-white ">
                <div className="container p-4 mx-auto py-16">

                    <div className="grid md:grid-cols-3 grid-cols-1 gap-6">
                        <div className="self-center">
                            <TitleWithUnderline title={`Gamification`} align='left' />
                            <h2 className="text-4xl my-6 font-bold">Our Challenges</h2>
                            <p className="text-gray-300 text-sm mt-2">
                                Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                aliquam faucibus neque.
                            </p>
                        </div>
                        <div className="col-span-2 gami_card mx-auto bg-gray-700 p-8 rounded-xl shadow-lg  flex-col md:flex-row items-center grid grid-cols-2">
                            <img
                                src={driveRange}
                                alt="Quiz Logo"
                                className="w-4/5 mx-auto"
                            />
                            <div className="text-center md:text-left">
                                <h1 className="md:text-3xl text-xl font-semibold mb-4">
                                    Crown Distributors Driving Range Quiz
                                </h1>
                                <Link to={'/crown_distribution'} className="mt-4 px-6 py-2 text-primary bg-white text-gray-900 font-semibold rounded-lg">
                                    Start Now
                                </Link>
                            </div>
                        </div>
                    </div>


                    {/* Sections */}
                    <div className="mt-12 ">
                        {/* Section 1 */}
                        <div className='grid md:grid-cols-3 grid-cols-1 gap-6 ' >
                            <div className="md:order-1 order-2 grid grid-cols-2 md:grid-cols-3 gap-6 mt-6 md:col-span-2 col-span-12">
                                {matchGames.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>
                            <div className="self-center md:order-2 order-1 md:col-span-1 col-span-12">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl my-6 font-bold">Match Games</h2>
                                <p className="text-gray-300 text-sm mt-2">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div className='grid md:grid-cols-2 grid-cols-1 gap-6 md:py-16 py-8' >
                            <div className="self-center">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl mt-6 font-bold">Timeline Game </h2>
                                <small>(Before, Between and After - Timed)
                                </small>
                                <p className="text-gray-300 text-sm mt-4">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-6">
                                {timeline.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>
                        </div>

                        {/* Section 3 */}
                        <div className='grid md:grid-cols-2 grid-cols-1 gap-6 md:py-16 py-8' >

                            <div className="grid grid-cols-2 gap-6 mt-6 md:order-1 order-2">
                                {driveRangeData.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>
                            <div className="self-center md:order-2 order-1">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl my-6 font-bold">Driving Range Simulation </h2>

                                <p className="text-gray-300 text-sm mt-4">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>
                        </div>



                        <div className='grid md:grid-cols-2 grid-cols-1 gap-6 md:py-16 py-8' >
                            <div className="self-center">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl mt-6 font-bold">Crossword Puzzles Level  </h2>
                                <small>( Timed and Non-timed) </small>
                                <p className="text-gray-300 text-sm mt-4">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6 mt-6">
                                {crossedPuzzel.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>

                        </div>



                        <div className='grid md:grid-cols-2 grid-cols-1 gap-6 md:py-16 py-8' >

                            <div className="grid grid-cols-2 gap-6 mt-6 md:order-1 order-2">
                                {rankingGames.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>
                            <div className="self-center md:order-2 order-1">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl mt-6 font-bold">Ranking Games   </h2>
                                <small>(Position and Timed somewhat like Timeline)  </small>
                                <p className="text-gray-300 text-sm mt-4">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>

                        </div>
                        <div className='grid md:grid-cols-3 grid-cols-1 gap-6 md:py-16 py-8' >
                            <div className="self-center col-span-1">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl mt-6 font-bold">Case Studies </h2>
                                <small>(Written Examples)  </small>
                                <p className="text-gray-300 text-sm mt-4">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>
                            <div className="grid md:grid-cols-3 grid-cols-2 gap-6 mt-6 md:col-span-2 col-span-1">
                                {caseStudy.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>


                        </div>
                        <div className='grid md:grid-cols-4 grid-cols-1 gap-6 md:py-16 py-8' >
                            <div className="self-center md:col-span-2 col-span-1 grid md:grid-cols-2 grid-cols-1">
                                <div className="">
                                    <TitleWithUnderline title={`Gamification`} align='left' />
                                    <h2 className="text-4xl mt-6 font-bold">Tap Handle Game </h2>
                                    <small>(Written Examples)  </small>
                                    <p className="text-gray-300 text-sm mt-4">
                                        Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                        aliquam faucibus neque.
                                    </p>
                                </div>

                            </div>
                            <div className="grid grid-cols-2 gap-6 mt-6 col-span-1 md:col-span-2">
                                {topHandle.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>


                        </div>

                        <div className='grid md:grid-cols-3 grid-cols-1 gap-6 md:py-16 py-8' >
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6 md:col-span-2 col-span-1 md:order-1 order-2">
                                {facilitated.map((category) => (
                                    <ChallengeCard key={category.id} img={category.image} title={category.title} level={category.level} />
                                ))}
                            </div>
                            <div className="self-center md:order-2 order-1">
                                <TitleWithUnderline title={`Gamification`} align='left' />
                                <h2 className="text-4xl my-6 font-bold">Facilitated Gaming Exercises </h2>
                                <p className="text-gray-300 text-sm mt-2">
                                    Lorem ipsum dolor sit amet consectetur. Elementum nunc libero
                                    aliquam faucibus neque.
                                </p>
                            </div>
                        </div>



                    </div>
                </div>
                {/* Hero Section */}

            </div>
        </div>
    )
}

export default GamificationChallenge
