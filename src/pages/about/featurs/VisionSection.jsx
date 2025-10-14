import { missionImg, cross } from "../../../assests/images/images";
import TitleWithUnderline from "../../../components/TitleWithUnderline";

const VisionSection = () => (
  <section className="relative flex flex-col lg:flex-row items-center lg:items-stretch justify-center lg:justify-between lg:justify-start py-12 px-6 lg:ps-0 lg:pe-16  bg-white  lg:gap-0">
    <img
      src={cross || "/placeholder.svg"}
      className="absolute top-5 lg:top-6 right-6 "
      alt="cross"
    />
    <img
      src={missionImg || "/placeholder.svg"}
      alt="Mission"
      className="mt-6 lg:mt-0 lg:mr-8 rounded-xl lg:rounded-r-xl order-2 lg:order-1 w-full lg:w-[539px] lg:min-h-[659px] object-cover z-[10] justify-self-start"
    />
    <div className="lg:w-1/2 flex flex-col justify-center order-1 lg:order-2">
      <TitleWithUnderline title={`Our Vision`} align="left" />

      {/* <h4 className="text-[#FF9900] font-semibold mb-2 text-[18px]">Our Mission</h4> */}
      <h2 className="text-xl md:text-[40px] font-semibold mb-6 mt-6 text-[#031F42] leading-tight">
        Founder & Vision Behind INC Web
      </h2>
      <p className="text-[#5B6D84] text-[16px] font-normal leading-relaxed">
        With over 40 years of experience in the U.S. Beer Industry and beverage,
        Gregory A. Hopkins founded INC Web to create a central hub for learning,
        collaboration, and growth. Drawing on decades of hands-on experience, he
        recognized the need for a unified platform where professionals could
        develop skills, gain insights, and drive success across the industry.
      </p>
      <p className="text-[#5B6D84] text-[16px] font-normal leading-relaxed mt-[24px]">
        INC Web reflects his lifelong commitment to continuous improvement,
        leadership development, and fostering a stronger, more connected beer
        community.
      </p>
      <h3 className="text-[1.5rem] font-regular text-primary leading-[2.125rem] mt-[24px]">
        Uniting the Beer Industry for a Thriving, Innovative Future
      </h3>
      <p className="text-[#5B6D84] text-[16px] font-normal leading-relaxed mt-[24px]">
        To create a unified and thriving U.S. beer where every
        stakeholder—brewers, distributors, retailers, vendors and
        consumers—embrace continuous learning as the foundation for sustainable
        growth, innovation, and shared future success.
      </p>
    </div>
  </section>
);

export default VisionSection;
