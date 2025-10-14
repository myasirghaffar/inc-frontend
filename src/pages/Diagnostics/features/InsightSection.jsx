import React from "react";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import BlogCard from "../../../components/BlogCard";
import { insightBlogs } from "../../../utils/data";


const InsightSection = () => {


    return (
        <section className="py-16 bg-gray-100">
            <div className="container mx-auto text-center">


                <TitleWithUnderline title={`Insight`} align="center" />
                <h2 className="text-5xl font-semibold text-primary mt-6">Learn From Your Results</h2>
                <p className="mt-4 font-normal text-sm text-secondary">
                    Tips and Insights Based on  Your Progress
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {insightBlogs.map((blog) => (
                        <BlogCard key={blog.id} insight={true} title={blog.title} des={blog.des} date={blog.date} image={blog.image} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InsightSection;
