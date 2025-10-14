import React from "react";
import { Link } from "react-router-dom";
import { arrow } from "../assests/icons/icons";

const BlogCard = ({ title, image, date, des, insight }) => {
    return (
        <div className="bg-white p-4 text-left ">
            <img src={image} alt={title} className="w-full h-60 object-cover rounded-lg" />
            {insight == false && (
                <p className="bg-primary w-fit mt-3 text-white px-4 py-1 rounded-md text-xs font-normal">{date}</p>
            )}

            <h4 className="text-2xl font-semibold text-primary mt-6">{title}</h4>
            <p className="mt-4 font-normal text-sm text-secondary">
                {des}
            </p>
            <Link to="#" className="text-base font-semibold text-[#5B6D84] flex items-center mt-2 gap-3 ">Read More <img src={arrow} alt="" /> </Link>
        </div>
    );
};

export default BlogCard;
