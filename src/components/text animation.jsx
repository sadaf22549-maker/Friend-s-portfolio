
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function IntroAnimation() {
  const introRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);

  useLayoutEffect(() => {

    const letters = gsap.utils.toArray(".intro-letter");

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        onComplete: () => {
          // Animation completed
        },
      });

      // Initial state
      gsap.set(letters, {
        y: 80,
        opacity: 0,
        rotateX: -90,
      });

      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 20,
      });

      // ARHAM letter animation
      tl.to(letters, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power4.out",
      });

      // Subtitle animation
      tl.to(
        subtitleRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        "-=0.3"
      );

      // Hold intro
      tl.to({}, {
        duration: 0.9,
      });

      // Exit animation
      tl.to(nameRef.current, {
        scale: 0.85,
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: "power3.in",
      });

      tl.to(
        subtitleRef.current,
        {
          opacity: 0,
          y: -15,
          duration: 0.3,
        },
        "<"
      );

      // Hide intro screen
      tl.to(introRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
      });
      tl.set(introRef.current, {
  pointerEvents: "none",
});

    }, introRef);

    return () => ctx.revert();

  }, []);

  return (
    <div
      ref={introRef}
      className="
        fixed inset-0 z-[99998]
        flex flex-col
        items-center justify-center
        overflow-hidden
        bg-[#FDFBD4]
      "
    >

      {/* Name Animation */}
      <div
        ref={nameRef}
        className="
          flex items-center justify-center
          gap-1 md:gap-3
          perspective-[1000px]
        "
      >
        {"ARHAM".split("").map((letter, index) => (
          <span
            key={index}
            className="
              intro-letter inline-block
              text-5xl sm:text-7xl
              md:text-9xl
              font-bold tracking-wider
              text-[#344C64]
            "
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="
          mt-5 text-xs md:text-sm
          tracking-[5px] uppercase
          font-medium text-[#64748B]
        "
      >
        Developer Portfolio
      </p>

    </div>
  );
}
