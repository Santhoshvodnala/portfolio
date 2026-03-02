import { useState, useEffect } from "react";
import RobotIntro from "./components/RobotIntro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticlesBG from "./components/ParticlesBG";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 3500);
    const hideTimer = setTimeout(() => setShowIntro(false), 4200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="bg-[#000510] text-white min-h-screen overflow-x-hidden">
      {showIntro && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            transition: "opacity 0.7s ease-out",
            opacity: fadeOut ? 0 : 1,
            pointerEvents: fadeOut ? "none" : "all",
          }}
        >
          <RobotIntro />
        </div>
      )}
      <div
        style={{
          opacity: showIntro ? 0 : 1,
          transition: "opacity 0.8s ease-in",
        }}
      >
        <ParticlesBG />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
