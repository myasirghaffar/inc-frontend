import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-start justify-start p-4">
      {/* Main Container */}
      <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 w-full pt-20">
        {/* Left Side - Illustration */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            {/* Background Circle */}
            <div className="w-64 h-64 bg-gray-100 rounded-full flex items-center justify-center">
              {/* Disconnected Plugs Illustration */}
              <svg width="200" height="200" viewBox="0 0 200 200" className="relative">
                {/* Top Plug (Female Receptacle) */}
                <g transform="translate(100, 60)">
                  <rect x="-15" y="-5" width="30" height="10" rx="2" fill="#1e3a8a" />
                  <circle cx="0" cy="0" r="8" fill="#1e3a8a" />
                  <circle cx="-6" cy="0" r="2" fill="white" />
                  <circle cx="6" cy="0" r="2" fill="white" />
                  {/* Wire extending up and right */}
                  <path d="M 0 -8 Q 20 -20 40 -15" stroke="#1e3a8a" strokeWidth="3" fill="none" />
                </g>
                
                {/* Bottom Plug (Male with Prongs) */}
                <g transform="translate(100, 140)">
                  <rect x="-15" y="-5" width="30" height="10" rx="2" fill="#1e3a8a" />
                  <rect x="-8" y="-12" width="4" height="8" rx="1" fill="#1e3a8a" />
                  <rect x="4" y="-12" width="4" height="8" rx="1" fill="#1e3a8a" />
                  {/* Wire extending down and left */}
                  <path d="M 0 8 Q -20 20 -40 15" stroke="#1e3a8a" strokeWidth="3" fill="none" />
                </g>
                
                {/* Spark Lines */}
                <g transform="translate(100, 60)">
                  <path d="M 0 -8 L 5 -13 M 0 -8 L -5 -13 M 0 -8 L 0 -18" stroke="#fbbf24" strokeWidth="2" fill="none" />
                </g>
                <g transform="translate(100, 140)">
                  <path d="M 0 8 L 5 13 M 0 8 L -5 13 M 0 8 L 0 18" stroke="#fbbf24" strokeWidth="2" fill="none" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-6xl md:text-7xl font-bold text-[#1e3a8a] mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1e3a8a] mb-6">
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-md">
            The page you're looking for doesn't exist or has been moved to a different location.
          </p>
          
          {/* Navigation Button */}
          <button
            onClick={() => navigate('/')}
            className="bg-[#1e3a8a] hover:bg-[#1e40af] text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            GO HOME
          </button>
        </div>
      </div>

      {/* Hamburger Menu Icon (Top Left) */}
      <div className="absolute top-8 left-8">
        <div className="w-6 h-6 flex flex-col justify-center space-y-1">
          <div className="w-6 h-1 bg-gray-600 rounded"></div>
          <div className="w-6 h-1 bg-gray-600 rounded"></div>
          <div className="w-6 h-1 bg-gray-600 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default NotFound; 