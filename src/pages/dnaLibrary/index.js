import React from 'react'
import Banner from '../../components/banner'
import BeerBottle from './features/BeerBottle'
import Key from './features/Key'
import BluePrint from './features/BluePrint'
import DNALessons from './features/DNALessons'
import FoundationalStrands from './features/FoundationalStrands'
const DnaLibrary = () => {
    return (
        <div>
            <Banner tagLine={`DnaLibrary`} title={`Beer Industry Digital Library`} pageName={`DnaOfBeer`} parentPage={`Resources`} />
            <BeerBottle />
            <FoundationalStrands />
            <Key />
            <DNALessons />
            <BluePrint />
        </div>
    )
} 

export default DnaLibrary
