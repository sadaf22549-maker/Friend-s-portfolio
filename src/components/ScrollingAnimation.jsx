
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import project1 from "../assets/icons/project 1.png"
import project2 from "../assets/icons/project 2.png"
import project3 from "../assets/icons/project 3.png"
import project4 from "../assets/icons/project 4.png"
import project5 from "../assets/icons/project 5.png"

gsap.registerPlugin(ScrollTrigger);

// Demo Images
const projects = [
  {
    title: "Creative Development",
    subtitle: "Designing Digital Experiences",
    src: project1,
  },
  {
    title: "Modern Technology",
    subtitle: "Building Future Solutions",
    src: project2,
  },
  {
    title: "Creative Ideas",
    subtitle: "Turning Ideas Into Reality",
    src: project3,
  },
  {
    title: "Digital Innovation",
    subtitle: "Exploring New Possibilities",
    src: project4,
  },
  {
    title: "Future Vision",
    subtitle: "Creating Something Meaningful",
    src: project5,
  },
];

export default function ImagesScrollingAnimation() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      const cards = gsap.utils.toArray(".scroll-image-card");

      if (!cards.length) return;

      // Initial Card Positions
      gsap.set(cards, {
        yPercent: 110,
        scale: 1,
      });

      // First Card Visible
      gsap.set(cards[0], {
        yPercent: 0,
      });

      // Create Animation Timeline
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (cards.length - 1)}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Sequential Image Animation
      cards.forEach((card, index) => {

        if (index === 0) return;

        // Previous card becomes smaller
        timeline.to(
          cards[index - 1],
          {
            scale: 0.92,
            y: -25,
            ease: "none",
            duration: 1,
          },
          index - 1
        );

        // Next card comes from bottom
        timeline.to(
          card,
          {
            yPercent: 0,
            ease: "none",
            duration: 1,
          },
          index - 1
        );

      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        h-screen
        min-h-[550px]
        bg-[#FDFBD4]
        flex flex-col
        items-center
        justify-center
        overflow-hidden
        px-5
      "
    >

      {/* Section Heading */}

      <div className="absolute top-10 md:top-14 text-center z-50">

        <p className="
          text-sm
          tracking-[5px]
          uppercase
          font-semibold
          text-green-700
          mb-3
        ">
          My Creative Journey
        </p>

        <h2 className="
          text-3xl
          md:text-5xl
          font-bold
          text-[#17221C]
        ">
          Selected <span className="text-green-600">Works.</span>
        </h2>

      </div>


      {/* Image Cards Container */}

      <div className="relative w-full max-w-[1400px] h-[65vh] min-h-[380px] max-h-[650px] mt-16">

        {projects.map((project, index) => (

          <div
            key={index}
            className="
              scroll-image-card
              absolute
              inset-0
              w-full
              h-full
              rounded-2xl
              md:rounded-3xl
              overflow-hidden
              bg-[#17221C]
              shadow-[0_20px_60px_rgba(0,0,0,0.18)]
              border border-black/10
            "
            style={{
              zIndex: index + 1,
              transformOrigin: "center top",
            }}
          >

            {/* Project Image */}

            
<img
  src={project.src}
  alt={project.title}
  loading={index === 0 ? "eager" : "lazy"}
  decoding="async"
  className="
    absolute
    inset-0
    w-full
    h-full
    object-cover
  "
  draggable={false}
/>

            {/* Image Overlay */}

            <div className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/80
              via-black/10
              to-transparent
            " />

            {/* Project Information */}

            <div className="
              absolute
              bottom-0
              left-0
              w-full
              p-6
              md:p-10
              text-white
            ">

              <span className="
                text-xs
                md:text-sm
                tracking-[3px]
                uppercase
                text-green-300
                font-medium
              ">
                Project 0{index + 1}
              </span>

              <h3 className="
                text-2xl
                md:text-4xl
                font-bold
                mt-3
              ">
                {project.title}
              </h3>

              <p className="
                text-sm
                md:text-base
                text-gray-200
                mt-2
              ">
                {project.subtitle}
              </p>

            </div>

          </div>

        ))}

      </div>

      {/* Scroll Indicator */}

      <div className="
        absolute
        bottom-7
        flex
        flex-col
        items-center
        gap-2
        text-green-800
      ">

        <span className="
          text-[10px]
          tracking-[4px]
          uppercase
          font-semibold
        ">
          Scroll to Explore
        </span>

        <div className="
          w-[1px]
          h-8
          bg-green-700/50
        " />

      </div>

    </section>
  );
}
