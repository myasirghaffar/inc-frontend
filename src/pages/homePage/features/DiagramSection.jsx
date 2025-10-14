// import React from "react";
// import TitleWithUnderline from "../../../components/TitleWithUnderline";
// import industryIcon from "../../../assests/images/industry.png";
// import NetworkIcon from "../../../assests/images/Network.png";
// import companyIcon from "../../../assests/images/company.png";
// import { bannerBg, net } from "../../../assests/images/images";

// const cardData = [
//   {
//     img: industryIcon,
//     title: "The Beer Industry INC Web Platform",
//     desc: "The Beer Industry INC Web is a premier continuous learning platform tailored to the unique needs of the U.S. Beer Industry. Individuals...",
//     link: "#",
//   },
//   {
//     img: NetworkIcon,
//     title: "The Beer Networks INC Web Platform",
//     desc: "The INC Web Beer Networks Platform is a continuous learning resource dedicated to the unique dynamics of Beer Networks US Beer...",
//     link: "#",
//   },
//   {
//     img: companyIcon,
//     title: "The Beer Company INC Web Platform",
//     desc: "The Beer Company INC Web Platform is your go-to hub for the latest trends, best practices, and innovative strategies in the beer industry...",
//     link: "#",
//   },
// ];

// const DiagramSection = () => {
//   return (
//     <section className="text-center py-16 px-6 md:px-4 bg-[#F9F9F9]">
//       {/* Mobile-only font size overrides */}
//       <style>
//         {`
//                 @media (max-width: 639px) {
//                     .diagram-main-title-mobile { font-size: 1.25rem !important; } /* 20px */
//                     .diagram-banner-title-mobile { font-size: 1.25rem !important; } /* 20px */
//                     .diagram-card-title-mobile { font-size: 1.125rem !important; } /* 18px */
//                     .diagram-card-desc-mobile { font-size: 0.875rem !important; } /* 14px */
//                 }
//                 `}
//       </style>
//       <TitleWithUnderline title="Diagram" />

//       <h2
//         className="font-semibold text-primary mt-6 diagram-main-title-mobile"
//         style={{ fontSize: "2.5rem" }} 
//       >
//         The INC Web - Beer Industry Platforms
//       </h2>

//       <div
//         className="max-w-5xl mx-auto rounded-2xl mt-10 shadow-lg border-0 overflow-hidden"
//         style={{
//           borderLeft: "6px solid #00235C",
//           borderRight: "6px solid #00235C",
//           borderBottom: "20px solid #00235C",
//         }}
//       >
//         {/* Top Banner */}
//         <div
//           className="bg-[#00235C] bg-cover bg-center p-8"
//           style={{ backgroundImage: `url('${bannerBg}')` }}
//         >
//           <h2
//             className="text-center text-white font-bold tracking-wide drop-shadow diagram-banner-title-mobile"
//             style={{ fontSize: "2.5rem" }} 
//           >
//             THE US BEER INDUSTRY
//           </h2>
//         </div>
//         {/* Cards with icons above */}
//         <div className="p-10 bg-white">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {cardData.map((card, idx) => (
//               <div key={idx} className="flex flex-col items-center">
//                 {/* Icon and label */}
//                 <img
//                   src={card.img}
//                   alt={card.label}
//                   className="w-44 h-48 object-contain"
//                 />
//                 <div
//                   className="font-extrabold text-[#15395A] tracking-widest"
//                   style={{ textShadow: "0 2px 0 #fff", fontSize: "1.125rem" }} 
//                 >
//                   {card.label}
//                 </div>
//                 {/* Card */}
//                 <div className="bg-[#F9F9F9] rounded-xl shadow-md px-6 py-6 -mt-2 w-full max-w-xs flex flex-col items-center">
//                   <h3
//                     className="font-semibold mb-2 text-[#031F42] text-center diagram-card-title-mobile"
//                     style={{ fontSize: "1.125rem" }} 
//                   >
//                     {card.title}
//                   </h3>
//                   <p
//                     className="font-normal mb-3 text-[#5B6D84] text-center diagram-card-desc-mobile"
//                     style={{ fontSize: "0.875rem" }} 
//                   >
//                     {card.desc}
//                   </p>
//                   <a
//                     href={card.link}
//                     className="font-normal hover:underline diagram-card-desc-mobile"
//                     style={{ color: "#FFAE5D", fontSize: "0.875rem" }} 
//                   >
//                     Read More
//                   </a>
//                 </div>
//                 {/* Net image outside and further below the card, smaller size */}
//                 <img src={net} alt="net" className="mt-2 w-10 h-7" />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default DiagramSection;
