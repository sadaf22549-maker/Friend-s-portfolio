
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

import hackerHero from "../assets/icons/hero.png";

export default function DeveloperSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  
useEffect(() => {
  const ctx = gsap.context(() => {

    const textElements = gsap.utils.toArray(".text-reveal");

   gsap.set(textElements, {
  y: -35,
  opacity: 0,
  visibility: "visible",
  force3D: true,
});

    gsap.set(imageRef.current, {
      x: 50,
      autoAlpha: 0,
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {

          const tl = gsap.timeline();

          // Text animation: Top to Bottom
          tl.to(textElements, {
  y: 0,
  autoAlpha: 1,
  duration: 0.7,
  stagger: 0.12,
  ease: "power2.out",
  force3D: true,
});

          // Image animation
          tl.to(
            imageRef.current,
            {
              x: 0,
              autoAlpha: 1,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.4"
          );

          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();

  }, sectionRef);

  return () => ctx.revert();

}, []);


  return (
    <section id="home"
      ref={sectionRef}
      className="
        developer-section
        relative w-full
        min-h-[650px]
        overflow-hidden
        bg-[#FDFBD4]
        text-[#17221C]
      "
    >

      {/* Main Container */}

      <div
        className="
          relative z-10
          max-w-[1400px]
          mx-auto
          min-h-[650px]
          flex items-center
          px-6 md:px-12 lg:px-16
          py-20
        "
      >

        <div
          className="
            w-full
            grid grid-cols-1
            lg:grid-cols-2
            items-center
            gap-12 lg:gap-16
          "
        >

          {/* LEFT SIDE - TEXT CONTENT */}

          <div
            ref={contentRef}
            className="
              relative
              max-w-xl
              space-y-6
              order-2 lg:order-1
            "
          >

            {/* Section Label */}


            {/* Main Heading */}

            <h1 className="text-reveal text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
  I am a
  <br />
  <span className="text-green-600">
    Developer.
  </span>
</h1>


            {/* Subtitle */}

           <h2 className="text-reveal text-xl md:text-2xl text-gray-700 font-semibold">
  Building Digital Experiences
</h2>


            {/* Description */}
<p className="text-reveal text-gray-600 text-base md:text-lg leading-8 max-w-lg">
   I am a passionate developer who enjoys building
              modern and interactive digital experiences.
              I love working with web technologies and creating
              clean, responsive user interfaces. My interests
              include frontend development, creative animations,
              and immersive 3D experiences. I continuously explore
              new technologies and turn creative ideas into
              meaningful digital products.
</p>


            {/* Skill Tags */}

            <div className="flex flex-wrap gap-3 pt-3">

              <span
                className="
                  px-5 py-2.5
                  rounded-full
                  border border-green-700/30
                  text-green-800
                  text-sm font-medium
                  bg-green-600/5
                "
              >
                Fullstack Development
              </span>

              <span
                className="
                  px-5 py-2.5
                  rounded-full
                  border border-green-700/30
                  text-green-800
                  text-sm font-medium
                  bg-green-600/5
                "
              >
                Creative Coding
              </span>

            </div>

          </div>


          {/* RIGHT SIDE - IMAGE CARD */}

          <div
            ref={imageRef}
            className="
              relative
              w-full
              order-1 lg:order-2
              flex justify-center
              lg:justify-end
            "
          >

            {/* Image Card */}

            <div
              className="
                relative
                w-full
                max-w-[680px]
                aspect-[4/3]
                overflow-hidden
                rounded-[28px]
                bg-[#17221C]
                border border-black/10
                shadow-[0_25px_60px_rgba(0,0,0,0.16)]
                group
              "
            >

              <img
                src={hackerHero}
                alt="Developer working on a laptop"
                loading="lazy"
                decoding="async"
                className="
                  w-full h-full
                  object-cover
                  object-center
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              {/* Subtle Image Overlay */}

              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/20
                  via-transparent
                  to-transparent
                  pointer-events-none
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
