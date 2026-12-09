
import { useState } from "react";
import "./NavigationBar.css";

import logo from "../assets/icons/logo.png";
import homeIcon from "../assets/icons/home.png";
import achievementsIcon from "../assets/icons/achievements.png";
import projectsIcon from "../assets/icons/projects.png";
import skillsIcon from "../assets/icons/skills.png";
import aboutIcon from "../assets/icons/about.png";
import contactIcon from "../assets/icons/contact.png";
import socialIcon from "../assets/icons/social.png";

import { Link } from "react-router-dom";

const navItems = [
  {
    name: "Home",
    href: "#home",
    icon: homeIcon,
  },
  {
    name: "Achievements",
    href: "#achievements",
    icon: achievementsIcon,
  },
  {
    name: "Projects",
    href: "#projects",
    icon: projectsIcon,
  },
  {
    name: "Skills",
    href: "#skills",
    icon: skillsIcon,
  },
  {
    name: "socials",
    href: "#socials",
    icon: socialIcon,
  },
  {
    name: "About",
    to: "/about",
    icon: aboutIcon,
  },
];

export default function NavigationBar() {
  const [active, setActive] = useState("Home");
  const [hovered, setHovered] = useState(null);

  return (
    <nav
      aria-label="Main navigation"
      className="
        fixed top-4 left-4 right-4 z-50
        w-auto
      "
    >
      <div
        className="
          grid grid-cols-[auto_1fr_auto]
          items-center
          w-full
          rounded-full
          border border-white/10
          navbar-background
          shadow-[0_8px_35px_rgba(0,0,0,0.35)]
          px-4 sm:px-6
          py-2.5
          backdrop-blur-2xl
        "
      >
        {/* LEFT: LOGO */}

        <a
          href="#home"
          aria-label="Go to home"
          onClick={() => setActive("Home")}
          className="
            flex items-center justify-center
            w-11 h-11
            rounded-full
            bg-white
            overflow-hidden
            transition-transform duration-300
            hover:scale-110
          "
        >
          <img
            src={logo}
            alt="Logo"
            className="w-7 h-7 object-contain"
          />
        </a>

        {/* CENTER: NAVIGATION LINKS */}

        <div
          className="
            flex items-center justify-center
            gap-3 sm:gap-5 md:gap-8
          "
        >
          {navItems.map((item) => {
            const isActive = active === item.name;
            const isHovered = hovered === item.name;

            // About uses React Router, other links use normal anchors
            const NavElement = item.to ? Link : "a";

            return (
              <NavElement
                key={item.name}
                to={item.to}
                href={item.href}
                aria-label={item.name}
                aria-current={
                  isActive ? "location" : undefined
                }
                onClick={() => setActive(item.name)}
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(item.name)}
                onBlur={() => setHovered(null)}
                className={`
                  group
                  relative
                  flex items-center
                  gap-1.5 md:gap-2
                  whitespace-nowrap
                  rounded-lg
                  px-3 py-2
                  text-[10px] sm:text-xs md:text-sm
                  font-medium
                  transition-all duration-300 ease-out
                  ${
                    isHovered
                      ? "scale-105 text-white bg-[#111184]"
                      : isActive
                      ? "text-gray-900"
                      : "text-gray-600"
                  }
                  hover:text-white
                `}
              >
                {/* NAVIGATION ICON */}

                <span
                  className="
                    relative
                    flex items-center justify-center
                    w-7 h-7
                    rounded-full
                    shrink-0
                  "
                >
                  {/* BLUE HOVER BUBBLE */}

                  <span
                    className="
                      absolute inset-0
                      rounded-full
                      bg-[#2563EB]/20
                      blur-md
                      opacity-0
                      scale-50
                      transition-all duration-300 ease-out
                      group-hover:opacity-100
                      group-hover:scale-110
                    "
                  />

                  {/* ICON */}

                  <img
                    src={item.icon}
                    alt=""
                    loading="lazy"
                    className="
                      relative z-10
                      w-5 h-5
                      sm:w-6 sm:h-6
                      object-contain
                      brightness-0
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  />
                </span>

                {/* NAVIGATION TEXT */}

                <span>{item.name}</span>
              </NavElement>
            );
          })}
        </div>

        {/* RIGHT: CONTACT EMAIL */}

        <a
          href="#contact"
          className="
            hidden sm:flex
            items-center justify-center
            gap-2
            rounded-full
            bg-white
            text-black
            px-3 sm:px-5
            py-2.5
            text-xs sm:text-sm
            font-medium
            whitespace-nowrap
            transition-all duration-300
            hover:scale-105
            hover:bg-gray-200
          "
        >
          <img
            src={contactIcon}
            alt=""
            className="w-4 h-4 object-contain"
          />

          <span>contact mail</span>
        </a>
      </div>
    </nav>
  );
}
