import React from 'react'
import HeroSection from './features/HeroSection'
import FeaturesSection from './features/FeaturesSection'
import AboutUs from './features/about'
import DiagramSection from './features/DiagramSection'
import ProcessSection from './features/ProcessSection'
import RewardsSection from './features/RewardsSection'
import BlogSection from '../../components/BlogSection'
import TestimonialsSection from '../../components/TestimonialsSection'
import BuildingBlocks from './features/BuildingBlocks'


const Home = () => {
    return (
        <div className='h-auto' >
            <HeroSection />
            {/* <FeaturesSection /> */}
            <AboutUs />
            <BuildingBlocks/>
            {/* <DiagramSection /> */}
            <ProcessSection />
            <BlogSection />
            {/* <RewardsSection /> */}
            {/* <TestimonialsSection /> */}
        </div>
    )
}

export default Home
