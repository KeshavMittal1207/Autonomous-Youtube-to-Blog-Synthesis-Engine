import { Check, Search } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [videoUrl, setVideoUrl] = useState("");
  const navigate = useNavigate();

  const handleTransform = (e) => {
    e.preventDefault();
    navigate("/blog-creation", {
      state: { initialVideoUrl: videoUrl.trim() },
    });
  };

  return (
    <div className="min-h-[30rem] w-full rounded-xl flex flex-col lg:flex-row justify-evenly items-center z-0 gap-8 lg:gap-12 pt-6 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl text-center lg:text-left">
        <h1 className="font-bold text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
          Stop Typing. Start Publishing. Videos to Blogs, Instantly.
        </h1>
        <p className="text-gray-600 font-semibold text-base sm:text-lg lg:text-xl py-4 sm:py-5">
          An AI-powered autonomous agent that instantly transforms any YouTube
          video link into SEO-optimised, publication-ready articles.
        </p>

        <form
          onSubmit={handleTransform}
          className="flex flex-col sm:flex-row items-stretch sm:items-center my-4 max-w-xl mx-auto lg:mx-0 gap-3 sm:gap-0 sm:shadow-md sm:rounded-full"
        >
          {/* Input Wrapper */}
          <div className="flex items-center flex-1 bg-white border-2 border-gray-300 sm:border-r-0 rounded-full sm:rounded-r-none px-4 py-3 sm:py-4 shadow-sm sm:shadow-none">
            <Search size={22} className="text-gray-400 shrink-0 mr-2" />
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Paste YouTube video link or ID..."
              className="w-full bg-white outline-none text-sm sm:text-base placeholder:text-gray-500"
            />
          </div>

          {/* Button Wrapper */}
          <div className="sm:bg-white sm:border-2 sm:border-gray-300 sm:border-l-0 sm:rounded-full sm:rounded-l-none sm:p-1.5 sm:pr-2">
            <button
              type="submit"
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 transition cursor-pointer rounded-full font-semibold text-white py-3.5 sm:py-3 px-6 text-sm sm:text-base whitespace-nowrap shadow-md sm:shadow-sm"
            >
              Transform to Blog
            </button>
          </div>
        </form>

        <p className="text-gray-600 text-xs sm:text-sm font-semibold mt-2">
          Powered by LangGraph Agent Loops & Groq Llama 3.1
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-x-6 lg:gap-x-8 gap-y-2.5 font-semibold text-gray-700 py-4 text-sm sm:text-base">
          <div className="flex items-center justify-center lg:justify-start gap-x-2">
            <Check size={18} className="text-green-600 shrink-0" />
            <span>SEO-Optimised Structure</span>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-x-2">
            <Check size={18} className="text-green-600 shrink-0" />
            <span>Autonomous Reflection & Grading</span>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-x-2">
            <Check size={18} className="text-green-600 shrink-0" />
            <span>Human-in-the-Loop Revision & Dev.to Publishing</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md flex justify-center mt-2 lg:mt-0">
        <img
          src="/heroImage.png"
          alt="AI Engine Illustration"
          className="w-full object-contain drop-shadow-xl"
        />
      </div>
    </div>
  );
};

export default Hero;
