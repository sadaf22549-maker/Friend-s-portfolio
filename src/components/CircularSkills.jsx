
import React from "react";
import "./skills.css";

import tailwind from "../assets/icons/tailwind.png";
import Cplus from "../assets/icons/C++.svg";
import javascript from "../assets/icons/js logo.svg";
import reactjs from "../assets/icons/react.webp";
import nodejs from "../assets/icons/nodeJS.webp";
import python from "../assets/icons/pythonLogo.svg";
import nestjs from "../assets/icons/nestJS.svg";
import C from "../assets/icons/C logo.svg";

const skills = [
  { name: "C++", icon: Cplus },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "JavaScript", icon: javascript },
  { name: "React.js", icon: reactjs },
  { name: "Node.js", icon: nodejs },
  { name: "Python", icon: python },
  { name: "Nest.js", icon: nestjs },
  { name: "C", icon: C },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <div className="skills-header">
          <h2>My Skills</h2>
          <p>Technologies and tools I work with.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <img
                src={skill.icon}
                alt={skill.name}
                className="skill-icon"
              />

              <span className="skill-name">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

