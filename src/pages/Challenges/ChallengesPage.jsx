import React from 'react'
import Banner from '../../components/banner'
import Challenges from './Challenges'

const ChallengesPage = () => {
    return (
        <div>
            <Banner tagLine={`Challenges`} title={`Understanding Industry Challenges in Beer Production`} pageName={`Challenges`} />
            <Challenges />
            {/* <Articles /> */}
        </div>
    ) 
}

export default ChallengesPage
