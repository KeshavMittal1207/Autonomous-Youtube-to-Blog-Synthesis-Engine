import { Check, Search } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Test = () => {
  return (
    <section className="w-full bg-black py-12 sm:py-16 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
      <div className="w-full max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-red-600 leading-tight">
          Test Your Video URL Now
        </h1>

        <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-200 max-w-2xl mx-auto mt-3 sm:mt-4">
          Paste any public technical YouTube URL below to trigger the autonomous
          LangGraph synthesis agent.
        </h2>

        <form className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center my-8 sm:my-10 max-w-2xl mx-auto gap-3 sm:gap-0">
          {/* Input Wrapper */}
          <div className="flex items-center flex-1 bg-white border-2 border-gray-300 sm:border-r-0 rounded-full sm:rounded-r-none px-4 py-3.5 sm:py-4">
            <Search size={22} className="text-gray-400 shrink-0 mr-2.5" />
            <input
              type="text"
              placeholder="Paste YouTube video link here"
              className="w-full bg-white outline-none text-sm sm:text-base placeholder:text-gray-600 placeholder:text-sm sm:placeholder:text-base placeholder:font-semibold"
            />
          </div>

          {/* Button Wrapper */}
          <div className="sm:bg-white sm:border-2 sm:border-gray-300 sm:border-l-0 sm:rounded-full sm:rounded-l-none sm:p-1.5 sm:pr-2">
            <Link to="/blog-creation" className="block w-full sm:w-auto">
              <button
                type="button"
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 transition cursor-pointer rounded-full font-semibold text-white py-3.5 sm:py-3 px-6 text-sm sm:text-base whitespace-nowrap"
              >
                Transform to Blog
              </button>
            </Link>
          </div>
        </form>

        <p className="text-gray-200 text-xs sm:text-sm md:text-base font-semibold">
          Powered by LangGraph & Llama 3.1 for absolutely Free
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2.5 font-semibold text-red-600 pt-4 text-sm sm:text-base">
          <div className="flex items-center gap-x-2">
            <Check size={18} className="text-red-600 shrink-0" />
            <span>SEO-Optimised</span>
          </div>
          <div className="flex items-center gap-x-2">
            <Check size={18} className="text-red-600 shrink-0" />
            <span>Autonomous Refinement</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Test;
