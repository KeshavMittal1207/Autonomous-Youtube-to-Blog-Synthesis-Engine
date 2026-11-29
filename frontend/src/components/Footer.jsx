import React from "react";

const Footer = () => {
  return (
    <footer className="h-fit bg-gray-100 px-4 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-10 pb-8">
        {/* Brand & Description */}
        <div className="w-full lg:max-w-md">
          <img
            src="/logo.png"
            alt="Autonomous YouTube-to-Blog Synthesis Engine logo"
            className="h-16 sm:h-20 lg:h-24 w-auto object-contain mb-3"
          />
          <p className="text-gray-600 font-semibold text-sm sm:text-base lg:text-lg leading-relaxed">
            An AI-powered autonomous agent that instantly transforms any YouTube
            video link into SEO-optimised, publication-ready articles.
          </p>
          <p className="text-gray-600 text-xs sm:text-sm lg:text-base font-semibold mt-2">
            Powered by LangGraph & Llama 3.1 for absolutely Free
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px lg:w-px lg:h-52 bg-gray-300 shrink-0" />

        {/* Community Links */}
        <div className="w-full lg:w-auto flex flex-col items-start lg:items-center">
          <div className="w-full lg:w-auto">
            <p className="text-black font-bold text-base sm:text-lg">
              Community
            </p>
            <div className="flex flex-wrap lg:flex-col gap-x-5 gap-y-2 mt-2">
              <p className="text-gray-800 text-sm sm:text-base font-semibold">
                YouTube
              </p>
              <p className="text-gray-800 text-sm sm:text-base font-semibold">
                X
              </p>
              <p className="text-gray-800 text-sm sm:text-base font-semibold">
                Facebook
              </p>
              <p className="text-gray-800 text-sm sm:text-base font-semibold">
                LinkedIn
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px lg:w-px lg:h-52 bg-gray-300 shrink-0" />

        {/* Discover Links */}
        <div className="w-full lg:w-auto lg:pr-8">
          <p className="text-black font-bold text-base sm:text-lg">Discover</p>
          <div className="flex flex-wrap lg:flex-col gap-x-5 gap-y-2 mt-2">
            <p className="text-gray-800 text-sm sm:text-base font-semibold">
              Home
            </p>
            <p className="text-gray-800 text-sm sm:text-base font-semibold">
              About
            </p>
            <p className="text-gray-800 text-sm sm:text-base font-semibold">
              Contact Us
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Divider & Copyright */}
      <div className="max-w-7xl mx-auto">
        <div className="w-full h-px bg-gray-300" />
        <p className="text-center font-semibold mt-4 text-xs sm:text-sm text-gray-800">
          © 2026 Autonomous YouTube-to-Blog Synthesis Engine
        </p>
      </div>
    </footer>
  );
};

export default Footer;
