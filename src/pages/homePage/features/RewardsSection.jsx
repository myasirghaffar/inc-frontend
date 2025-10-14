import { cross, shapeleft } from "../../../assests/images/images";
import { badges } from "../../../utils/data";

const RewardsSection = () => {

    return (
        <section className="text-center bg-[#F9F9F9] py-20 px-4 relative">
            <div className="absolute top-0 z-0 left-0">
                <img src={shapeleft} alt="" />
            </div>
            <div className="absolute bottom-10 right-20 text-gray-700">
                <img src={cross} className="w-8 h-8" />
            </div>
            <div className="sticky z-10">
                <h2 className="text-5xl font-semibold text-primary max-w-2xl mx-auto mt-6">Track Your Progress & Earn Rewards</h2>
                <p className="mt-4 font-normal text-sm text-[#5B6D84]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <div className="flex justify-center md:gap-28 gap-5 my-10">
                    {/* Replace with actual icons */}
                    {badges.map((item) => (
                        <div key={item?.id} className="md:w-20 h-10 w-10  md:h-20 ">
                            <img src={item?.name} className="w-full h-full object-contain" alt="" />

                        </div>
                    ))}
                </div>
                <button className="mt-6 bg-primary text-white px-4 py-2 min-w-40 rounded-md text-[1rem] font-semibold">See All</button>
            </div>
        </section>
    );
};

export default RewardsSection;
