import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { LuMapPin } from "react-icons/lu";
import { RxEnvelopeClosed } from "react-icons/rx";
import { FiPhone } from "react-icons/fi";
import { FaFacebookF, FaPinterestP, FaTwitter } from "react-icons/fa6";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({ mode: "onBlur" });

  const onSubmit = (data) => {
    reset();
    toast.success("Message sent successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Left: Contact Form */}
        <div className=" md:col-span-2 col-span-1">
          <h2 className="text-5xl font-semibold text-primary mt-6">
            Get In Touch
          </h2>
          <p className="mt-4 font-normal text-sm text-secondary">
            Have a question or just want to say hi? We'd love to hear from you.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full p-3 border-none bg-[#F5F5F5] font-normal text-sm text-secondary h-12 active:border-none focus:border-none"
                  placeholder="Your Name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email",
                    },
                  })}
                  className="w-full p-3 border-none bg-[#F5F5F5] font-normal text-sm text-secondary h-12 active:border-none focus:border-none"
                  placeholder="Your Email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>
            <div>
              <input
                type="text"
                {...register("subject", { required: "Subject is required" })}
                className="w-full p-3 border-none bg-[#F5F5F5] font-normal text-sm text-secondary h-12 active:border-none focus:border-none"
                placeholder="Subject"
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.subject.message}
                </p>
              )}
            </div>
            <div>
              <textarea
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message should be at least 10 characters",
                  },
                })}
                className="w-full p-3 border-none bg-[#F5F5F5] font-normal text-sm text-secondary  active:border-none focus:border-none h-32"
                placeholder="Enter Your Message"
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              className={`border-2 border-primary bg-primary text-white px-6 py-3 mt-6 rounded-md hover:bg-primary hover:border-primary transition ${
                isValid
                  ? "bg-primary hover:bg-primary"
                  : "bg-primary cursor-not-allowed"
              }`}
              disabled={!isValid}
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="bg-[#F5F5F5] p-10 h-fit">
          <div className="space-y-4">
            <div className="flex  space-x-3">
              <span className="text-primary mt-1 ">
                <LuMapPin />
              </span>
              <div>
                <h3 className="text-base font-semibold text-primary ">
                  New York Office
                </h3>
                <p className="font-normal text-sm text-secondary">
                  Maypole Crescent 70-80 Upper St
                </p>
                <p className="font-normal text-sm text-secondary">
                  Norwich NR2 1LT
                </p>
              </div>
            </div>

            <div className="flex  space-x-3">
              <span className="text-primary mt-1">
                <RxEnvelopeClosed />
              </span>
              <div>
                <h3 className="text-base font-semibold text-primary">
                  Email Us Directly
                </h3>
                <p className="font-normal text-sm text-secondary">
                  support@INC.com
                </p>
                <p className="font-normal text-sm text-secondary">
                  info@INC.com
                </p>
              </div>
            </div>

            <div className="flex  space-x-3">
              <span className="text-primary mt-1">
                <FiPhone />
              </span>
              <div>
                <h3 className="text-base font-semibold text-primary">Phone</h3>
                <p className="font-normal text-sm text-secondary">
                  + (426) 742 26 44
                </p>
                <p className="font-normal text-sm text-secondary">
                  + (224) 762 442 32
                </p>
                <div className="mt-8">
                  <h3 className="text-base font-semibold text-primary mb-2">
                    Follow Us
                  </h3>
                  <div className="flex space-x-3">
                    <div className="p-2 bg-[#285DA11A] h-10 w-10 rounded flex justify-center items-center transition">
                      <FaFacebookF color="#285DA1" />
                    </div>
                    <div className="p-2 bg-[#03A9F41A] h-10 w-10 rounded flex justify-center items-center transition">
                      <FaTwitter color="#153859" />
                    </div>
                    <div className="p-2 bg-[#D8163F1A] h-10 w-10 rounded flex justify-center items-center transition">
                      <FaPinterestP color="#D8163F" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
