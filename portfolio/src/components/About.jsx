import { useState, useEffect } from "react";

const ROLES = ["Software Developer", "API Architect", "Spring Developer"];

function TypewriterRole() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | pause | erasing
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = ROLES[roleIdx];

    if (phase === "typing") {
      if (charIdx < current.length) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIdx + 1));
          setCharIdx(charIdx + 1);
        }, 65);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("pause"), 1600);
        return () => clearTimeout(t);
      }
    }

    if (phase === "pause") {
      const t = setTimeout(() => setPhase("erasing"), 400);
      return () => clearTimeout(t);
    }

    if (phase === "erasing") {
      if (charIdx > 0) {
        const t = setTimeout(() => {
          setCharIdx(charIdx - 1);
          setDisplayed(current.slice(0, charIdx - 1));
        }, 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((roleIdx + 1) % ROLES.length);
        setPhase("typing");
      }
    }
  }, [phase, charIdx, roleIdx]);

  return (
    <div
      style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
        color: "#0ea5e9",
        letterSpacing: "0.06em",
        minHeight: "2em",
        display: "flex",
        alignItems: "center",
        gap: "2px",
        marginBottom: "1.5rem",
      }}
    >
      <span
        style={{
          background: "linear-gradient(90deg, #38bdf8, #0ea5e9)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {displayed}
      </span>
      {/* Blinking cursor */}
      <span
        style={{
          display: "inline-block",
          width: "2px",
          height: "1.1em",
          background: "#0ea5e9",
          boxShadow: "0 0 8px #0ea5e9",
          animation: "blink 1s step-end infinite",
          marginLeft: "1px",
          verticalAlign: "middle",
        }}
      />
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" style={{ padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "#0ea5e9",
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              fontSize: "0.8rem",
              marginBottom: "0.8rem",
            }}
          >
            Get to know me
          </p>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              background: "linear-gradient(135deg, #fff 0%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
            }}
          >
            About Me
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: "3.5rem",
            alignItems: "center",
          }}
        >
          {/* Avatar card */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
            }}
          >
            {/* Outer glow ring */}
            <div
              style={{
                position: "absolute",
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
            <div
              style={{
                width: "260px",
                height: "320px",
                background:
                  "linear-gradient(135deg, rgba(14,165,233,0.12) 0%, rgba(3,7,18,0.9) 100%)",
                borderRadius: "16px",
                border: "1px solid rgba(14,165,233,0.3)",
                backdropFilter: "blur(12px)",
                boxShadow:
                  "0 0 50px rgba(14,165,233,0.12), inset 0 0 24px rgba(14,165,233,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "7rem",
                position: "relative",
              }}
            >
              🤖
              {/* Scan line effect */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "16px",
                  overflow: "hidden",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "2px",
                    background:
                      "linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)",
                    animation: "scan 3s linear infinite",
                  }}
                />
              </div>
            </div>
            {/* Corner brackets */}
            {[
              {
                top: -10,
                right: -10,
                borderTop: "2px solid #0ea5e9",
                borderRight: "2px solid #0ea5e9",
              },
              {
                bottom: -10,
                left: -10,
                borderBottom: "2px solid #0ea5e9",
                borderLeft: "2px solid #0ea5e9",
              },
              {
                top: -10,
                left: -10,
                borderTop: "2px solid #0ea5e9",
                borderLeft: "2px solid #0ea5e9",
              },
              {
                bottom: -10,
                right: -10,
                borderBottom: "2px solid #0ea5e9",
                borderRight: "2px solid #0ea5e9",
              },
            ].map((style, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: 28,
                  height: 28,
                  ...style,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div>
            <h3
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: "1.6rem",
                color: "#fff",
                marginBottom: "0.6rem",
              }}
            >
              Vodnala Santhosh
            </h3>

            {/* Animated role typewriter */}
            <TypewriterRole />

            <p
              style={{
                fontFamily: "'Exo 2', sans-serif",
                color: "rgba(255,255,255,0.62)",
                lineHeight: 1.9,
                fontSize: "0.97rem",
                marginBottom: "1.2rem",
              }}
            >
              A passionate full-stack developer specializing in Java enterprise
              applications and modern React frontends. I design scalable RESTful
              APIs, architect Spring-based backend systems, and craft clean,
              performant UIs.
            </p>
            <p
              style={{
                fontFamily: "'Exo 2', sans-serif",
                color: "rgba(255,255,255,0.62)",
                lineHeight: 1.9,
                fontSize: "0.97rem",
                marginBottom: "2rem",
              }}
            >
              My engineering mindset is backed by deep OOP principles, hands-on
              Spring Security expertise, and deployment experience with Docker
              and AWS — delivering production-ready solutions end-to-end.
            </p>

            {/* Stats */}
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                ["2+", "Years Exp."],
                ["15+", "Projects"],
                ["10+", "Technologies"],
              ].map(([num, label]) => (
                <div
                  key={label}
                  style={{
                    textAlign: "center",
                    padding: "0.8rem 1.2rem",
                    background: "rgba(14,165,233,0.07)",
                    border: "1px solid rgba(14,165,233,0.2)",
                    borderRadius: "10px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: "1.8rem",
                      fontWeight: 700,
                      color: "#0ea5e9",
                      lineHeight: 1,
                    }}
                  >
                    {num}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Exo 2', sans-serif",
                      color: "rgba(255,255,255,0.45)",
                      fontSize: "0.72rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginTop: "0.3rem",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400;600&display=swap');
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  );
}
