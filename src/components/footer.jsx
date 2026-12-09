
import React from "react";
import "./footer.css";

import connectCharacter from "../assets/icons/connect-character.png";

const socialLinks = [
  {
    name: "LinkedIn",
    username: "Professional Network",
    url: "https://linkedin.com/in/maharhamcc",
    type: "linkedin",
    color: "#0A66C2",
  },
  {
    name: "Facebook",
    username: "Let's Connect",
    url: "https://www.facebook.com/share/1CTbSrEpEe/",
    type: "facebook",
    color: "#1877F2",
  },
  {
    name: "X / Twitter",
    username: "Follow My Journey",
    url: "https://x.com/maharhamcc",
    type: "x",
    color: "#111111",
  },
  {
    name: "GitHub",
    username: "Explore My Projects",
    url: "https://github.com/maharhamcc",
    type: "github",
    color: "#24292F",
  },
];

function SocialIcon({ type }) {
  switch (type) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.1 18.6H5.1V9h3v9.6ZM6.6 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48Zm12 10.9h-3v-4.67c0-1.12-.02-2.56-1.56-2.56-1.57 0-1.81 1.22-1.81 2.48v4.75h-3V9h2.88v1.31h.04a3.16 3.16 0 0 1 2.84-1.56c3.03 0 3.61 2 3.61 4.6v5.25Z" />
        </svg>
      );

    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.34-.14-2.55-.14-2.53 0-4.26 1.54-4.26 4.37V9.6H7.12v3.2h2.86V21h3.52Z" />
        </svg>
      );

    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.3L1.8 2h6.4l4.43 6.76L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.4L17.8 20Z" />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .73 2.61.52 3.25.4.1-.73.4-1.23.71-1.51-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.27-2.6 5.22-5.08 5.5.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );

    default:
      return null;
  }
}

function Links() {
  return (
    <section className="links-section" id="socials">

      <div className="links-container">

        {/* LEFT SIDE */}

        <div className="links-content">

          <div className="links-heading">

            <span className="links-eyebrow">
              <span className="links-status-dot"></span>
              FIND ME ONLINE
            </span>

            <h2>
              LET'S
              <br />
              <span>CONNECT.</span>
            </h2>

            <p>
              Have an idea, a project, or just want to say hello?
              Feel free to connect with me through any of these platforms.
            </p>

          </div>

          <div className="social-links-list">

            {socialLinks.map((social, index) => (
              <a
                key={social.type}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                style={{ "--social-color": social.color }}
              >

                <div className="social-icon-box">
                  <SocialIcon type={social.type} />
                </div>

                <div className="social-link-info">
                  <div className="social-link-text">
                    <span className="social-name">
                      {social.name}
                    </span>

                    <span className="social-description">
                      {social.username}
                    </span>
                  </div>

                  <span className="social-arrow">
                    ↗
                  </span>
                </div>

              </a>
            ))}

          </div>

          <div className="links-footer">
            <span className="links-footer-line"></span>
            <span>ALWAYS OPEN TO NEW CONNECTIONS</span>
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="links-visual">

          <div className="character-card">

            <div className="character-card-top">
              <span className="character-card-label">
                LET'S TALK
              </span>
            </div>

            <div className="character-image-wrapper">
              <img
                src={connectCharacter}
                alt="Developer character welcoming visitors to connect"
                className="connect-character-image"
              />
            </div>

            <div className="character-card-bottom">
              <div>
                <span className="character-bottom-title">
                  SAY HELLO!
                </span>

                <span className="character-bottom-subtitle">
                  I'd love to hear from you.
                </span>
              </div>

              <span className="character-bottom-icon">
                ↗
              </span>
            </div>

          </div>

          <div className="character-decoration decoration-one"></div>
          <div className="character-decoration decoration-two"></div>

        </div>

      </div>

    </section>
  );
}

export default Links;
