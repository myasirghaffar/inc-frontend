import React from 'react'
import Banner from '../../components/banner'
import HeroSection from './features/HeroSection'
import AssessmentSection from './features/AssessmentSection'
import InsightSection from './features/InsightSection'

const Diagnostics = () => {
    return (
        <div>
            <Banner tagLine={`Diagnostics`} title={`Unlock Your Potential with Diagnostics`} pageName={`Diagnostics`} />
            <HeroSection />
            {/* <AssessmentSection /> */}
            {/* <InsightSection /> */}
        </div>
    )
} 

export default Diagnostics
