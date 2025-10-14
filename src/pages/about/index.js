import React from 'react'
import Banner from '../../components/banner'
import VisionSection from './featurs/VisionSection'
import CoreValuesSection from './featurs/CoreValueSection'
import DiagramSection from './featurs/DiagramSection'
import MissionSection from './featurs/MissionSection'


const AboutPage = () => {
    return (
        <div>
            <Banner tagLine='About Us' title={`Building a Smarter, Stronger Beer Industry Together`} pageName="About Us" />
           <div>
            <VisionSection />
             <MissionSection />
            <CoreValuesSection />
            <DiagramSection/>
           </div>
        </div>
    )
}

export default AboutPage
