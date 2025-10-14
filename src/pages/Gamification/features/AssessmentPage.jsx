
import { FaClipboardList, FaUsers, FaFileAlt, FaMicrophone, FaCheckCircle } from "react-icons/fa";
import AssessmentCardGami from "../../../components/AssessmentCardGami";
import TitleWithUnderline from "../../../components/TitleWithUnderline";
import { editor, self_awareness, speak, testing } from "../../../assests/icons/icons";
import { assessmentsData } from "../../../utils/data";
import { useGetDiagnosticsQuery } from "../../../services/Api";
import Spiner from "../../../components/spinner";



const AssessmentPage = () => {
    const { data, isLoading, isError } = useGetDiagnosticsQuery();
    console.log("data in data", data);
    return (
        <div className="min-h-screen bg-primary text-center py-20 px-4">
            <TitleWithUnderline title={`Gamification`} />
            <h2 className="text-4xl font-semibold  mt-6 text-white">Start Assessment</h2>
            <p className="text-sm text-white font-normal my-5 max-w-lg mx-auto">
                Lorem ipsum dolor sit amet consectetur. Elementum nunc libero aliquam faucibus neque.
            </p>
            {isLoading ?
                <div className="relative h-[70vh]">
                    <Spiner />
                </div>
                :
                <>
                    {data?.length == 0 ? <p className="text-white text-sm font-semibold">No Assessment Available</p> :
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 container gap-6 mt-8  mx-auto">
                                {data?.map((item) => (
                                    <AssessmentCardGami key={item?._id} title={item.type} icon={testing} link={`/startquiz/${item?._id}`} />
                                ))}
                            </div>
                        </>
                    }
                </>

            }
        </div>
    );
};

export default AssessmentPage;
