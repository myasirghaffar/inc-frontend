import { Beer, Facebook, Twitter, Youtube, Linkedin, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { bottomLines, bottomRing, cross, logo, ring } from '../assests/images/images';

const Footer = () => {
    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
        <footer className="bg-[#153859] text-white relative overflow-hidden py-2 md:py-12">
            {/* Background Image - Left Side */}
            <div
                className="absolute left-1 bottom-1 md:left-0 md:bottom-10 w-[200px] h-[200px] md:w-[300px] md:h-[300px]"
                style={{
                    backgroundImage: `url('${ring}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Cross Icon - Top Right */}
            <div className="absolute top-2 right-2 md:top-10 md:right-20 text-gray-700">
                <img src={cross} className="w-6 h-6 md:w-8 md:h-8" />
            </div>

            {/* Main Footer Content */}
            <div className="mx-auto px-4 py-6 md:py-16 relative z-10 pr-4 md:pr-[4.375rem]">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-12">
                    {/* Logo and Description Section */}
                    <div className="md:col-span-2 w-[85%]">
                        <div className="flex items-center mb-2">
                            <img src={logo} className='w-24' alt="" />
                        </div>
                        <p
                            className="text-gray-400 mb-4 sm:text-[0.75rem] text-[0.875rem]"
                            style={{ lineHeight: '1.1875rem' }}
                        >
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit dipisibus blanditiis amet optio fugiat est repellendus iusto quis harum laboriosam nostrum unde distinctio
                        </p>
                        <div
                            className="flex items-center text-gray-400 sm:text-[0.875rem] text-[0.875rem]"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            <span>+012 (345) 678 99</span>
                        </div>
                    </div>

                    {/* Resources Section */}
                    <div className="">
                        <h3 className="font-semibold mb-6 sm:text-[1.125rem] text-[1.125rem]">Resources</h3>
                        <ul className="space-y-4" style={{ lineHeight: '1.875rem' }}>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Lorem ipsum diort</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Lorem ipsumidio</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Lorem ipsum</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Lorem ipsum diort</Link></li>
                        </ul>
                    </div>

                    {/* Company Section */}
                    <div className="">
                        <h3 className="font-semibold mb-6 sm:text-[1.125rem] text-[1.125rem]">Company</h3>
                        <ul className="space-y-4" style={{ lineHeight: '1.875rem' }}>
                            <li><Link to="/about" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">About Us</Link></li>
                            <li><Link to="/contact" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Contact & Support</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Success History</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Setting & Privacy</Link></li>
                        </ul>
                    </div>

                    {/* Quick Links Section */}
                    <div className="">
                        <h3 className="font-semibold mb-6 sm:text-[1.125rem] text-[1.125rem]">Quick Links</h3>
                        <ul className="space-y-4" style={{ lineHeight: '1.875rem' }}>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Premium Support</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Our Services</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">Know Our Team</Link></li>
                            <li><Link to="/" onClick={handleScrollToTop} className="text-gray-400 hover:text-white font-normal sm:text-[0.875rem] text-[0.875rem]">About Us</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-5 md:col-span-2 xl:col-span-1">
                        <h3 className="font-semibold sm:text-[1.125rem] text-[1.125rem]">Follow Us on</h3>
                        <div className="flex space-x-2 md:space-x-3 xl:space-x-2">
                            <Link to="#" className="bg-white text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-colors duration-300">
                                <Facebook className="w-4 h-4 md:w-5 md:h-5 xl:w-5 xl:h-5" />
                            </Link>
                            <Link to="#" className="bg-white text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-colors duration-300">
                                <Twitter className="w-4 h-4 md:w-5 md:h-5 xl:w-5 xl:h-5" />
                            </Link>
                            <Link to="#" className="bg-white text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-colors duration-300">
                                <Youtube className="w-4 h-4 md:w-5 md:h-5 xl:w-5 xl:h-5" />
                            </Link>
                            <Link to="#" className="bg-white text-primary p-2 rounded-full hover:bg-primary hover:text-white transition-colors duration-300">
                                <Linkedin className="w-4 h-4 md:w-5 md:h-5 xl:w-5 xl:h-5" />
                            </Link>
                        </div>
                        <p className="text-gray-400 mb-[2rem] md:mb-0 sm:text-[0.875rem] text-[0.875rem]">© 2023 Senew Tech.</p>
                    </div>
                </div>
            </div>

            {/* Decorative Lines */}
            <div className="absolute bottom-0 right-0">
                <img src={bottomLines} alt="" />
            </div>
        </footer>
    );
};

export default Footer;