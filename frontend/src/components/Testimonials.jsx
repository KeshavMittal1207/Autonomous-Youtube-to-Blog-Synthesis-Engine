import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";

const Testimonials = () => {
  const testimonialsArray = [
    {
      id: 1,
      name: "Sarah Jenkins",
      feedback:
        "This engine completely transformed my content workflow. I used to spend hours manually typing out blog posts from my YouTube tutorials. Now, I just paste the link and get a perfectly structured, SEO-optimized article in seconds.",
      image: "/profile_icon_2.jpg",
      work: "Content Writer",
      count: 0,
    },
    {
      id: 2,
      name: "David Chen",
      feedback:
        "The Human-in-the-Loop review is a game changer. The AI does 95% of the heavy lifting, and I can quickly request live revisions before hitting publish. The one-click integration with Dev.to is flawless.",
      image: "/profile_icon_1.jpg",
      work: "Student At MIT",
      count: 1,
    },
    {
      id: 3,
      name: "Eric James",
      feedback:
        "As a technical writer, I was skeptical about AI-generated articles, but the autonomous evaluator-optimizer loops ensure the readability is top-notch. It captures the nuance of complex coding videos perfectly.",
      image: "/profile_icon_3.jpg",
      work: "Technical Writer",
      count: 2,
    },
    {
      id: 4,
      name: "Marcus Thorne",
      feedback:
        "Absolutely brilliant tool. Turning my weekly video updates into high-ranking blog posts has doubled my organic traffic this month. It is truly an autonomous agent that delivers publication-ready results.",
      image: "/profile_icon_4.jpg",
      work: "Freelancer",
      count: 3,
    },
    {
      id: 5,
      name: "Sourav Patel",
      feedback:
        "The drafting speed is unreal. What used to take my marketing team an entire afternoon is now done in minutes. The markdown formatting is always clean and ready to drop straight into our CMS.",
      image: "/profile_icon_5.jpg",
      work: "Software Engineer",
      count: 4,
    },
  ];
  const [count, setCount] = useState(3);
  return (
    <section className="w-full py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-center font-bold text-3xl sm:text-4xl lg:text-5xl text-black pb-8 sm:pb-10">
          Testimonials
        </h1>

        <div className="flex items-center justify-center gap-3 lg:gap-5">
          {/* Desktop Previous Button */}
          <button
            type="button"
            aria-label="Previous testimonials"
            disabled={count <= 3}
            onClick={() => count > 3 && setCount(count - 1)}
            className={`hidden lg:flex p-2 rounded-full border border-gray-300 transition shrink-0 ${
              count > 3
                ? "text-black hover:bg-gray-100 cursor-pointer"
                : "text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonialsArray.map(
              (data) =>
                data.count < count &&
                data.count >= count - 3 && (
                  <div
                    key={data.id}
                    className="w-full bg-black rounded-xl text-white p-5 sm:p-6 flex flex-col justify-between shadow-md"
                  >
                    <p className="font-semibold text-base sm:text-lg leading-relaxed min-h-[7rem]">
                      {data.feedback}
                    </p>

                    <div>
                      <div className="h-px bg-white/30 my-4 sm:my-5" />
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={data.image}
                          alt={data.name}
                          className="rounded-full h-11 w-11 sm:h-12 sm:w-12 object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h2 className="font-bold text-sm sm:text-base truncate">
                            {data.name}
                          </h2>
                          <p className="text-xs sm:text-sm text-gray-300 truncate">
                            {data.work}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ),
            )}
          </div>

          {/* Desktop Next Button */}
          <button
            type="button"
            aria-label="Next testimonials"
            disabled={count >= 5}
            onClick={() => count < 5 && setCount(count + 1)}
            className={`hidden lg:flex p-2 rounded-full border border-gray-300 transition shrink-0 ${
              count < 5
                ? "text-black hover:bg-gray-100 cursor-pointer"
                : "text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Mobile & Tablet Navigation Buttons */}
        <div className="flex lg:hidden justify-center items-center gap-4 mt-6">
          <button
            type="button"
            aria-label="Previous testimonials"
            disabled={count <= 3}
            onClick={() => count > 3 && setCount(count - 1)}
            className={`p-2.5 rounded-full border border-gray-300 transition ${
              count > 3
                ? "text-black hover:bg-gray-100 cursor-pointer"
                : "text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            aria-label="Next testimonials"
            disabled={count >= 5}
            onClick={() => count < 5 && setCount(count + 1)}
            className={`p-2.5 rounded-full border border-gray-300 transition ${
              count < 5
                ? "text-black hover:bg-gray-100 cursor-pointer"
                : "text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
