import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { cross, visionImg } from "../../../assests/images/images";
import TitleWithUnderline from "../../../components/TitleWithUnderline";

const processCategories = [
  { title: "Corporate Legal & Business Strategy" },
  { title: "Higher Education & Beer Education" },
  { title: "Supply Chain & Operations Leadership" },
  { title: "Ownership/Retail & Distributor Management" },
  { title: "Brewery Ownership" },
  { title: "Technical & Website Design" },
  { title: "Sales & Leadership Development" },
  { title: "Senior People Management" },
];

const MissionSection = () => (
  <section className="relative flex flex-col lg:flex-row items-center lg:items-stretch justify-center lg:justify-between py-12 px-6 lg:ps-16 lg:pe-0 bg-[#F9F9F9] gap-4 lg:gap-0">
    <img
      src={cross || "/placeholder.svg"}
      className="absolute bottom-6 right-6"
      alt="cross"
    />
    <div className="lg:w-1/2 flex flex-col justify-between">
      <TitleWithUnderline title={`Our Mission`} align="left" />
      <h2 className="text-xl md:text-[40px] font-semibold mt-4 mb-2 text-[#1A2B49] leading-tight">
        Advisors & Supporters
      </h2>
      <p className="text-[#5B6D84] text-[16px] font-normal leading-relaxed">
        INC Web is backed by a dedicated network of industry leaders who believe
        in and support its mission. Their expertise spans:
      </p>
      <div className="flex flex-col gap-[2px] my-[10px]">
        {processCategories.map((item, index) => (
          <div className="flex items-center gap-[12px]" key={index}>
            <IoCheckmarkDoneSharp className="text-primary" />
            <p className="font-normal text-[16px] text-[#5B6D84] leading-relaxed">
              {item.title}
            </p>
          </div>
        ))}
      </div>
      <p className="text-[#5B6D84] text-[16px] font-normal leading-relaxed">
        This network ensures INC Web remains practical, relevant, and impactful,
        helping professionals across the beer industry learn, innovate, and
        excel."
      </p>
      <h3 className="text-[1.5rem] font-regular text-primary leading-[2.125rem] mt-[24px]">
        Aligning the Beer Industry Through Learning and Collaboration
      </h3>
      <p className="text-[#5B6D84] text-[16px] font-normal leading-relaxed mt-[24px]">
        To align all stakeholders in the U.S. beer industry through a shared
        commitment to a culture of continuous learning, fostering collaboration,
        innovation, and excellence by building on past successes, addressing
        current priorities, and unlocking future opportunities. 
      </p>
    </div>
    {/* Image remains on the right, after the text content */}
    <img
      src={visionImg || "/placeholder.svg"}
      alt="Mission"
      className="mt-6 lg:mt-0 lg:ms-8 rounded-xl lg:rounded-l-xl w-full lg:w-[539px] object-cover z-[10] justify-self-end"
    />
  </section>
);

export default MissionSection;
