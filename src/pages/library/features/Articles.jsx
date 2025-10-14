import React from 'react'
import TitleWithUnderline from '../../../components/TitleWithUnderline'
import ResourceCard from '../../../components/ResourceCard'
import { blogImg, cross, shapeleft } from '../../../assests/images/images';

const Articles = () => {
    const resources = Array(3).fill({
        title: "Lorem Ipsum Dolor Sit Amet ......",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        image: blogImg,
        category: "History"
    });
    return (
        <section className="py-20 px-4 bg-[#F9F9F9] relative">
            <div className="absolute top-0 z-0 left-0">
                <img src={shapeleft} alt="" />
            </div>
            <div className="absolute bottom-10 right-20 text-gray-700">
                <img src={cross} className="w-8 h-8" />
            </div>
            <div className="container mx-auto sticky z-10">
                <div className="text-center">
                    <TitleWithUnderline title={'Articles'} align="center" />
                    <h2 className="text-4xl font-semibold text-primary mt-6">Explore Brewing Processes</h2>
                    <p className='mt-4 font-normal text-sm text-secondary'>
                        Lorem ipsum dolor sit amet consectetur. Elementum nunc libero aliquam faucibus neque. Adipiscing suspendisse fames eu accumsan nisl.
                    </p>
                </div>


                {/* Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
                    {resources.map((res, index) => (
                        <ResourceCard key={index} resource={res} articles={true} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Articles
