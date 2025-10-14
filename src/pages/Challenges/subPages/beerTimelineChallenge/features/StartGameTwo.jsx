import React, { useState, useEffect } from 'react'
import { BsCalendar2Event, BsExclamationLg } from "react-icons/bs";
import TimelineView from './timelineView';

export function ChallengeCard({title, status}){
  return(
        <div className="flex items-center justify-center min-h-[7.6875rem] bg-[#FFFFFF] shadow-xl border-[0.0163rem] border-b-[2.6304px] border-[#031F42] p-5 rounded-[1.0625rem]">
          <div className="flex flex-col items-center">
            <h1 className="text-[1.3125rem] text-[#031F42] font-semibold mb-[0.3125rem] leading-[1.3125rem]">
              {title}
            </h1>
            <p className="font-regular text-[0.75rem] text-[#5B6D84]">
              {status}
            </p>
          </div>
        </div>
  )
}


const StartGameTwo = () => {
  const [showModal, setShowModal] = useState(false)


  const closeModal = () => {
    setShowModal(false)
  }
  const cardData = [
    {
      value: 4,
      label: "Correct",
    },
    {
      value: 1,
      label: "Incorrect",
    },
    {
      value: "75%",
      label: "Score",
    },
  ];

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <h1 className="text-[26px] md:text-[32px] lg:text-[40px] font-semibold text-[#0A2342] leading-tight text-center mb-16">
          Game Started !
        </h1>

        <div className='gameMain bg-[#031F420A] p-2 sm:p-4 lg:p-6 rounded-[0.5rem]'>
        <button
                        onClick={() => setShowModal(true)}
                        className={`border-[0.1rem] sm:border-[0.15rem] border-[#6A6AFF] rounded-lg p-2 sm:p-3 lg:p-4 text-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0A2342]`}
                      >
                    show modal
                      </button>
                      <div className="bg-[#FFFFFF] rounded-[0.5rem] mt-3 px-[1.125rem] py-[0.8125rem]">
          <div className="flex items-center justify-between flex-wrap md:flex-nowrap gap-[1rem]">
            <h2 className="font-semibold text-[1rem] sm:text-[1.25rem] text-[#031F42]">
              Beer Timeline Challenge
            </h2>
            <div className="flex items-center justify-center gap-[8px]">
              <div className="min-w-[70px] md:min-w-[8.5rem] py-[0.1875rem] text-center bg-gradient-to-b from-[#FDFDFD] to-[#E0E0E0] rounded-[0.375rem] shadow-md border border-[#A0A0A0]">
                <h3 className="text-[#031F42B2] font-semibold text-[0.6375rem]">
                  Score
                </h3>
                <h2 className="font-bold text-[#031F42] text-[1rem] sm:text-[1.5rem]">3</h2>
              </div>
              <div className="min-w-[70px] md:min-w-[8.5rem] py-[0.1875rem] text-center bg-gradient-to-b from-[#FDFDFD] to-[#E0E0E0] rounded-[0.375rem] shadow-md border border-[#A0A0A0]">
                <h3 className="text-[#031F42B2] font-semibold text-[0.6375rem]">
                  Seconds
                </h3>
                <h2 className="font-bold text-[#031F42] text-[1rem] sm:text-[1.5rem]">43</h2>
              </div>
            </div>
            <button className="px-[20px] py-[0.5rem] sm:px-[2.0625rem] sm:py-[0.75rem] bg-[#F04F4F] text-[#FFFFFF] text-[1rem] rounded-[0.5rem]">
              Close
            </button>
          </div>
        </div>
                      <TimelineView />
        </div>
        
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] sm:max-h-[80vh] overflow-y-auto px-8 pb-5">
            <div className="flex items-center justify-end pt-6 pr-3">
              <button
                onClick={closeModal}
                className="text-white hover:text-gray-300 text-xl sm:text-2xl font-bold"
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.83203 11.1654L6.4987 6.4987M6.4987 6.4987L11.1654 1.83203M6.4987 6.4987L1.83203 1.83203M6.4987 6.4987L11.1654 11.1654" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

              </button>
            </div>

            <div className="py-[1rem]">
              <div className="flex flex-col gap-[1.875rem]">
                <div className="text-center">
                  <h2 className="text-[1.875rem] font-semibold text-[#031F42]">
                    Challenge Complete!
                  </h2>
                  <p className="text-[14px] font-regular text-[#5B6D84] mt-[0.625rem]">
                    Let’s See Your Performance
                  </p>
                </div>
                <div className="grid sm:grid-cols-3 gap-[0.8125rem]">
                  {cardData.map((items, index) => (
                    <ChallengeCard
                      title={items.value}
                      status={items.label}
                      key={index}
                    />
                  ))}
                </div>
                <div className="bg-[#031F420A] border-[0.0313rem] border-[#031F4266] rounded-[0.75rem]">
                  <div className="px-[0.75rem] py-[1.0625rem] flex flex-col sm:flex-row items-start gap-[0.875rem]">
                    <div className="w-[1.875rem] h-[1.875rem] bg-[#F04F4F] rounded-full flex justify-center items-center hover:cursor-pointer">
                      <BsExclamationLg className="text-[1.5rem] text-white" />
                    </div>
                    <div className="text-[0.875rem]">
                      <h3 className="font-semibold text-[#031F42] mb-[0.25rem]">
                        Wrong Event Placement
                      </h3>
                      <p className="leading-[21px] font-reggular text-[#5B6D84] mb-[1.0625rem] ">
                        Production begins at the Mill Creek Brewery, greatly increasing
                        the overall brewery capacity.
                      </p>
                      <div className="flex gap-1 sm:gap-3 mb-[0.375rem]">
                        <div>
                          <h4 className="font-regular text-[#031F42]">
                            You placed the event :{" "}
                          </h4>
                          <h4 className="font-regular text-[#031F42]">
                            Correct Event Date:{" "}
                          </h4>
                        </div>
                        <div>
                          <h5 className="font-semibold text-[#F04F4F] text-start">
                            Event Happened Before: 1637
                          </h5>
                          <h5 className="font-semibold text-[#008000] text-start">
                            2001
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-[1.3125rem] font-semibold text-[0.875rem]">
                  <button className="rounded-[0.5rem] bg-[#031F42] py-[0.75rem] text-[#FFFFFF] w-full">Play Again</button>
                  <button className="rounded-[0.5rem] py-[0.75rem] text-[#031F42] border border-[#031F42] w-full">Back to Home</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StartGameTwo