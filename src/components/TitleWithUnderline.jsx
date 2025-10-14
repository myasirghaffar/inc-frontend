import React from "react";
import { underline } from "../assests/images/images";

const TitleWithUnderline = ({ title, align = "center" }) => {
  // Determine text alignment styles
  let textAlignClass = "text-center text-md";
  let imageAlignClass = "mx-auto"; // Center by default

  if (align === "left") {
    textAlignClass = "text-left text-md";
    imageAlignClass = "ml-0";
  } else if (align === "right") {
    textAlignClass = "text-right text-md";
    imageAlignClass = "mr-0";
  }

  return (
    <div className={`w-full ${textAlignClass}`}>
      <h1 className="font-semibold text-[#FFAE5D] text-md md:text-lg">
        {title}
      </h1>
      <img
        src={underline}
        alt="Underline"
        className={`mt-0 ${imageAlignClass}`}
      />
    </div>
  );
};

export default TitleWithUnderline;
