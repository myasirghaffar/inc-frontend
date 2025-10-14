import React from 'react'
import Banner from '../../components/banner'
import AssessmentPage from './features/AssessmentPage'

const Gamification = () => {
    return (
        <div>
            <Banner tagLine={`Assessments`} title={`Assessments`} pageName={`Gamification`} />
            <AssessmentPage />
        </div>
    )
}

export default Gamification
