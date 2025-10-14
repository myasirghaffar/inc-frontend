import { testImg, testImg2, testImg3 } from "../assests/images/images";
import TestimonialCard from "./TestimonialCard";
import TitleWithUnderline from "./TitleWithUnderline";


const TestimonialsSection = () => {
    const testimonials = [
        { image: testImg, name: "Jacob Jones", role: "Client, USA", text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit oluptatibus blanditiis amet optio fugiat nisi est repellendus iusto quis harum laboriosam nostrum unde distinctio" },
        { image: testImg2, name: "Albert Flores", role: "Client, USA", text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit oluptatibus blanditiis amet optio fugiat nisi est repellendus iusto quis harum laboriosam nostrum unde distinctio" },
        { image: testImg3, name: "Josh Martin", role: "Client, USA", text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit oluptatibus blanditiis amet optio fugiat nisi est repellendus iusto quis harum laboriosam nostrum unde distinctio" }
    ];

    return (
        <section className="text-center py-20 px-4 ">
            <TitleWithUnderline title={'Testimonials'} align="center" />
            <h2 className="text-5xl font-semibold text-primary mt-6">Perspectives On The INC Web</h2>
            <p className="mt-4 font-normal text-sm text-secondary">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="grid md:grid-cols-3 container mx-auto grid-cols-1 gap-6 mt-20">
                {testimonials.map((testimonial, index) => (
                    <TestimonialCard key={index} {...testimonial} />
                ))}
            </div>
        </section>
    );
};

export default TestimonialsSection;
