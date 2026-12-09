
import React, {
  useRef,
  useMemo,
  useEffect,
  Suspense,
} from "react";

import {
  Canvas,
  useFrame,
  useLoader,
} from "@react-three/fiber";

import {
  TextureLoader,
  DoubleSide,
} from "three";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import rovelore from "../assets/icons/rovelore.jpg"
import ai from "../assets/icons/ai.jpg"
import ml from "../assets/icons/ml.jpg"
import restaurent from "../assets/icons/restaurent.jpg"
import weather from "../assets/icons/weather.jpg"
import agent from "../assets/icons/agent.jpg"


/* ----------------------------------
   PROJECT DATA
---------------------------------- */

const PROJECTS = [
  {
    title: "Rovelore Chronicles",
    category: "Web Application",
    src:rovelore,
    href: "#",
  },
  {
    title: "AI Assistant",
    category: "Artificial Intelligence",
    src: ai,
    href: "#",
  },
  {
    title: "Bank Management",
    category: "Web Development",
    src:restaurent,
    href: "#",
  },
  {
    title: "Weather Application",
    category: "API Integration",
    src:weather,
    href: "#",
  },
  {
    title: "Portfolio Website",
    category: "Frontend Development",
    src:agent,
    href: "#",
  },
  {
    title: "Machine Learning",
    category: "AI / ML",
    src:ml,
    href: "#",
  },
  {
    title: "Creative Interface",
    category: "UI Development",
    src: ml,
    href: "#",
  },
  {
    title: "3D Experience",
    category: "Three.js",
    src:ai,
    href: "#",
  },
  {
    title: "Dashboard",
    category: "Full Stack",
    src:weather,
    href: "#",
  },
  {
    title: "Automation Tool",
    category: "AI Automation",
    src:restaurent,
    href: "#",
  },
  {
    title: "Creative Project",
    category: "Development",
    src:agent,
    href: "#",
  },
  {
    title: "Experimental Work",
    category: "Exploration",
    src:rovelore,
    href: "#",
  },
];

/* ----------------------------------
   3D HELIX CARD
---------------------------------- */


function HelixCard({ project, index, total }) {
  const texture = useLoader(TextureLoader, project.src);

  const angle = (index / 7) * Math.PI * 2;

  const radius = 3.4;
  const pitch = 1.35;

  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const y = (index - (total - 1) / 2) * pitch;

  return (
    <mesh
      position={[x, y, z]}
      rotation={[0, angle, 0]}
    >
      <planeGeometry args={[4.2, 2.8]} />

      <meshBasicMaterial
        map={texture}
        side={DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}


/* ----------------------------------
   3D HELIX SCENE
---------------------------------- */

function HelixScene({ projects, progressRef }) {
  const groupRef = useRef(null);

  useFrame(() => {
    if (!groupRef.current) return;

    const progress = progressRef.current;

    // Vertical movement
    groupRef.current.position.y = -7 + progress * 14;

    // Helix rotation
    groupRef.current.rotation.y =
      -Math.PI + progress * Math.PI * 4;

    // 3D tilt
    groupRef.current.rotation.z = -0.12;
    groupRef.current.rotation.x = -0.12;
  });

  return (
    <group ref={groupRef} scale={0.9}>
      {projects.slice(0, 12).map((project, index) => (
        <HelixCard
          key={project.title}
          project={project}
          index={index}
          total={Math.min(projects.length, 12)}
        />
      ))}
    </group>
  );
}

/* ----------------------------------
   MAIN PROJECTS COMPONENT
---------------------------------- */

export default function Projects() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);

  const introTopRef = useRef(null);
  const introBottomRef = useRef(null);
  const portraitRef = useRef(null);

  const helixRef = useRef(null);
  const gridRef = useRef(null);

  const cardRefs = useRef([]);

  const progressRef = useRef(0);

  const projects = useMemo(() => PROJECTS, []);

  /* ----------------------------------
     GSAP SCROLL ANIMATION
  ---------------------------------- */

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;

    const introTop = introTopRef.current;
    const introBottom = introBottomRef.current;

    const portrait = portraitRef.current;
    const helix = helixRef.current;
    const grid = gridRef.current;

    const cards = cardRefs.current.filter(Boolean);

    if (
      !root ||
      !stage ||
      !introTop ||
      !introBottom ||
      !helix ||
      !grid
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Initial states
      gsap.set(helix, {
        autoAlpha: 0,
      });

      gsap.set(grid, {
        autoAlpha: 0,
      });

      gsap.set(cards, {
        opacity: 0,
        y: 90,
        scale: 0.92,
      });

      if (reducedMotion) {
        gsap.set(grid, { autoAlpha: 1 });

        gsap.set(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
        });

        return;
      }

      const animationState = {
        progress: 0,
      };

const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: root,
    start: "top 50%",

    // Pin নেই; পেজ স্বাভাবিকভাবে স্ক্রল করবে
    scrub: false,
    toggleActions: "play none none reverse",
  },

  onUpdate: () => {
    progressRef.current = animationState.progress;
  },
});


      // 1. INTRO MOVEMENT

      timeline.to(
        introTop,
        {
          xPercent: 115,
          autoAlpha: 0,
          ease: "power2.inOut",
          duration: 0.2,
        },
        0.05
      );

      timeline.to(
        introBottom,
        {
          xPercent: -115,
          autoAlpha: 0,
          ease: "power2.inOut",
          duration: 0.2,
        },
        0.05
      );

      if (portrait) {
        timeline.to(
          portrait,
          {
            scale: 0.65,
            autoAlpha: 0,
            ease: "power2.inOut",
            duration: 0.2,
          },
          0.05
        );
      }

      // 2. HELIX REVEAL

      timeline.to(
        helix,
        {
          autoAlpha: 1,
          duration: 0.12,
        },
        0.12
      );

      // 3. HELIX SCROLL MOVEMENT

      timeline.to(
        animationState,
        {
          progress: 1,
          duration: 0.58,
          ease: "none",
        },
        0.12
      );

      // 4. HELIX DISAPPEARS

      timeline.to(
        helix,
        {
          autoAlpha: 0,
          duration: 0.1,
        },
        0.69
      );

      // 5. PROJECT GRID REVEAL

      timeline.to(
        grid,
        {
          autoAlpha: 1,
          duration: 0.1,
        },
        0.7
      );

      // 6. PROJECT CARDS ANIMATION

      timeline.to(
        cards,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.045,
          duration: 0.22,
          ease: "power3.out",
        },
        0.72
      );
timeline.timeScale(0.4);
    }, root);

    return () => {
      ctx.revert();
      progressRef.current = 0;
    };
  }, []);

  /* ----------------------------------
     JSX
  ---------------------------------- */

  return (
    <section
      ref={rootRef}
      id="projects"
      className="relative w-full h-screen bg-transparent text-white"
    >
      <div
        ref={stageRef}
        className="relative w-full h-screen overflow-hidden bg-transparent"
      >

        {/* TOP NAVIGATION */}

        <nav className="absolute top-0 left-0 z-30 w-full flex items-center justify-between px-6 md:px-12 py-7">
          <span className="hidden sm:block text-xs tracking-widest text-white/50 uppercase">
            Selected Works — 2026
          </span>

        </nav>

        {/* INTRO */}

        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">

          <div className="relative flex flex-col items-start">

            <div
              ref={introTopRef}
              className="text-[clamp(3rem,10vw,9rem)] leading-[0.85] font-black tracking-[-0.07em] uppercase whitespace-nowrap text-black"
            >
              HEY, I'M
            </div>

            <div className="flex items-center gap-4 md:gap-7">

              <div
                ref={introBottomRef}
                className="text-[clamp(4rem,13vw,12rem)] leading-[0.85] font-black tracking-[-0.08em] uppercase text-black"
              >
                ARHAM
              </div>

              <div
                ref={portraitRef}
                className="hidden md:block w-20 h-24 lg:w-28 lg:h-36 overflow-hidden rounded-sm"
              >
                
              </div>

            </div>

          </div>

        </div>
        {/* 3D HELIX */}

        <div
          ref={helixRef}
          className="absolute inset-0 z-20 pointer-events-none"
        >

          <Canvas
            camera={{
              position: [0, 0, 15],
              fov: 45,
            }}
            dpr={[1, 1.5]}
            gl={{
              antialias: true,
              alpha: true,
            }}
          >
            <Suspense fallback={null}>
              <HelixScene
                projects={projects}
                progressRef={progressRef}
              />
            </Suspense>
          </Canvas>

        </div>

        {/* PROJECT GRID */}

        <div
          ref={gridRef}
          className="absolute inset-0 z-30 flex flex-col justify-center px-5 md:px-12 pt-20 pb-8 bg-transparent"
        >

          <div className="flex justify-between items-end mb-5 md:mb-7">

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-2">
                Selected Works
              </p>

             
            </div>

            <span className="text-xs text-white/40 uppercase tracking-widest">
              01 — 06
            </span>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-5 md:gap-x-6 md:gap-y-7">

            {projects.slice(0, 6).map((project, index) => (

              <a
                key={project.title}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                href={project.href}
                className="group block min-w-0"
              >

                <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#202020]">

                  <img
                    src={project.src}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                </div>

                <div className="flex items-start justify-between gap-2 pt-2 md:pt-3">

                  <div className="min-w-0">

                    <h3 className="text-xs md:text-sm font-semibold uppercase tracking-wide truncate text-black">
                      {project.title}
                    </h3>

                    <p className="text-[10px] md:text-xs text-black/40 mt-1">
                      {project.category}
                    </p>

                  </div>

                  <span className="text-xs text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all">
                    ↗
                  </span>

                </div>

              </a>

            ))}

          </div>

          <div className="flex justify-between items-center mt-5 md:mt-7 text-[10px] md:text-xs text-white/30 uppercase tracking-widest">

            <span>ARHAM — Portfolio</span>

            <span>More projects coming soon</span>

          </div>

        </div>

      </div>
    </section>
  );
}

