import React from "react";

const Features = () => {
  const featureArray = [
    {
      id: 1,
      title: "Evaluator-Optimizer Reflection Pattern",
      description:
        "Automatically critiques generated blog drafts against strict readability and SEO criteria. Weak drafts are routed back to an optimization agent until quality thresholds (Score ≥ 7/10) or maximum iterations are met.",
    },
    {
      id: 2,
      title: "Native LangGraph Human-in-the-Loop (interrupt & Command)",
      description:
        "Execution pauses cleanly at the review state via interrupt(), storing checkpoint memory using MemorySaver. Editors can choose to Publish, Revise, or Stop via native Command(resume=...) calls.",
    },
    {
      id: 3,
      title: "High-Performance Low-Latency Stack",
      description:
        "Powered by Groq LLaMA 3.1-8b-instant, delivering lightning-fast generation cycles in under 3 seconds per iteration.",
    },
  ];
  return (
    <section className="w-full bg-black py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-center text-white text-2xl sm:text-3xl lg:text-4xl font-bold pb-8 sm:pb-10">
          Key Features & Architectural Highlights
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featureArray.map((data) => (
            <div
              key={data.id}
              className="w-full bg-red-600 rounded-xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-bold text-xl sm:text-2xl text-white mb-3 sm:mb-4">
                  {data.title}
                </h2>
                <p className="font-semibold text-sm sm:text-base text-white/95 leading-relaxed">
                  {data.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
