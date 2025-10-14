import React from "react";
import Hero from "../../../../../assests/images/libraryIntro.jpeg";

function IntroDetail() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 my-16 max-w-6xl mx-auto">
      {/* Left */}
      <div className="flex-1 min-w-[260px] md:pr-8">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Sage's Table Master Lead in language.
        </h1>
        <p className="text-[#5B6D84] mb-6">
          Today, we are proud to present the first feature in the Sage’s Table
          series, the documentary Bill Coors, The Will to Live. This moving film
          offers a profound exploration of resilience, mental health, and
          personal growth—all themes that resonate deeply with the spirit of
          continuous learning.
        </p>
        <p className="text-[#5B6D84] mb-6">
          Bill Coors, a legendary figure in the brewing industry, was far more
          than his business achievements—he confronted personal struggles with
          mental health at a time when such issues were rarely discussed. His
          journey became a lifelong quest to understand the human spirit, the
          value of emotional well-being, and the pursuit of a meaningful
          life.The documentary Bill Coors, The Will to Live captures his
          reflections on resilience and growth, serving as both inspiration and
          a call to action
        </p>
      </div>
      {/* Right */}
      <div className="flex-1 flex justify-end mt-8 md:mt-0">
        <img
          src={Hero}
          alt="Futurist"
          className="rounded-lg object-cover w-[447px] h-[372px]"
        />
      </div>
    </div>
  );
}

export default IntroDetail;
