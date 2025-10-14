import React from 'react'
import Banner from '../../components/banner'
import FeaturedResources from './features/FeaturedResources'
// import Articles from './features/Articles'

const LibraryPage = () => {
    return (
        <div>
            <Banner tagLine={`Library`} title={`Comprehensive Library of Beer Industry Education`} pageName={`Library`} />
            <FeaturedResources />
            {/* <Articles /> */}
        </div>
    ) 
}

export default LibraryPage
