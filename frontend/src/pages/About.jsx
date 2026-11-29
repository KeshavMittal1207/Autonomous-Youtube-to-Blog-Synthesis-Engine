import React from "react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Test from "../components/Test";
import Footer from "../components/Footer";
import Profile from "../components/Profile";
import { useSelector } from "react-redux";
import LogOut from "../components/LogOut";

const About = () => {
  const signInButton = useSelector((state) => state.signInButton.value);
  const logOutButton = useSelector((state) => state.logOutButton.value);
  const aboutArray = [
    {
      id: 1,
      title: "Average Synthesis Time",
      description: "< 1m",
    },
    {
      id: 2,
      title: "Manual Copywriting Effort",
      description: "0",
    },
  ];

  const visionArray = [
    {
      id: 1,
      title: "Sub-Second Speed",
      description:
        "Powered by Groq LPUs processing over 300+ tokens per second. We eliminate LLM latency so you can synthesize a 30-minute coding video into structured markdown in seconds.",
    },
    {
      id: 2,
      title: "Reflection Loops",
      description:
        "Unlike simple prompt wrappers that produce generic summaries, our LangGraph agent critiques its own work, evaluates SEO density, and rewrites weak sections autonomously.",
    },
    {
      id: 3,
      title: "Human-in-the-Loop",
      description:
        "You retain complete governance. Interrupt execution nodes, tweak the writing style on the fly with live prompt instructions, and approve final article markdown before it goes live.",
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100">
      <Navbar />

      <main className="w-full pt-10 sm:pt-14">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Revolutionizing Video-to-Text
          </h1>
          <h1 className="text-red-600 text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Content Synthesis
          </h1>

          <p className="max-w-4xl mx-auto text-black text-base sm:text-lg lg:text-2xl font-semibold my-6 sm:my-10 leading-relaxed">
            Transform raw YouTube video links into publication-ready,
            SEO-optimized technical blogs. Powered by an autonomous LangGraph
            evaluator-optimizer reflection loop and millisecond-fast Groq LLaMA
            3.1 inference.
          </p>

          {/* Stats / Highlights Grid */}
          <div className="flex flex-wrap justify-center gap-5 sm:gap-8 max-w-5xl mx-auto">
            {aboutArray.map((data) => (
              <div
                key={data.id}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-72 border-4 border-black rounded-2xl font-bold p-5 sm:p-6 text-center bg-red-500 flex flex-col justify-center"
              >
                <h2 className="text-2xl sm:text-3xl lg:text-4xl mb-2 sm:mb-3 text-black">
                  {data.description}
                </h2>
                <h3 className="text-lg sm:text-xl lg:text-2xl text-black">
                  {data.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-1 w-full bg-black my-10 sm:my-14" />
        </section>

        {/* Vision Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center">
            <span className="px-4 py-1 mb-5 rounded-full inline-flex justify-center items-center text-xs sm:text-sm font-bold bg-red-500 border-2 border-black">
              OUR VISION
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Unlocking Knowledge Trapped in
          </h1>
          <h1 className="text-red-600 text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Video
          </h1>

          <p className="max-w-4xl mx-auto text-black text-base sm:text-lg lg:text-2xl font-semibold my-6 sm:my-10 leading-relaxed">
            Video is the dominant medium for technical education, yet search
            engines and developers rely heavily on written articles, code
            blocks, and searchable documentation. We built this engine to
            eliminate the friction between audio streaming and developer
            publishing.
          </p>

          {/* Vision Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16">
            {visionArray.map((data) => (
              <div
                key={data.id}
                className="w-full min-h-[16rem] border-4 border-red-500 bg-gray-200 text-black rounded-2xl p-6 text-center flex flex-col justify-center"
              >
                <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 underline">
                  {data.title}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed">
                  {data.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <Testimonials />
        <Test />
        <Footer />
      </main>

      {signInButton && <Profile />}
      {logOutButton && <LogOut />}
    </div>
  );
};

export default About;
