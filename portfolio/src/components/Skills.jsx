import { useState, useEffect, useRef } from "react";

const CATEGORIES = {
  frontend: {
    label: "Frontend",
    color: "#f472b6",
    glow: "rgba(244,114,182,",
    skills: [
      { name: "React.js", icon: "⚛" },
      { name: "JavaScript", icon: "JS" },
      { name: "HTML5", icon: "H" },
      { name: "CSS3", icon: "C" },
    ],
  },
  backend: {
    label: "Backend",
    color: "#0ea5e9",
    glow: "rgba(14,165,233,",
    skills: [
      { name: "Java", icon: "☕" },
      { name: "Spring Boot", icon: "🍃" },
      { name: "Spring MVC", icon: "⚙" },
      { name: "Hibernate", icon: "♦" },
      { name: "Spring Security", icon: "🔒" },
      { name: "REST APIs", icon: "⇄" },
      { name: "OOP", icon: "◈" },
    ],
  },
  database: {
    label: "Database",
    color: "#a78bfa",
    glow: "rgba(167,139,250,",
    skills: [
      { name: "MySQL", icon: "🗄" },
      { name: "PostgreSQL", icon: "⬡" },
    ],
  },
  devops: {
    label: "DevOps & Tools",
    color: "#34d399",
    glow: "rgba(52,211,153,",
    skills: [
      { name: "Docker", icon: "🐳" },
      { name: "AWS", icon: "☁" },
      { name: "Linux", icon: "🐧" },
      { name: "Eclipse", icon: "◉" },
      { name: "VS Code", icon: "⬡" },
    ],
  },
};

const ALL_SKILLS = Object.entries(CATEGORIES).flatMap(([cat, meta]) =>
  meta.skills.map((s) => ({ ...s, cat, color: meta.color, glow: meta.glow })),
);

function HexCard({ skill, isHovered, onEnter, onLeave }) {
  const SIZE = 52;
  const W = SIZE * 2;
  const H = SIZE * 2;

  const hexPoints = (r) =>
    Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI / 180) * (60 * i - 30);
      return `${SIZE + r * Math.cos(angle)},${SIZE + r * Math.sin(angle)}`;
    }).join(" ");

  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: "relative",
        width: W,
        height: H,
        cursor: "pointer",
        transition: "transform 0.3s ease, filter 0.3s ease",
        transform: isHovered ? "scale(1.2) translateY(-8px)" : "scale(1)",
        filter: isHovered
          ? `drop-shadow(0 0 16px ${skill.color}) drop-shadow(0 0 32px ${skill.glow}0.5))`
          : `drop-shadow(0 0 4px ${skill.glow}0.25))`,
        zIndex: isHovered ? 20 : 1,
      }}
    >
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {/* Glow fill */}
        <polygon
          points={hexPoints(SIZE - 3)}
          fill={isHovered ? `${skill.glow}0.2)` : `${skill.glow}0.06)`}
        />
        {/* Border */}
        <polygon
          points={hexPoints(SIZE - 1)}
          fill="none"
          stroke={skill.color}
          strokeWidth={isHovered ? 2.5 : 1.2}
          opacity={isHovered ? 1 : 0.45}
        />
        {/* Inner accent ring */}
        {isHovered && (
          <polygon
            points={hexPoints(SIZE - 8)}
            fill="none"
            stroke={skill.color}
            strokeWidth={0.5}
            opacity={0.4}
          />
        )}
      </svg>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "3px",
          userSelect: "none",
        }}
      >
        <span style={{ fontSize: "1.2rem", lineHeight: 1 }}>{skill.icon}</span>
        <span
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontSize: skill.name.length > 9 ? "0.55rem" : "0.62rem",
            fontWeight: 700,
            color: isHovered ? skill.color : "rgba(255,255,255,0.8)",
            textAlign: "center",
            lineHeight: 1.25,
            maxWidth: "76px",
            transition: "color 0.25s",
          }}
        >
          {skill.name}
        </span>
      </div>
    </div>
  );
}

function FloatingField({ skills, activeFilter }) {
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [positions, setPositions] = useState([]);
  const [hovered, setHovered] = useState(null);
  const posRef = useRef([]);
  const velRef = useRef([]);
  const rafRef = useRef(null);
  const dimsRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      const h = e.contentRect.height;
      setDims({ w, h });
      dimsRef.current = { w, h };
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!dims.w || !dims.h) return;
    const HEX = 108;
    const PAD = 16;
    const maxX = dims.w - HEX - PAD;
    const maxY = dims.h - HEX - PAD;

    posRef.current = Array.from({ length: skills.length }, () => ({
      x: PAD + Math.random() * maxX,
      y: PAD + Math.random() * maxY,
    }));
    velRef.current = Array.from({ length: skills.length }, () => ({
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
    }));

    const tick = () => {
      const { w, h } = dimsRef.current;
      const mX = w - HEX - PAD;
      const mY = h - HEX - PAD;

      posRef.current = posRef.current.map((p, i) => {
        let { x, y } = p;
        let { vx, vy } = velRef.current[i];
        x += vx;
        y += vy;
        if (x < PAD) {
          vx = Math.abs(vx);
          x = PAD;
        }
        if (x > mX) {
          vx = -Math.abs(vx);
          x = mX;
        }
        if (y < PAD) {
          vy = Math.abs(vy);
          y = PAD;
        }
        if (y > mY) {
          vy = -Math.abs(vy);
          y = mY;
        }
        velRef.current[i] = { vx, vy };
        return { x, y };
      });
      setPositions([...posRef.current]);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dims, skills.length]);

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "100%", height: "500px" }}
    >
      {/* Connection lines */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {positions.length === skills.length &&
          skills.flatMap((s, i) =>
            skills.slice(i + 1).map((t, jj) => {
              const j = i + 1 + jj;
              if (s.cat !== t.cat) return null;
              const cx = 54;
              const x1 = positions[i].x + cx,
                y1 = positions[i].y + cx;
              const x2 = positions[j].x + cx,
                y2 = positions[j].y + cx;
              const dist = Math.hypot(x2 - x1, y2 - y1);
              if (dist > 280) return null;
              return (
                <line
                  key={`${i}-${j}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={s.color}
                  strokeWidth={0.8}
                  opacity={(1 - dist / 280) * 0.4}
                />
              );
            }),
          )}
      </svg>

      {/* Hexagons */}
      {positions.length === skills.length &&
        skills.map((skill, i) => {
          const dimmed = activeFilter && skill.cat !== activeFilter;
          return (
            <div
              key={skill.name}
              style={{
                position: "absolute",
                left: positions[i].x,
                top: positions[i].y,
                opacity: dimmed ? 0.12 : 1,
                transition: "opacity 0.4s ease",
                zIndex: hovered === i ? 20 : 1,
              }}
            >
              <HexCard
                skill={skill}
                isHovered={hovered === i}
                onEnter={() => setHovered(i)}
                onLeave={() => setHovered(null)}
              />
            </div>
          );
        })}
    </div>
  );
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState(null);

  return (
    <section
      id="skills"
      style={{
        padding: "8rem 2rem",
        background: "rgba(0,10,26,0.5)",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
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
            What I work with
          </p>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              background: "linear-gradient(135deg, #fff 0%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
              marginBottom: "2rem",
            }}
          >
            Technical Skills
          </h2>

          {/* Filter buttons */}
          <div
            style={{
              display: "flex",
              gap: "0.65rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: "1.5rem",
            }}
          >
            {[
              {
                key: null,
                label: "All",
                color: "#fff",
                glow: "rgba(255,255,255,",
              },
              ...Object.entries(CATEGORIES).map(([key, m]) => ({
                key,
                label: m.label,
                color: m.color,
                glow: m.glow,
              })),
            ].map(({ key, label, color, glow }) => {
              const active = activeFilter === key;
              return (
                <button
                  key={label}
                  onClick={() =>
                    setActiveFilter(active && key !== null ? null : key)
                  }
                  style={{
                    padding: "0.42rem 1.15rem",
                    borderRadius: "999px",
                    border: `1px solid ${active ? color : `${glow}0.25)`}`,
                    background: active ? `${glow}0.12)` : "transparent",
                    color: active ? color : `${glow}0.6)`,
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: "0.78rem",
                    letterSpacing: "0.08em",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: active ? `0 0 14px ${glow}0.3)` : "none",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Legend dots */}
          <div
            style={{
              display: "flex",
              gap: "1.8rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {Object.entries(CATEGORIES).map(([key, meta]) => (
              <div
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: meta.color,
                    boxShadow: `0 0 7px ${meta.color}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: "0.72rem",
                    color: "rgba(255,255,255,0.45)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {meta.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <FloatingField skills={ALL_SKILLS} activeFilter={activeFilter} />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400;600;700&display=swap');
      `}</style>
    </section>
  );
}
