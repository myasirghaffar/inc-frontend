import { Link } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const ChallengeCard = ({ img, title, level, link }) => {
    const navigate = useNavigate()
    return (
        <div className="gami_card p-6 rounded-2xl shadow-lg text-center cursor-pointer" onClick={() => navigate(link)} >
            <div className="md:w-20 w-16 md:h-20 h-16 bg-primary mx-auto mb-3 p-2 flex justify-center items-center">
                <img src={img} alt={title} className='w-10 h-10 object-contain' />
            </div>
            <h2 className="md:text-base text-sm font-normal ">{title}</h2>
            <p className="md:text-base text-sm font-bold">{level}</p>
        </div>

    )
}

export default ChallengeCard
