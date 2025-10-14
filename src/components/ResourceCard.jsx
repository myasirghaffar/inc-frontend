import { bookmark, videoIcon } from "../assests/icons/icons";

const ResourceCard = ({ resource, articles }) => (
    <div className="bg-white shadow-lg rounded-lg p-4">
        <div className="relative">
            <img src={resource.image} alt={resource.title} className="rounded-lg w-full" />
            {articles ? <>
                <img src={videoIcon} alt="icons" className="absolute top-1/2 right-1/2 translate-x-[50%] " />

            </> : <>
                <span className="absolute top-2 right-2 bg-[#000000] text-white px-5 bg-opacity-[0.6] py-1 text-xs font-bold rounded">
                    {resource.category}
                </span>
            </>}
        </div>
        <h3 className="font-semibold text-primary text-lg my-2 line-clamp-1">{resource.title}</h3>
        <p className="text-sm text-secondary font-normal my-5">{resource.description}</p>
        <div className="flex justify-end">
            {articles ?
                <button className="bg-primary text-white font-normal rounded-md justify-center py-1 px-3  flex items-center">
                    Learn More
                </button>
                :
                <button className="bg-primary w-11 h-11 rounded-md justify-center p-2 font-semibold flex items-center gap-2">
                    <img src={bookmark} alt="" className="w-full h-full" />
                </button>
            }

        </div>

    </div>
);

export default ResourceCard