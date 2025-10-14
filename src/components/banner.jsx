import React from "react";
import { heroBannerBg } from "../assests/images/images";
import { Link } from "react-router-dom";

// Add import for lining.png
import lining from "../assests/images/lining.png";

const Banner = ({ tagLine, title, pageName, parentPage }) => {
  return (
    <div className="h-full relative">
      <img
        src={lining}
        alt="lining"
        className="block sm:hidden absolute top-0 left-0 w-16 h-auto z-0"
      />
      <div
        className="py-10 px-4 text-center min-h-[40vh] flex justify-between flex-col gap-3"
        style={{
          backgroundImage: `url('${heroBannerBg}')`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className=""></div>
        <div className="">
          {/* <TitleWithUnderline title={tagLine} /> */}
          <h2 className="text-[1.25rem] md:text-[3.5rem] font-semibold text-white my-6 max-w-4xl mx-auto">
            {title}
          </h2>
        </div>
        <div className="text-center">
          <div className="flex justify-center items-center gap-2">
            <Link to="/" className="text-white text-xs font-normal">
              {" "}
              Home{" "}
            </Link>
            <span className="text-white text-xs font-normal">.</span>
            {parentPage && (
              <>
                <span className="text-white text-xs font-normal">
                  {parentPage}
                </span>
                <span className="text-white text-xs font-normal">.</span>
              </>
            )}
            <span className="text-[#FFD25D] text-xs font-normal">
              {pageName}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
