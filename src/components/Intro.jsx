
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";

function Intro({ children }) {

  const [showTerminal, setShowTerminal] = useState(
    () => sessionStorage.getItem("intro_shown") !== "true"
  );

  const [showAnimation, setShowAnimation] = useState(false);

  const [text, setText] = useState("");
  const [command, setCommand] = useState("");
  const [ready, setReady] = useState(false);

  const popupRef = useRef(null);
  const inputRef = useRef(null);

  // Animation References
  const animationRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);

  const message = `#include<stdio.h>
int main(){
printf("Another one got caught today...
But did you ever wonder what makes someone different?
I am a Developer. Enter my illusion...
Initializing system...
Scanning digital environment...
Access granted. Welcome to my realm.");
}
enter npm run dev in the command prompt to run the realm`;

  // Terminal Typing Animation
  useEffect(() => {

    if (!showTerminal || !popupRef.current) return;

    const progress = { value: 0 };

    const ctx = gsap.context(() => {

      const tl = gsap.timeline();

      tl.fromTo(
        popupRef.current,
        {
          opacity: 0,
          scale: 0.92,
          y: 30,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        }
      );

      tl.to(progress, {
        value: message.length,
        duration: 2.5,
        ease: "none",

        onUpdate: () => {
          setText(
            message.slice(0, Math.floor(progress.value))
          );
        },
      });

      tl.call(() => {
        setReady(true);
        inputRef.current?.focus();
      });

    });

    return () => ctx.revert();

  }, [showTerminal]);


  // Handle Terminal Command
  const handleCommand = (e) => {

    e.preventDefault();

    if (command.trim() === "npm run dev" && ready) {

      // Save session
      sessionStorage.setItem("intro_shown", "true");

      // Hide Terminal
      setShowTerminal(false);

      // Start ARHAM Animation
      setShowAnimation(true);

    } else {

      setCommand("");

    }

  };


  // ARHAM Text Animation
  useLayoutEffect(() => {

    if (!showAnimation || !animationRef.current) return;

    const letters = gsap.utils.toArray(".intro-letter");

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        onComplete: () => {
          setShowAnimation(false);
        },
      });

      // Initial Letter Position
      gsap.set(letters, {
        y: 80,
        opacity: 0,
        rotateX: -90,
      });

      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 20,
      });

      // ARHAM Letter Animation
      tl.to(letters, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power4.out",
      });

      // Subtitle Animation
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

      // Hold Animation
      tl.to({}, {
        duration: 0.9,
      });

      // Name Exit Animation
      tl.to(nameRef.current, {
        scale: 0.85,
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: "power3.in",
      });

      // Subtitle Exit
      tl.to(
        subtitleRef.current,
        {
          opacity: 0,
          y: -15,
          duration: 0.3,
        },
        "<"
      );

      // Final Screen Fade Out
      tl.to(animationRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
      });

    }, animationRef);

    return () => ctx.revert();

  }, [showAnimation]);


  return (
    <>

      {/* Main Website */}
      {children}


      {/* Terminal Screen */}
      {showTerminal && (

        <div className="
          fixed inset-0 z-[99999]
          flex items-center justify-center
          bg-black p-4
        ">

          <div
            ref={popupRef}
            className="
              w-full max-w-4xl
              border border-green-500/40
              bg-black p-6
              shadow-[0_0_50px_rgba(0,255,65,0.15)]
              sm:p-10
            "
          >

            {/* Terminal Header */}
            <div className="
              mb-8 flex items-center
              justify-between
              border-b border-green-500/30 pb-4
            ">

              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              <span className="
                font-mono text-xs
                tracking-widest text-green-500
              ">
                SYSTEM TERMINAL
              </span>

            </div>


            {/* Terminal Content */}
            <h1 className="
              mb-6 font-mono text-2xl
              font-bold tracking-wider
              text-green-400 sm:text-4xl
            ">
              I AM A DEVELOPER
            </h1>

            <div className="
              min-h-48 whitespace-pre-wrap
              break-words font-mono text-sm
              leading-7 text-green-400
              sm:text-base sm:leading-8
            ">

              <span
                style={{
                  textShadow: "0 0 8px rgba(0,255,65,0.6)",
                }}
              >
                {text}
              </span>

              <span className="
                ml-1 animate-pulse text-green-400
              ">
                █
              </span>

            </div>


            {/* Terminal Input */}
            <div className="
              mt-8 border-t
              border-green-500/30 pt-5
            ">

              <p className="
                mb-4 font-mono text-xs
                tracking-widest text-green-500/70
              ">
                {ready ? "AWAITING COMMAND..." : "INITIALIZING..."}
              </p>

              <form
                onSubmit={handleCommand}
                className="flex items-center gap-3 font-mono"
              >

                <span className="text-green-500">$</span>

                <input
                  ref={inputRef}
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  disabled={!ready}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Enter command..."
                  className="
                    w-full bg-transparent
                    text-green-400 outline-none
                    placeholder:text-green-500/30
                  "
                />

                <button
                  type="submit"
                  disabled={!ready}
                  className="
                    text-green-400
                    transition-all duration-300
                    hover:text-green-200
                    disabled:opacity-30
                  "
                >
                  ↵
                </button>

              </form>

            </div>

          </div>

        </div>

      )}


      {/* ARHAM Intro Animation */}
      {showAnimation && (

        <div
          ref={animationRef}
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

      )}

    </>
  );
}

export default Intro;
