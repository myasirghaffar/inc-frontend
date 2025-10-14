import React, { useState, useEffect } from 'react'
import { EducationalIcon, BeerThemedIcon, TeamIcon, ScoreIcon } from '../../../../../assests/icons'
import Modal from '../../../../../components/modal'
import ViewRules from './ViewRules'

const CardsSection = () => {
    const [isRulesModalOpen, setIsRulesModalOpen] = useState(false)

    // Handle Escape key to close modal
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape' && isRulesModalOpen) {
                setIsRulesModalOpen(false)
            }
        }

        if (isRulesModalOpen) {
            document.addEventListener('keydown', handleEscape)
            document.body.style.overflow = 'hidden' // Prevent background scrolling
        } else {
            document.body.style.overflow = 'auto' // Restore scrolling
        }

        return () => {
            document.removeEventListener('keydown', handleEscape)
            document.body.style.overflow = 'auto'
        }
    }, [isRulesModalOpen])
    
  const features = [
    {
      icon: <EducationalIcon className="text-white" />,
      title: "Educational",
      description: "Learn beer industry terminology while having fun"
    },
    {
      icon: <BeerThemedIcon className="text-white" />,
      title: "Beer Themed",
      description: "Brewing and distribution categories"
    },
    {
      icon: <TeamIcon className="text-white" />,
      title: "Solo or Team",
      description: "Play alone or compete with friends"
    },
    {
      icon: <ScoreIcon className="text-white" />,
      title: "Score System",
      description: "Earn points and compete for high scores"
    }
  ]

  return (
    <div className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group cursor-pointer transform transition-all duration-500 ease-out hover:scale-110"
            >
              {/* Icon Circle */}
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4 relative overflow-hidden transition-all duration-500 ease-out group-hover:scale-125 group-hover:shadow-2xl"
                style={{ backgroundColor: '#031F42' }}
              >
                {/* Animated gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                
                <div className="relative z-10">
                  {feature.icon}
                </div>
              </div>
              
              {/* Title */}
              <h3 
                className="text-lg font-bold mb-3 transition-all duration-300 ease-out group-hover:scale-105"
                style={{ color: '#031F42' }}
              >
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed max-w-[200px] transition-all duration-300 ease-out group-hover:text-gray-800 group-hover:font-medium">
                {feature.description}
              </p>
              
              {/* Bottom accent line that appears on hover */}
              <div className="mt-3 w-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 group-hover:w-16 transition-all duration-500 ease-out rounded-full"></div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          {/* Start Game Button */}
          <button 
            className="w-full sm:w-auto px-8 py-3 rounded-lg font-medium text-white transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
            style={{ 
              backgroundColor: '#031F42',
              minWidth: '140px'
            }}
          >
            Start Game
          </button>
          
          {/* View Rules Button */}
          <button 
            onClick={() => setIsRulesModalOpen(true)}
            className="w-full sm:w-auto px-8 py-3 rounded-lg font-bold bg-white border-2 transition-all duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
            style={{ 
              borderColor: '#031F42',
              color: '#031F42',
              minWidth: '140px'
            }}
          >
            View Rules
          </button>
        </div>
      </div>

      {/* Rules Modal */}
      <Modal 
        isOpen={isRulesModalOpen} 
        onClose={() => setIsRulesModalOpen(false)}
        title="Beer Industry Crossword - Game Rules"
        className="max-w-5xl w-full mx-4"
      >
        <ViewRules />
      </Modal>
    </div>
  )
}

export default CardsSection