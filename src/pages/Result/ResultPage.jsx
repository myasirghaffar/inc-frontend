import React from 'react'
import Banner from '../../components/banner'
import Result from './Result'

const ResultPage = () => {
    return (
        <div>
            <Banner tagLine={`Results`} title={`Measuring Success and Impact in the Beer Industry`} pageName={`Results`} />
            <Result />
            {/* <Articles /> */}
        </div>
    ) 
}

export default ResultPage
