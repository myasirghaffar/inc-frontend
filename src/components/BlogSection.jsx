// import React from "react";

// import BlogCard from "./BlogCard";
// import TitleWithUnderline from "./TitleWithUnderline";
// import { blogs } from "../utils/data";

//  const BlogSection = () => {

//     return (
//         <section className="py-16 sticky z-10">
//             <div className="container mx-auto text-center">

//                 <TitleWithUnderline title={`Our Blogs`} align="center" />
//                 <h2 className="text-5xl font-semibold text-primary mt-6">Featured Resources222</h2>
//                 <p className="mt-4 font-normal text-sm text-secondary">
//                     Lorem ipsum dolor sit amet consectetur. Elementum nunc libero aliquam faucibus neque.
//                 </p>

//                 <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                     {blogs.map((blog) => (
//                         <BlogCard key={blog.id} title={blog.title} des={blog.des} date={blog.date} image={blog.image} insight={false} />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default BlogSection;
import React, { useState } from "react";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi"; 
import { profile, FAQ } from "../assests/images/images"; 
import TitleWithUnderline from "./TitleWithUnderline";

const faqs = [
	{
		question: "Is the platform truly effective for real-world job performance?",
		answer:
			"Absolutely. The INC Web integrates diagnostics, challenges, and result-based tools designed to mirror real-world scenarios. Our learning model isn’t just about theory — it’s about applying practical knowledge to real labor industry workflows.",
	},
	{
		question: "Who can join this INC Web platform?",
		answer:
			"Anyone interested in upskilling or reskilling for real-world industry roles can join the INC Web platform. Whether you are a student, professional, or career switcher, our resources are designed for you.",
	},
	{
		question: "How do I know which path is right for me?",
		answer:
			"You can explore our diagnostic tools and consult with our advisors to find the learning path that best matches your goals and experience.",
	},
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="bg-[#fafbfc] py-12 md:py-16">
            <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-center gap-12 px-6 md:px-12">
                {/* FAQ Left */}
                <div className="flex-1 max-w-lg md:px-0">
                    {/* Replace TitleWithUnderline with FAQ image */}
                    <img src={FAQ} alt="FAQ" className="mb-6 w-32 object-contain" />
                    <h2
                        className="mt-10 mb-16 font-semibold text-[#1a2c47] sm:!text-[2.75rem] leading-tight"
                        style={{
                            fontSize: "1.25rem",
                        }}
                    >
                        <span className="sm:!text-[2.75rem] faq-heading-1440">
                            Frequently Asked <br /> Question’s!
                        </span>
                    </h2>
                    <style>
{`
@media (min-width: 1440px) and (max-width: 1499px) {
  .faq-heading-1440 {
    font-size: 2.68rem !important;
  }
}
`}
                    </style>
                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="bg-white rounded-lg shadow-sm">
                                <button
                                    className="w-full text-left px-6 py-5 font-semibold text-[#1a2c47] flex justify-between items-center focus:outline-none sm:!text-[1rem]"
                                    style={{
                                        fontSize: "1rem",
                                    }}
                                    onClick={() =>
                                        setOpenIndex(idx === openIndex ? null : idx)
                                    }
                                >
                                    <span>{faq.question}</span>
                                    <span className="text-2xl">
                                        {openIndex === idx ? "—" : "+"}
                                    </span>
                                </button>
                                {openIndex === idx && faq.answer && (
                                    <div
                                        className="px-6 pb-5 text-[#5B6D84] font-normal sm:!text-[0.875rem]"
                                        style={{
                                            fontSize: "0.875rem",
                                        }}
                                    >
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center Image */}
                <div className="flex-1 flex justify-center">
                    <img src={profile} alt="Profile" className="" />
                </div>

                {/* Contact Info Right */}
                <div className="flex-1 max-w-xs space-y-3">
                    <div className="flex items-center gap-4">
                        <span className="bg-[#FFD25D] p-2 rounded-lg">
                            <FiPhone className="h-6 w-6 text-[#1a2c47]" />
                        </span>
                        <div>
                            <div
                                className="font-semibold text-[#1a2c47] sm:!text-[1.3125rem]"
                                style={{
                                    fontSize: "1rem", 
                                }}
                            >
                                Phone
                            </div>
                            <div
                                className="text-[#6B7280] sm:!text-[1rem]"
                                style={{
                                    fontSize: "0.875rem", 
                                }}
                            >
                                (414) 687 - 5892
                            </div>
                        </div>
                    </div>
                    <div className="h-1" /> 
                    <div className="flex items-center gap-4">
                        <span className="bg-[#FFD25D] p-2 rounded-lg">
                            <FiMail className="h-6 w-6 text-[#1a2c47]" />
                        </span>
                        <div>
                            <div
                                className="font-semibold text-[#1a2c47] sm:!text-[1.3125rem]"
                                style={{
                                    fontSize: "1rem", 
                                }}
                            >
                                Email
                            </div>
                            <div
                                className="text-[#6B7280] sm:!text-[1rem]"
                                style={{
                                    fontSize: "0.875rem",
                                }}
                            >
                                alma.lawson@example.com
                            </div>
                        </div>
                    </div>
                    <div className="h-1" /> 
                    <div className="flex items-center gap-4">
                        <span className="bg-[#FFD25D] p-2 rounded-lg">
                            <FiMapPin className="h-6 w-6 text-[#1a2c47]" />
                        </span>
                        <div>
                            <div
                                className="font-semibold text-[#1a2c47] sm:!text-[1.3125rem]"
                                style={{
                                    fontSize: "1rem", 
                                }}
                            >
                                Location
                            </div>
                            <div
                                className="text-[#6B7280] sm:!text-[1rem]"
                                style={{
                                    fontSize: "0.875rem", 
                                }}
                            >
                                4140 Parker Rd. Allentown, New Mexico 31134
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
