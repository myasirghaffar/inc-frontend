import { Link } from "react-router-dom";


const AssessmentCard = ({ icon, title, description, buttonText, link }) => {
    return (
        <div className=" bg-white p-6  shadow-md flex flex-col items-center group text-center hover:bg-white border border-[#E6EFFF] hover:shadow-lg transition hover:cursor-pointer">
            <div className="relative h-[50px] w-[50px] bg-[#F4F9FF] rounded-full group-hover:bg-yellow-400">
                <img src={icon} alt={title} className="w-12 absolute top-1/2 left-2/3 translate-x-[-50%] h-12 mb-3" />
            </div>
            <h4 className="text-2xl font-semibold text-primary mt-8">{title}</h4>
            <p className="text-sm text-secondary font-normal my-5">{description}</p>
            <Link to={link} className="mt-4 min-w-52 bg-transparent text-primary font-normal rounded-md justify-center py-2 px-3 border border-[#031F4259] hover:bg-primary hover:text-white  flex items-center">
                {buttonText}
            </Link>
        </div>

    );
};

export default AssessmentCard;
