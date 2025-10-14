import React from "react";
import { beerMug } from "../../../assests/images/images"; // Replace with actual image path

const BluePrint = () => (
  <div className="bg-[#EAEAEA3D] py-16 px-6 md:px-12 lg:px-20 text-center w-full mx-auto">
    {/* Title */}
   <div className="max-w-5xl mx-auto">
   <h2 className="text-[2.5rem] font-semibold text-[#031F42] mb-8">
      Wrapping Up the Beer Business Blueprint
    </h2>

    {/* Paragraphs */}
    <p className="text-secondary text-[15px] leading-relaxed mb-4">
      The beer industry is more than brewing; it’s an ecosystem as intricate and
      vital as the strands of DNA in every cell. Every supplier, brewer,
      distributor, retailer, and strategist plays a role in producing not just a
      product, but an experience that millions of people enjoy worldwide.
    </p>
    <p className="text-secondary text-[15px] leading-relaxed mb-6">
      Understanding the interconnected nature of these elements allows businesses
      to optimize their operations, build stronger networks, and ultimately,
      thrive in a competitive market.
    </p>

    {/* Highlighted Line */}
    <p className="text-secondary font-semibold text-[1.125rem] leading-relaxed mb-10">
      The next time you raise a glass of beer, consider the robust machinery
      behind it—an organism of well-coordinated parts working together to bring
      that satisfying sip to your table.
    </p>

    {/* Beer Mug Image */}
    <div className="flex justify-center mb-6">
      <img
        src={beerMug}
        alt="Beer Mug"
        className="w-[60px] h-[60px] object-contain"
      />
    </div>

    {/* Closing Line */}
    <h3 className="text-primary font-semibold text-[1.5rem]">
      Cheers to the DNA of the beer business!
    </h3>
   </div>
  </div>
);

export default BluePrint;
