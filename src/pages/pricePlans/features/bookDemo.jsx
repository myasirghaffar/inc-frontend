import React from "react";

const BookDemo = () => (
  <section className="w-full flex justify-center bg-transparent py-12">
    <div className="w-full max-w-5xl bg-primary rounded-lg flex flex-col md:flex-row items-center justify-between px-8 py-12">
      <h2 className="text-white text-2xl md:text-[32px] leading-[42px] font-semibold text-center md:text-left mb-6 md:mb-0">
        Ready to Elevate Your Beer
        <br className="hidden md:block" /> Industry Expertise?
      </h2>
      <div className="flex flex-col md:flex-row gap-4">
        <button className="bg-white text-primary font-semibold rounded-full px-4 py-3 text-[15px] transition hover:bg-gray-100">
          Start Your Free Trial
        </button>
        <button className="bg-transparent border border-white text-white font-semibold rounded-full px-4 py-3 text-[15px] transition hover:bg-white hover:text-primary">
          Schedule a Demo
        </button>
      </div>
    </div>
  </section>
);

export default BookDemo;
