import React, { useEffect } from 'react'
import Banner from '../../components/banner'
import MyPastAssessments from './featurs/record'

const PasstAssessment = () => {

    return (
        <div>
            <Banner tagLine={`Gamification`} pageName={`Gamification`} title={`Past Assessments`} />
            <MyPastAssessments />
        </div>
    )
}

export default PasstAssessment
