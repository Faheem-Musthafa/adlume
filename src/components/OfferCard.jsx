export default function OfferCard() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "52px",
        right: "36px",
        zIndex: 20,
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.65)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        padding: "14px 14px 10px",
        width: "230px",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
        <p style={{ fontFamily: "'Inter', sans-sans-serif", fontSize: "12px", fontWeight: 600, color: "#111", lineHeight: 1.4 }}>
          This Special Offer<br />Just for You!
        </p>
        <button
          style={{
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "rgba(0,0,0,0.08)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            flexShrink: 0,
          }}
        >
          <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
            <path d="M1 1l10 10M11 1L1 11" stroke="#444" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Plan row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#fff",
          borderRadius: "12px",
          padding: "10px 12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Avatar */}
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              overflow: "hidden",
              flexShrink: 0,
              background: "linear-gradient(135deg,#2dd4bf,#3b82f6)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format"
              alt="user"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div>
            <p style={{ fontFamily: "'Inter', sans-sans-serif", fontSize: "12px", fontWeight: 600, color: "#111", lineHeight: 1.3 }}>Monthly Plan</p>
            <p style={{ fontFamily: "'Inter', sans-sans-serif", fontSize: "11.5px", color: "#333", lineHeight: 1.3 }}>
              $1000{" "}
              <span style={{ color: "#16a34a", fontWeight: 600, fontSize: "10px" }}>-10%</span>
            </p>
          </div>
        </div>
        <button
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            background: "#111",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M7 7h10v10" />
          </svg>
        </button>
      </div>

      {/* Valid text */}
      <p style={{ fontFamily: "'Inter', sans-sans-serif", fontSize: "9.5px", color: "#aaa", marginTop: "7px", paddingLeft: "2px" }}>
        *Valid until March 15th
      </p>
    </div>
  );
}
