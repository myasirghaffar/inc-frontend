import React from 'react';
import { Book, ActivitySquare, Trophy, BarChart2, Award } from 'lucide-react';
import FeatureCard from '../../../components/FeatureCard';
import { book, challenge, diagnostic, result, star } from '../../../assests/icons/icons';


const features = [
    {
        icon: book,
        title: 'Library',
        description: 'Explore a vast collection of industry-specific resources, from brewing techniques to regulatory guidelines'
    },
    {
        icon: diagnostic,
        title: 'Diagnostics',
        description: 'Take assessments to evaluate your skills and get personalized learning paths based on your progress.'
    },
    {
        icon: challenge,
        title: 'Gamification Challenges',
        description: 'Engage in interactive, fun challenges to apply your knowledge in real-world scenarios.'
    },
    {
        icon: result,
        title: 'Results',
        description: 'Track your learning journey with detailed reports on your progress, strengths, and areas to improve.'
    },
    {
        icon: star,
        title: 'Awards',
        description: 'Earn badges, certificates, and milestones as you complete courses, assessments, and challenges'
    }
];

const FeaturesSection = () => {
    return (
        <div className="">
            <div className="">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5">
                    {features.map((feature, index) => (
                        <FeatureCard
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturesSection;