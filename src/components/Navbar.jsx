export default function Navbar() {
  return (
    <nav
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "22px 28px",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <circle cx="13" cy="13" r="12" stroke="#1a1a1a" strokeWidth="1.5" />
          <circle cx="13" cy="13" r="7" stroke="#1a1a1a" strokeWidth="1" />
          <circle cx="13" cy="13" r="3" fill="#1a1a1a" />
        </svg>
        <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "15px", color: "#111", letterSpacing: "-0.01em" }}>
          Gridline
        </span>
      </div>

      {/* Nav links */}
      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "36px",
          margin: 0,
          padding: 0,
        }}
      >
        {["Home", "About", "Services", "Project", "Testimonial"].map((item) => (
          <li key={item}>
            <a
              href="#"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13.5px",
                fontWeight: 400,
                color: "#333",
                textDecoration: "none",
              }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* Say Hello */}
      <button
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontFamily: "'Inter', sans-serif",
          fontSize: "13.5px",
          fontWeight: 500,
          color: "#111",
          padding: 0,
        }}
      >
        Say Hello
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 13s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" />
          <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" />
        </svg>
      </button>
    </nav>
  );
}
