import React from 'react'
import Banner from '../../../../components/banner'
import SpeakingTheLanguage from './features/speakingTheLanguage'
import FunctionalCategories from './features/functionalCategories'
// import FeaturedResources from './features/FeaturedResources'
// import Articles from './features/Articles'

const SpeakingLanguagePage = () => {
    return (
        <div>
            <Banner tagLine={`Speaking Language`} title={`Master the Language of Brewing Success`} pageName={`Speaking Language`} />
            <SpeakingTheLanguage />
            <FunctionalCategories />
            {/* <FeaturedResources /> */}
            {/* <Articles /> */}
        </div>
    ) 
}

export default SpeakingLanguagePage
