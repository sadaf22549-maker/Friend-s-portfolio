
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const content = [
  {
    text: "I DON'T JUST WRITE CODE.",
    accent: false,
  },
  {
    text: "I BUILD DIGITAL EXPERIENCES.",
    accent: true,
  },
  {
    text: "MY VISION IS TO CREATE",
    accent: false,
  },
  {
    text: "WHAT DOESN'T EXIST YET.",
    accent: true,
  },
];

export default function Textual() {
  const sectionRef = useRef(null);
  const lineRefs = useRef([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const lines = lineRefs.current.filter(Boolean);

    if (!section || !lines.length) return;

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) {
        gsap.set(lines, {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0 0)",
        });
        return;
      }

      lines.forEach((line) => {
        gsap.fromTo(
          line,
          {
            y: -65,
            opacity: 0,
            clipPath: "inset(0 0 100% 0)",
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 85%",
              end: "top 45%",
              scrub: 0.8,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="textual"
      className="relative w-full overflow-hidden bg-transparent px-6 py-16 text-white md:px-14 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION LABEL */}

        <div className="mb-9 flex items-center gap-3 md:mb-16">
          <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_15px_#818cf8]" />

          <span className="text-[10px] font-semibold tracking-[0.35em] text-black/50">
            BEYOND THE CODE
          </span>
        </div>

        {/* MAIN TEXT */}

        <div className="flex flex-col gap-3 md:gap-7">

          {content.map((item, index) => (
            <div
              key={item.number}
              className="flex items-start gap-4 md:gap-8"
            >
              <span className="mt-3 shrink-0 text-[10px] font-medium tracking-widest text-black/35 md:mt-5 md:text-xs">
                {item.number}
              </span>

              <div className="overflow-hidden">
                <h2
                  ref={(el) => {
                    lineRefs.current[index] = el;
                  }}
                  className={`font-bold" text-[clamp(2rem,6.5vw,6.5rem)] font-black font-['Arial',sans-serif] italic leading-[1.05] tracking-[-0.065em] ${
                    item.accent
                      ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-400 bg-clip-text text-transparent"
                      : "text-black"
                  }`}
                  style={{
                    willChange: "transform, opacity, clip-path",
                  }}
                >
                  {item.text}
                </h2>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
