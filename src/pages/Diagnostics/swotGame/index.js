import React, { useState } from 'react'
import Banner from '../../../components/banner'
import SwotMasterySection from './features/SwotMasterySection'
import ChooseIndustrySection from './features/ChooseIndustrySection'
import LeaderboardPage from './features/LeaderboardPage'
import HowToPlayPage from './features/HowToPlayPage'
import SWOTGameInterface from './features/SWOTGameInterface'

const SWOTGame = () => {
    const [currentPage, setCurrentPage] = useState('swot-game')
    const [selectedIndustry, setSelectedIndustry] = useState(null)

    const handleShowLeaderboard = () => {
        setCurrentPage('leaderboard')
    }

    const handleShowHowToPlay = () => {
        setCurrentPage('how-to-play')
    }

    const handleStartChallenge = (industry) => {
        setSelectedIndustry(industry)
        setCurrentPage('swot-game-interface')
    }

    const handleBackToMenu = () => {
        setCurrentPage('swot-game')
        setSelectedIndustry(null)
    }

    if (currentPage === 'leaderboard') {
        return <LeaderboardPage onBackToMenu={handleBackToMenu} />
    }

    if (currentPage === 'how-to-play') {
        return <HowToPlayPage onBackToMenu={handleBackToMenu} />
    }

    if (currentPage === 'swot-game-interface') {
        return <SWOTGameInterface onBackToMenu={handleBackToMenu} selectedIndustry={selectedIndustry} />
    }

    return (
        <div>
            <Banner tagLine={`SWOT Game`} title={`Brewmaster's Beer Industry SWOT Challenge`} pageName={`SWOT Game`} />
            <SwotMasterySection onShowLeaderboard={handleShowLeaderboard} onShowHowToPlay={handleShowHowToPlay} />
            <ChooseIndustrySection onStartChallenge={handleStartChallenge} />
        </div>
    )
} 

export default SWOTGame
