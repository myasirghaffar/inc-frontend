import React from "react";

const InfoCard = ({ title, image }) => {
    return (
        <div className=" bg-[#E6EFFF] p-5  shadow-md flex flex-col items-center group text-center hover:bg-white border border-[#E6EFFF] hover:shadow-lg transition hover:cursor-pointer">
            <div className="relative h-[50px] w-[50px] bg-white rounded-full group-hover:bg-yellow-400">
                <img src={image} alt={title} className="w-12 absolute top-1/2 left-2/3 translate-x-[-50%] h-12 mb-3" />
            </div>
            <h4 className="text-base font-semibold text-primary mt-6">{title}</h4>
        </div>
    );
};

export default InfoCard;
