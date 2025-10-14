import React from "react";
import { blogImg3 } from "../../../../../assests/images/images";

const featuredVideo = {
  id: 0,
  title: "How Beer Is Made",
  duration: "09:31",
  thumbnail: blogImg3,
};

const videoData = [
  {
    id: 1,
    title: "The Rise of American Brewing",
    category: "High School Series",
    duration: "45:30",
    thumbnail: blogImg3,
  },
  {
    id: 2,
    title: "Prohibition Documentary",
    category: "PBS American Experience",
    duration: "58:12",
    thumbnail: blogImg3,
  },
  {
    id: 3,
    title: "Craft Beer Revolution",
    category: "Industry Focus",
    duration: "32:40",
    thumbnail: blogImg3,
  },
  {
    id: 4,
    title: "The Coors Legacy",
    category: "Company Profiles",
    duration: "42:30",
    thumbnail: blogImg3,
  },
  {
    id: 5,
    title: "Beer and the American Dream",
    category: "PBS Documentary",
    duration: "45:32",
    thumbnail: blogImg3,
  },
  {
    id: 6,
    title: "Modern Brewing Science",
    category: "Technical Series",
    duration: "41:22",
    thumbnail: blogImg3,
  },
];

const FeaturedVideoCard = ({ video }) => {
  return (
    <div className="w-full mb-8 bg-white shadow-sm rounded-2xl overflow-hidden border-b-2 border-primary">
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-64 md:h-80 object-cover"
        />
        {/* Light overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
 <span className="ml-2">
 <svg width="32" height="34" viewBox="0 0 32 34" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M7.857 3.5646C5.478 2.2716 2.625 3.9786 2.625 6.5481V27.4491C2.625 30.0201 5.478 31.7256 7.857 30.4326L27.075 19.9821C29.475 18.6771 29.475 15.3201 27.075 14.0166L7.857 3.5646ZM0.375 6.5481C0.375 2.1906 5.1255 -0.482404 8.9325 1.5891L28.1505 12.0396C32.1165 14.1966 32.1165 19.8006 28.1505 21.9576L8.9325 32.4081C5.1255 34.4781 0.375 31.8081 0.375 27.4491V6.5481Z" fill="black"/>
</svg>
 </span>


          </div>
        </div>
      </div>
      <div className="p-4 pb-5">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-[2rem] md:text-[2rem] text-primary">
            {video.title}
          </h3>
          <p className="text-primary text-lg bg-[#EAEAEAE8] px-4 py-2 rounded-full">
            {video.duration}
          </p>
        </div>
      </div>
    </div>
  );
};

const VideoCard = ({ video }) => {
  return (
    <div className="flex flex-col bg-white shadow-sm rounded-2xl overflow-hidden border-b-2 border-primary">
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        {/* Light overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center">

<span className="ml-2">
<svg width="32" height="34" viewBox="0 0 32 34" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M7.857 3.5646C5.478 2.2716 2.625 3.9786 2.625 6.5481V27.4491C2.625 30.0201 5.478 31.7256 7.857 30.4326L27.075 19.9821C29.475 18.6771 29.475 15.3201 27.075 14.0166L7.857 3.5646ZM0.375 6.5481C0.375 2.1906 5.1255 -0.482404 8.9325 1.5891L28.1505 12.0396C32.1165 14.1966 32.1165 19.8006 28.1505 21.9576L8.9325 32.4081C5.1255 34.4781 0.375 31.8081 0.375 27.4491V6.5481Z" fill="black"/>
</svg>
</span>

          </div>
        </div>
      </div>
      <div className="p-4 pb-5">
        <h3 className="font-semibold text-xl text-left text-primary">
          {video.title}
        </h3>
        <div className="flex justify-between items-center mt-2">
          <p className="text-secondary text-lg">{video.category}</p>
          <p className="text-primary text-base bg-[#EAEAEAE8] px-3 py-1 rounded-full">
            {video.duration}
          </p>
        </div>
      </div>
    </div>
  );
};

const VideoLibrary = () => {
  return (
    <section className="bg-white p-8 md:p-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-[40px] font-semibold mb-4 text-primary">
            Video Library
          </h2>
          <p className="text-secondary">
            The Video Library brings the beer industry to life through engaging
            visual content. From brewery tours to expert interviews and
            historical documentaries, this section offers a dynamic way to learn
            and stay inspired.
          </p>
        </div>

        {/* Featured Video - Full Width */}
        <FeaturedVideoCard video={featuredVideo} />

        {/* Remaining Videos - 2 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videoData.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoLibrary;
