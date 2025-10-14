const TestimonialCard = ({ image, name, role, text }) => {
    return (
        <div className="bg-[#F9F9F9] p-6 shadow-lg text-center max-w-sm relative">
            {/* Profile Image with Border Design */}
            <div className="absolute left-1/2 transform -translate-x-1/2 -top-12 testimnial_img rounded-lg">
                <div className="rounded-lg shadow-lg testimnial_img p-1">
                    <img className="w-24 h-24 rounded-lg" src={image} alt={name} />
                </div>
            </div>

            <div className="flex flex-col gap-2 py-8">
                <p className="mt-10 font-normal text-sm text-secondary">{text}</p>
                <h3 className="font-semibold text-lg text-primary mt-3">{name}</h3>
                <p className="text-base font-normal text-[#515264">{role}</p>
            </div>


            {/* Bottom Line for Design */}
            <div className="w-16 h-1 bg-[#2D5694] bg-opacity-[0.3] left-1/2 transform -translate-x-1/2 absolute bottom-0 mx-auto mt-4"></div>
        </div>
    );
};

export default TestimonialCard;
