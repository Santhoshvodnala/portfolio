export default function Footer() {
  return (
    <footer
      style={{
        padding: "2.5rem 2rem",
        borderTop: "1px solid rgba(14,165,233,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
      }}
    >
      <div
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontWeight: 700,
          background: "linear-gradient(90deg, #0ea5e9, #38bdf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "0.15em",
        }}
      >
        VS.DEV
      </div>
      <p
        style={{
          fontFamily: "'Exo 2', sans-serif",
          color: "rgba(255,255,255,0.4)",
          fontSize: "0.85rem",
        }}
      >
        © 2025 Vodnala Santhosh. All rights reserved.
      </p>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {["GitHub", "LinkedIn", "Twitter"].map((s) => (
          <a
            key={s}
            href="#"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "rgba(56,189,248,0.6)",
              textDecoration: "none",
              fontSize: "0.85rem",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#0ea5e9")}
            onMouseLeave={(e) =>
              (e.target.style.color = "rgba(56,189,248,0.6)")
            }
          >
            {s}
          </a>
        ))}
      </div>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Exo+2:wght@400&display=swap');`}</style>
    </footer>
  );
}
