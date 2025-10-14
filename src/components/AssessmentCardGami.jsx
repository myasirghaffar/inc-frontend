import { Link } from "react-router-dom";

const AssessmentCardGami = ({ icon, title, recomention, link }) => {
    return (
        <div className="rounded-xl p-6 flex flex-col items-center gami_card text-white shadow-lg transition hover:scale-105 relative">
            {recomention && (
                <div className="bg-primary px-4 py-[2px] text-xs font-normal w-fit absolute top-2 left-0">
                    Recomended
                </div>
            )}
            <div className="bg-primary p-4 w-24 rounded flex justify-center mt-3">
                <img src={icon} alt={title} />
            </div>
            <h3 className="text-xl text-white font-semibold text-center my-2">{title}</h3>
            <Link to={link} className=" px-4 py-2 bg-[#153859] text-xs rounded-lg hover:bg-gray-600 transition">
                {recomention ? 'Start' : 'Select'}
            </Link>
        </div>
    );
};

export default AssessmentCardGami;
