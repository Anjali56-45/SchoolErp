export default function Topbar() {
  return (
    <div
      style={{
        background: "#1a3a6b",
        padding: "0 14px",
        height: 44,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
        borderBottom: "1px solid #1e4080",
      }}
    >
      {/* Left */}
      <div style={{ color: "#fff", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
        <i className="ti ti-menu-2" style={{ color: "#90caf9" }} aria-hidden="true" />
        Cadence School ERP
        <span style={{ color: "#5580a8", fontSize: 11, fontWeight: 400 }}>/ Welcome Desk</span>
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            background: "#142d54",
            border: "0.5px solid #2a5298",
            borderRadius: 6,
            padding: "4px 10px",
            display: "flex",
            alignItems: "center",
            gap: 6,
            width: 190,
          }}
        >
          <i className="ti ti-search" style={{ color: "#64b5f6", fontSize: 11 }} aria-hidden="true" />
          <input
            placeholder="Search student name or ID…"
            style={{ background: "none", border: "none", outline: "none", color: "#fff", fontSize: 10, width: "100%" }}
          />
        </div>
        {["ti-bell", "ti-message", "ti-calendar"].map((ic) => (
          <i key={ic} className={`ti ${ic}`} style={{ color: "#90caf9", fontSize: 16, cursor: "pointer" }} aria-hidden="true" />
        ))}
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: "#4fc3f7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 9,
            fontWeight: 700,
            color: "#142d54",
          }}
        >
          AD
        </div>
      </div>
    </div>
  );
}
