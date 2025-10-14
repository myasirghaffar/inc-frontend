import React, { useEffect } from 'react'
import Banner from '../../components/banner'
import AssessmentRecommendation from './features/AssessmentRecommendation'

const Recomendation = () => {

    return (
        <div>
            <Banner tagLine={`Gamification`} pageName={`Gamification`} title={`Recommendation`} />
            <AssessmentRecommendation />
        </div>
    )
}

export default Recomendation
