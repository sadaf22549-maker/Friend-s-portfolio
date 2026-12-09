
import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="w-full py-24 px-6 md:px-12 lg:px-20 bg-transparent"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-black/50 mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight">
            About Me
          </h2>
        </div>

        {/* About Description */}
        <div className="max-w-4xl">
          <p className="text-lg md:text-xl leading-relaxed text-black/75 font-normal">
            I'm a passionate developer who enjoys turning ideas into
            meaningful digital experiences. My focus is on building modern,
            responsive, and interactive web applications using JavaScript
            and React. I also explore technologies like Three.js, React Three
            Fiber, and GSAP to create engaging visual experiences and smooth
            animations. I believe great development is not just about writing
            code, but also about solving problems, maintaining clean
            structures, and creating experiences that feel intuitive to use.
            I'm continuously learning, experimenting with new technologies,
            and improving my skills to build better solutions for the web.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
