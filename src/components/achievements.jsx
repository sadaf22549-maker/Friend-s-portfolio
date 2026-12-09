
import React from "react";

import achievement1 from "../assets/icons/achievement-1.jpg";
import achievement2 from "../assets/icons/achievement-2.jpg";
import achievement3 from "../assets/icons/achievement-3.jpg";
import achievement4 from "../assets/icons/achievement-4.jpg";
import achievement5 from "../assets/icons/achievement-5.jpg";
import achievement6 from "../assets/icons/achievement-6.jpg";

const achievements = [
  {
    id: 1,
    title: "NASA Space Apps Challenge",
    category: "Global Hackathon",
    year: "2026",
    description:
      "Participated in NASA Space Apps Challenge, developing an interactive educational experience through storytelling and space exploration.",
    image: achievement1,
  },
  {
    id: 2,
    title: "Web Development",
    category: "Technical Achievement",
    year: "2026",
    description:
      "Built interactive web experiences using modern frontend technologies, animations and creative design.",
    image: achievement2,
  },
  {
    id: 3,
    title: "Creative Projects",
    category: "Project Showcase",
    year: "2026",
    description:
      "Designed and developed creative digital projects focused on user experience and innovative solutions.",
    image: achievement3,
  },
  {
    id: 4,
    title: "AI & Machine Learning",
    category: "Technical Learning",
    year: "2026",
    description:
      "Explored Python, machine learning and artificial intelligence through practical learning and experimentation.",
    image: achievement4,
  },
  {
    id: 5,
    title: "Team Collaboration",
    category: "Collaboration",
    year: "2026",
    description:
      "Collaborated with a multidisciplinary team to transform creative ideas into meaningful digital products.",
    image: achievement5,
  },
  {
    id: 6,
    title: "Creative Exploration",
    category: "Personal Growth",
    year: "2026",
    description:
      "Continuously explored new technologies, creative approaches and modern development techniques.",
    image: achievement6,
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="w-full bg-transparent px-[5%] py-24"
    >
      <div className="mx-auto w-full max-w-[1400px]">

        {/* Header */}

        <div className="mb-12">
          <span className="mb-4 inline-block text-xs font-bold tracking-[3px] text-gray-500">
            MY JOURNEY & MILESTONES
          </span>

          <h2 className="mb-4 text-4xl font-extrabold text-black md:text-5xl lg:text-6xl">
            Achievements<span className="text-indigo-600">.</span>
          </h2>

          <p className="max-w-[550px] text-sm leading-7 text-gray-600 md:text-base">
            A collection of milestones, experiences and accomplishments
            that represent my journey.
          </p>
        </div>

        {/* Achievements Grid */}

        <div className="grid w-full grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-2 md:gap-7">

          {achievements.map((item) => (
            <article
              key={item.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-[0_18px_45px_rgba(0,0,0,0.09)]"
            >

              {/* Image Container */}

              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-100">

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Year Badge */}

                <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold text-black shadow-sm sm:right-4 sm:top-4 sm:px-4 sm:py-2 sm:text-xs">
                  {item.year}
                </span>

              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-3 sm:p-5 md:p-7">

                <span className="mb-2 text-[9px] font-bold uppercase tracking-[0.8px] text-indigo-600 sm:mb-3 sm:text-[11px] sm:tracking-[1.2px]">
                  {item.category}
                </span>

                <h3 className="mb-2 text-sm font-bold leading-snug text-black sm:mb-3 sm:text-lg md:text-[22px]">
                  {item.title}
                </h3>

                <p className="text-xs leading-5 text-gray-600 sm:text-sm sm:leading-7">
                  {item.description}
                </p>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Achievements;
