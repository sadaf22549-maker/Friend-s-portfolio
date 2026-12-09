
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HackerIntro from "./components/Intro";
import NavigationBar from "./components/NavigationBar";
import CircularSkills from "./components/CircularSkills";
import HeroSection from "./components/heroSection";
import Scroll from "./components/ScrollingAnimation";
import Textanimation from "./components/text animation";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Textual from "./components/textual";
import Links from "./components/footer";
import Achievements from "./components/achievements";
import About from "./components/about";

// MAIN PORTFOLIO HOMEPAGE
function Home() {
  return (
    <>
      <HackerIntro />
      <Textanimation />

      <div className="min-h-screen bg-gray-950">
        <NavigationBar />
        <HeroSection />
      </div>

      <div>
        <Scroll />
      </div>

      <div>
        <CircularSkills />
      </div>

      <div>
        <Projects />
        <Textual />
        <Achievements />
        <Links />
        <Contact />
      </div>
    </>
  );
}

// MAIN APP ROUTING
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
