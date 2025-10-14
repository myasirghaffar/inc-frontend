import { useForm } from "react-hook-form";
import { useState } from "react";
import { FaGoogle, FaFacebookF, FaApple, FaMobileAlt } from "react-icons/fa";
import { login_img } from "../../assests/images/images";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loggedIn } from "../../redux/AuthSlice";
import { toast } from "react-toastify";
import signupimg from "../../assests/images/signupimg.jpg";
import TitleWithUnderline from "../../components/TitleWithUnderline";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";



export default function LoginPage() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const [showPassword, setShowPassword] = useState(false);
    const [loginUser, { isLoading: loginUserLoading }] = useLoginUserMutation();
    const onSubmit = (values) => {
        const data = {
            email: values?.email,
            password: values?.password,
        };

        loginUser({ data: data })
            .unwrap()
            .then((payload) => {
                // if (payload.success) {
                const response = {
                    token: payload?.token,
                    user: payload?.user,
                };
                console.log("data in response", response)
                dispatch(loggedIn(response));
                // console.log("data in res", response)
                // navigate(response?.user?.role == 'ADMIN' ? '/dashboard' : response?.user?.role == 'TRAVELLER' ? "/travel-packing" : '/profile');
                navigate("/")
                // toast.success("Logged In Successfully");
                // } else {
                toast.success(payload?.message);
                // }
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
        <div className="min-h-screen grid md:grid-cols-2 grid-cols-1 bg-primary p-4">
            {/* Left Section - Form */}
            <div className="bg-primary flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <h2 className="text-white md:text-3xl text-2xl font-semibold text-center mb-5">
                        Account Login
                    </h2>
                    <p className="text-white text-base font-normal text-center mb-6">
                    Ready to shape the beer industry? Log in to access exclusive insights
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Email Field */}
                        <div>
                            <label className="text-white text-[13px]">Email Address</label>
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
                                className="w-full px-4 mt-1  gami_card border border-[#ACB5BB] rounded-xl 2xl:h-[3.8rem] h-14 text-white focus:outline-none focus:border-[#ACB5BB]"
                            />
                            {errors.email && (
                                <p className="text-red-400 text-sm">{errors.email.message}</p>
                            )}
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
                        >
                            Sign In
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
                        Don't have an account !                        <Link to="/sign-up" onClick={handleScrollToTop} className="text-white underline">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right Section - Image & Content */}
            {/* <div className="rounded-xl">
                <div className="relative rounded-xl h-screen flex justify-center items-center">
                    <img src={logo} className=" absolute top-2 left-2" alt="logo" />
                    <img
                        src={signupimg}
                        alt="Team Work"
                        className="w-full h-full object-cover rounded-xl"
                    />
                    <div className="absolute bottom-16 left-1/2 translate-x-[-50%] backdrop_filter p-4 border border-[#FFFFFFB2] rounded-lg text-white max-w-md">
                        <h3 className="font-semibold text-base">
                            Empowering Progress In The Beer Industry:
                        </h3>
                        <p className="text-sm text-white font-normal">
                            Lorem ipsum dolor sit amet consectetur. Cum cum tristique ac sed
                            fermentum curabitur vel aenean cras. Nunc nibh interdum.
                        </p>
                        <div className="flex mt-2">
                            <img
                                src={login_img}
                                alt="User1"
                                className="w-8 h-8 rounded-full border-2 border-primary"
                            />
                            <img
                                src={login_img}
                                alt="User2"
                                className="w-8 h-8 rounded-full border-2 border-primary -ml-2"
                            />
                            <img
                                src={login_img}
                                alt="User3"
                                className="w-8 h-8 rounded-full border-2 border-primary -ml-2"
                            />
                            <button className="bg-primary w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white -ml-2">
                                +
                            </button>
                        </div>
                    </div>
                </div>
            </div> */}
            <div className="flex items-center justify-center rounded-3xl bg-cover bg-center bg-no-repeat " style={{ backgroundImage: `url(${signupimg})`}}>
                <div className="rounded-3xl 2xl:p-12 p-8 w-full h-full bg-[#474c4f]/60 flex items-center justify-center ">
                    <div className="w-full max-w-lg bg-gradient-to-b from-gray-900 to-gray-800 2xl:p-6 p-4 rounded-xl text-white">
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
                            <div className="flex mt-2">
                            <img
                                src={login_img}
                                alt="User1"
                                className="w-8 h-8 rounded-full border-2 border-primary"
                            />
                            <img
                                src={login_img}
                                alt="User2"
                                className="w-8 h-8 rounded-full border-2 border-primary -ml-2"
                            />
                            <img
                                src={login_img}
                                alt="User3"
                                className="w-8 h-8 rounded-full border-2 border-primary -ml-2"
                            />
                            <button className="bg-primary w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white -ml-2">
                                +
                            </button>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
