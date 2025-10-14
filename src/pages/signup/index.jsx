import { useForm } from "react-hook-form";
import { useState } from "react";
import { FaGoogle, FaFacebookF, FaApple, FaMobileAlt } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";
import TitleWithUnderline from "../../components/TitleWithUnderline";
import { useRegisterUserMutation } from "../../services/Api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { PiCaretDownFill } from "react-icons/pi";
import signupimg from "../../assests/images/signupimg.jpg";


export default function SignUpPage() {
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const [showPassword, setShowPassword] = useState(false);
    const [registerUser, { isLoading: registerUserLoading }] = useRegisterUserMutation();

    const onSubmit = (values) => {

        const data = {
            email: values?.email,
            password: values?.password,
            firstName: values?.firstName,
            lastName: values?.lastName,
            nationality: values?.nationality,
            phoneNumber: values?.phoneNumber,
            gender: values?.gender,
        };

        registerUser({ data: data })
            .unwrap()
            .then((payload) => {
                if (payload.success) {
                    navigate("/login");
                    toast.success("Sign Up Successfully");
                } else {
                    toast.error(payload?.message);
                }
            })
            .catch((error) => {
                toast.error(error?.data?.message);
            });
    };

    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth", // Adds a smooth scrolling effect
        });
    };

    return (
        <div className="min-h-screen grid md:grid-cols-2 grid-cols-1 bg-[#0A2342] gap-4 p-4">
            {/* Left Section - Form */}
            <div className="flex items-center justify-center">
                <div className="w-full max-w-lg py-2">
                    <h2 className="text-white md:text-3xl text-2xl font-semibold text-center mb-5">
                        Create an Account
                    </h2>
                    <p className="text-white text-base font-normal text-center mb-6">
                    Excited to shape the future of the beer industry? Sign up now to unlock exclusive access
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Email Field */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-white text-[13px]">First Name</label>
                                <input
                                    type="text"
                                    {...register("firstName", { required: "First name is required" })}
                                    placeholder="Enter First Name"
                                    className="w-full px-4 mt-1  gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white focus:outline-none focus:border-[#ACB5BB]"
                                />
                                {errors.firstName && (
                                    <p className="text-red-400 text-sm">{errors.firstName.message}</p>
                                )}
                            </div>
                            <div>
                                <label className="text-white text-[13px]">Last Name</label>
                                <input
                                    type="text"
                                    {...register("lastName", { required: "Last name is required" })}
                                    placeholder="Enter Last Name"
                                    className="w-full px-4 mt-1  gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white focus:outline-none focus:border-[#ACB5BB]"
                                />
                                {errors.lastName && (
                                    <p className="text-red-400 text-sm">{errors.lastName.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Email and phone Field */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-white text-[13px]">Email</label>
                                <input
                                    type="email"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                            message: "Enter a valid email address",
                                        },
                                    })}
                                    placeholder="Enter your email"
                                    className="w-full px-4 mt-1 gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white focus:outline-none focus:border-[#ACB5BB]"
                                />
                                {errors.email && (
                                    <p className="text-red-400 text-sm">{errors.email.message}</p>
                                )}
                            </div>
                            
                            <div>
                                <label className="text-white text-[13px]">Phone</label>
                                <input
                                    type="tel"
                                    {...register("phoneNumber", {
                                        required: "Phone number is required",
                                        pattern: {
                                            value: /^[0-9]{10}$/,
                                            message: "Enter a valid phone number",
                                        },
                                    })}
                                    placeholder="Enter your phone"
                                    className="w-full px-4 mt-1 gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white focus:outline-none focus:border-[#ACB5BB]"
                                />
                                {errors.phoneNumber && (
                                    <p className="text-red-400 text-sm">{errors.phoneNumber.message}</p>
                                )}
                            </div>
                        </div>
                        {/*Degree level of interest*/}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-white text-[13px]">Degree level of interest</label>
                            <div className="relative">
                                <select
                                    {...register("degreeLevel")}
                                    className="w-full px-4 mt-1 gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white/40 focus:outline-none focus:border-[#ACB5BB] appearance-none"
                                >
                                    <option value="" className="text-black bg-white">Please Select...</option>
                                    <option value="highschool" className="text-black bg-white">High School</option>
                                    <option value="bachelor" className="text-black bg-white">Bachelor</option>
                                    <option value="master" className="text-black bg-white">Master</option>
                                    <option value="doctorate" className="text-black bg-white">Doctorate</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <PiCaretDownFill className=" w-4 h-4 text-white text-lg" />
                                </div>
                            </div>
                        </div>
                        {/* program of interest */}
                        <div>
                            <label className="text-white text-[13px]">Program of interest</label>
                            <div className="relative">
                                <select
                                    {...register("programOfInterest")}
                                    className="w-full px-4 mt-1 gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white/40 focus:outline-none focus:border-[#ACB5BB] appearance-none"
                                >
                                    <option value="" className="text-black bg-white">Please Select...</option>
                                    <option value="business" className="text-black bg-white">Business</option>
                                    <option value="technology" className="text-black bg-white">Technology</option>
                                    <option value="health" className="text-black bg-white">Health</option>
                                    <option value="arts" className="text-black bg-white">Arts</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <PiCaretDownFill className="w-4 h-4 text-white text-lg" />
                                </div>
                            </div>
                        </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* zip code */}
                            <div>
                                <label className="text-white text-[13px]">Zip Code</label>
                                <input
                                    type="text"
                                    {...register("zipCode", {
                                        required: "Zip code is required",
                                    })}
                                    placeholder="Enter zip code"
                                    className="w-full px-4 mt-1 gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white/40 focus:outline-none focus:border-[#ACB5BB]"
                                />
                                {errors.zipCode && (
                                    <p className="text-red-400 text-sm">{errors.zipCode.message}</p>
                                )}
                            </div>
                            {/* are you affliate with U.S militry? */}
                            <div>
                            <label className="text-white text-[13px] cursor-help" title="Are you affiliated with the U.S military?">
                                    Military Affiliation?
                                </label>
                            <div className="relative">
                                <select
                                    {...register("militaryAffiliate")}
                                    className="w-full px-4 mt-1 gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white/40 focus:outline-none focus:border-[#ACB5BB] appearance-none"
                                >
                                    <option value="" className="text-black bg-white">Please Select...</option>
                                    <option value="yes" className="text-black bg-white">Yes</option>
                                    <option value="no" className="text-black bg-white">No</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <PiCaretDownFill className="w-4 h-4 text-white text-lg" />
                                </div>
                            </div>
                        </div>
                        </div>       

                        {/* Password Field */}
                        <div>
                            <label className="text-white text-[13px]">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 8,
                                            message: "Password must be at least 8 characters",
                                        },
                                        pattern: {
                                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                                            message:
                                                "Must include uppercase, lowercase, and a number",
                                        },
                                    })}
                                    placeholder="Password"
                                    className="w-full px-4 py-2 mt-1  gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white focus:outline-none focus:border-[#ACB5BB]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-1/2  translate-y-[-50%] transform text-[#ACB5BB]"
                                >
                                    {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-400 text-sm">{errors.password.message}</p>
                            )}
                        </div>

                        {/* Forgot Password */}
                        <div className="text-right">
                            <Link to="#" className="text-white text-md font-semibold">
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full 2xl:h-[3.8rem] h-14 bg-white text-[#0A2342] py-2 rounded-md font-semibold"
                            disabled={registerUserLoading}
                        >
                            {registerUserLoading ? 'Creating Account' : 'Register Account'}
                        </button>
                    </form>

                    {/* Social Login */}
                    <div className="mt-6 text-center text-white">
                        <p className="flex justify-center items-center gap-5" > <span className="w-10 h-[2px] bg-white" ></span> or <span className="w-10 h-[2px] bg-white" ></span></p>
                        <div className="flex justify-center space-x-4 mt-5">
                            <button className="gami_card w-16 h-12 flex justify-center items-center p-2 rounded-md">
                                <FaGoogle className="text-white" />
                            </button>
                            <button className="gami_card w-16 h-12 flex justify-center items-center p-2 rounded-md">
                                <FaFacebookF className="text-white" />
                            </button>
                            <button className="gami_card w-16 h-12 flex justify-center items-center p-2 rounded-md">
                                <FaApple className="text-white" />
                            </button>
                            <button className="gami_card w-16 h-12 flex justify-center items-center p-2 rounded-md">
                                <FaMobileAlt className="text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Signup Link */}
                    <p className="text-white text-center mt-4">
                        Already have an account?                        <Link to="/login" onClick={handleScrollToTop} className="text-white underline">
                            Login
                        </Link>
                    </p>
                </div>

            </div>

            {/* Right Section - Image & Content */}
            <div className="flex items-center justify-center rounded-3xl bg-cover bg-center bg-no-repeat " style={{ backgroundImage: `url(${signupimg})`}}>
                <div className="rounded-3xl 2xl:p-12 p-8 w-full h-full bg-[#474c4f]/60 flex items-center justify-center ">
                    <div className="w-full max-w-lg bg-gradient-to-b from-gray-900 to-gray-800 2xl:p-6 p-4 rounded-xl text-white text-md">
                        <TitleWithUnderline title={`The INC WEB`} align="left" />
                        <h3 className="font-semibold text-md md:text-[28px] 2xl:my-6 my-3">
                            Empowering Progress In The Beer Industry:
                        </h3>
                        <p className="text-md text-white">
                            Lorem ipsum dolor sit amet consectetur. Cum cum tristique ac sed
                            fermentum curabitur vel aenean cras. Nunc nibh interdum.
                        </p>

                        {/* Slider Buttons */}
                        <div className="flex space-x-4 mt-6">
                            <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/40 transition-colors px-3 py-3 rounded-lg flex items-center justify-center">
                                <FaArrowLeftLong className="text-white" />
                            </button>
                            <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/40 transition-colors px-3 py-3 rounded-lg flex items-center justify-center">
                                <FaArrowRightLong className="text-white" />
                            </button>
                        </div>

                        {/* Additional Content Card */}
                        <div className="bg-white/10 backdrop-blur-md border border-white/40 rounded-2xl p-8 mt-8">
                            <h4 className="font-semibold text-lg text-white mb-3">
                                Empowering Progress In The Beer Industry:
                            </h4>
                            <p className="text-sm text-white/80 leading-relaxed">
                                Lorem ipsum dolor sit amet consectetur. Cum cum tristique ac sed
                                fermentum curabitur vel aenean cras. Nunc nibh interdum.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
