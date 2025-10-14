import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';



const FeatureCard = ({ icon: Icon, title, description }) => {
    return (
        <div className="bg-white pt-20 pl-12 pr-5 pb-7  border-r border-[#E6EFFF]  transition-shadow duration-300">
            <div className="bg-[#F4F9FF] border border-[#E6EFFF] p-4 w-fit mb-4 rounded-lg ">
                <img src={Icon} className="w-12 h-12 text-secondary " />
            </div>

            <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
            <p className=" text-sm font-normal text-secondary ">{description}</p>
        </div>
    );
};

export default FeatureCard;