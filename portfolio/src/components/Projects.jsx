import { useState } from "react";

const PROJECTS = [
  {
    title: "S Movies",
    subtitle: "Full-Stack Movie Platform",
    desc: "A feature-rich movie browsing and streaming platform built with Java Spring Boot backend and a modern React frontend. Browse, search, and discover movies with real-time data.",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "REST API"],
    icon: "🎬",
    color: "#f472b6",
    glow: "rgba(244,114,182,",
    github: "https://github.com/Santhoshvodnala/S_movies",
    live: "https://smovies-rho-eight.vercel.app/",
    stat: ["Spring MVC", "Hibernate ORM", "JWT Auth"],
  },
  {
    title: "Jobs Portal",
    subtitle: "Job Recruitment Platform",
    desc: "End-to-end job portal application connecting employers and job seekers. Features job listings, applicant management, role-based access, and Spring Security authentication.",
    tags: [
      "Java",
      "Spring Boot",
      "JavaScript",
      "PostgreSQL",
      "Spring Security",
    ],
    icon: "💼",
    color: "#0ea5e9",
    glow: "rgba(14,165,233,",
    github: "https://github.com/Santhoshvodnala/JobsPortal",
    live: null,
    stat: ["Role-Based Auth", "REST APIs", "Hibernate"],
  },
  {
    title: "WebMeet AI",
    subtitle: "AI-Powered Video Conferencing",
    desc: "Real-time video conferencing web app using WebRTC and Socket.io. Supports peer-to-peer video calls, live chat, and room-based meetings with AI-enhanced QnA integration via ChatGPT APIs.",
    tags: ["WebRTC", "Socket.io", "JavaScript", "Node.js", "ChatGPT API"],
    icon: "🎥",
    color: "#34d399",
    glow: "rgba(52,211,153,",
    github: "https://github.com/Santhoshvodnala/WebMeet-AI",
    live: null,
    stat: ["Peer-to-Peer", "Real-time Chat", "AI Q&A"],
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" style={{ padding: "8rem 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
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
            My work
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
            Featured Projects
          </h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "2rem",
          }}
        >
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "relative",
                background: "rgba(4,10,24,0.85)",
                border: `1px solid ${hovered === i ? p.color : "rgba(14,165,233,0.15)"}`,
                borderRadius: "18px",
                padding: "2rem",
                backdropFilter: "blur(14px)",
                transition: "all 0.35s ease",
                transform: hovered === i ? "translateY(-8px)" : "translateY(0)",
                boxShadow:
                  hovered === i
                    ? `0 24px 60px ${p.glow}0.18), 0 0 0 1px ${p.glow}0.3)`
                    : "0 4px 20px rgba(0,0,0,0.3)",
                overflow: "hidden",
                cursor: "default",
              }}
            >
              {/* Top glow bar */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, transparent 0%, ${p.color} 50%, transparent 100%)`,
                  opacity: hovered === i ? 1 : 0.35,
                  transition: "opacity 0.3s",
                }}
              />

              {/* Background glow */}
              {hovered === i && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(ellipse at 50% 0%, ${p.glow}0.07) 0%, transparent 60%)`,
                    pointerEvents: "none",
                  }}
                />
              )}

              {/* Icon + Title row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    background: `${p.glow}0.12)`,
                    border: `1px solid ${p.glow}0.35)`,
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.6rem",
                    flexShrink: 0,
                    boxShadow:
                      hovered === i ? `0 0 20px ${p.glow}0.35)` : "none",
                    transition: "box-shadow 0.3s",
                  }}
                >
                  {p.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      fontSize: "1.1rem",
                      color: hovered === i ? p.color : "#fff",
                      transition: "color 0.3s",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Exo 2', sans-serif",
                      fontSize: "0.75rem",
                      color: `${p.glow}0.7)`,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {p.subtitle}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  fontFamily: "'Exo 2', sans-serif",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.75,
                  fontSize: "0.9rem",
                  marginBottom: "1.2rem",
                }}
              >
                {p.desc}
              </p>

              {/* Feature pills */}
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                  marginBottom: "1.4rem",
                }}
              >
                {p.stat.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontFamily: "'Exo 2', sans-serif",
                      padding: "0.2rem 0.6rem",
                      background: `${p.glow}0.08)`,
                      border: `1px solid ${p.glow}0.2)`,
                      borderRadius: "4px",
                      fontSize: "0.7rem",
                      color: p.color,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Tech tags */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.45rem",
                  marginBottom: "1.5rem",
                }}
              >
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'Exo 2', sans-serif",
                      padding: "0.22rem 0.7rem",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "999px",
                      fontSize: "0.72rem",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA buttons */}
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "0.6rem 0.8rem",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "rgba(255,255,255,0.75)",
                    textDecoration: "none",
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.4rem",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                    e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.15)";
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <button
                  style={{
                    flex: 1,
                    padding: "0.6rem 0.8rem",
                    background: `${p.glow}0.12)`,
                    border: `1px solid ${p.glow}0.4)`,
                    borderRadius: "8px",
                    color: p.color,
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.4rem",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${p.glow}0.22)`;
                    e.currentTarget.style.boxShadow = `0 0 16px ${p.glow}0.3)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${p.glow}0.12)`;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  onClick={() => {
                    if (p.live) {
                      window.open(p.live, "_blank");
                    } else {
                      alert("Live demo coming soon!");
                    }
                  }}
                >
                  ▶ Live Demo
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View all repos link */}
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <a
            href="https://github.com/Santhoshvodnala?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "rgba(56,189,248,0.65)",
              textDecoration: "none",
              fontSize: "0.9rem",
              letterSpacing: "0.1em",
              borderBottom: "1px solid rgba(56,189,248,0.3)",
              paddingBottom: "2px",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#38bdf8";
              e.currentTarget.style.borderColor = "#38bdf8";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(56,189,248,0.65)";
              e.currentTarget.style.borderColor = "rgba(56,189,248,0.3)";
            }}
          >
            View All Repositories on GitHub →
          </a>
        </div>
      </div>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400;600;700&display=swap');`}</style>
    </section>
  );
}
