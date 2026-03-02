export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 2rem",
        textAlign: "center",
      }}
    >
      {/* Glowing circle backdrop */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "'Exo 2', sans-serif",
          color: "#0ea5e9",
          letterSpacing: "0.5em",
          textTransform: "uppercase",
          fontSize: "0.85rem",
          marginBottom: "1rem",
          opacity: 0.9,
          animation: "fadeUp 0.8s ease 0.2s both",
        }}
      >
        Welcome to my portfolio
      </p>

      {/* Main title */}
      <h1
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: "1.5rem",
          animation: "fadeUp 0.8s ease 0.4s both",
        }}
      >
        <span
          style={{
            background:
              "linear-gradient(135deg, #ffffff 0%, #38bdf8 50%, #0ea5e9 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Vodnala
          <br />
          Santhosh
        </span>
      </h1>

      {/* Role badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.5rem 1.5rem",
          border: "1px solid rgba(14,165,233,0.4)",
          borderRadius: "999px",
          background: "rgba(14,165,233,0.08)",
          backdropFilter: "blur(8px)",
          marginBottom: "2.5rem",
          animation: "fadeUp 0.8s ease 0.6s both",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#0ea5e9",
            boxShadow: "0 0 8px #0ea5e9",
            animation: "pulse 2s infinite",
          }}
        />
        <span
          style={{
            fontFamily: "'Exo 2', sans-serif",
            color: "#38bdf8",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontSize: "0.85rem",
          }}
        >
          Software Developer
        </span>
      </div>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeUp 0.8s ease 0.8s both",
        }}
      >
        <a
          href="#projects"
          style={{
            padding: "0.8rem 2.2rem",
            background: "linear-gradient(135deg, #0284c7, #0ea5e9)",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.1em",
            fontSize: "0.9rem",
            boxShadow: "0 0 20px rgba(14,165,233,0.35)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 0 35px rgba(14,165,233,0.6)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.boxShadow = "0 0 20px rgba(14,165,233,0.35)")
          }
        >
          View Projects
        </a>
        <a
          href="#contact"
          style={{
            padding: "0.8rem 2.2rem",
            background: "transparent",
            color: "#38bdf8",
            textDecoration: "none",
            borderRadius: "6px",
            border: "1px solid rgba(14,165,233,0.5)",
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.1em",
            fontSize: "0.9rem",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(14,165,233,0.1)";
            e.currentTarget.style.borderColor = "#0ea5e9";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(14,165,233,0.5)";
          }}
        >
          Hire Me
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.4rem",
          animation: "fadeUp 1s ease 1.2s both",
        }}
      >
        <span
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontSize: "0.7rem",
            color: "rgba(56,189,248,0.6)",
            letterSpacing: "0.2em",
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            width: 1,
            height: "40px",
            background:
              "linear-gradient(180deg, rgba(14,165,233,0.8) 0%, transparent 100%)",
            animation: "scrollPulse 2s infinite",
          }}
        />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400;600&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes scrollPulse {
          0% { opacity: 0; transform: scaleY(0); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
          100% { opacity: 0; transform: scaleY(1); transform-origin: bottom; }
        }
      `}</style>
    </section>
  );
}
