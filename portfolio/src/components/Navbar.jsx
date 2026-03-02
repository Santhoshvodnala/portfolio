import { useState, useEffect } from "react";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(0,5,16,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(14,165,233,0.15)" : "none",
      }}
    >
      <a
        href="#hero"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "1.1rem",
          fontWeight: 700,
          background: "linear-gradient(90deg, #0ea5e9, #38bdf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "0.15em",
          textDecoration: "none",
          cursor: "pointer",
        }}
      >
        VS
        <span style={{ color: "#0ea5e9", WebkitTextFillColor: "#0ea5e9" }}>
          .
        </span>
        DEV
      </a>
      <div style={{ display: "flex", gap: "2rem" }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              color: "rgba(255,255,255,0.7)",
              textDecoration: "none",
              fontFamily: "'Exo 2', sans-serif",
              fontSize: "0.9rem",
              letterSpacing: "0.1em",
              transition: "color 0.2s",
              textTransform: "uppercase",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#0ea5e9")}
            onMouseLeave={(e) =>
              (e.target.style.color = "rgba(255,255,255,0.7)")
            }
          >
            {l}
          </a>
        ))}
      </div>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400;600&display=swap');`}</style>
    </nav>
  );
}
