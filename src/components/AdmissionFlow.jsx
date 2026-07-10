import { ADMISSION_STATS } from "../data/dashboardData";

function FlowBox({ label, bg, color, border }) {
  return (
    <div
      style={{
        borderRadius: 6,
        padding: "4px 10px",
        fontSize: 9,
        fontWeight: 600,
        whiteSpace: "nowrap",
        textAlign: "center",
        background: bg,
        color,
        border: `1px solid ${border}`,
      }}
    >
      {label}
    </div>
  );
}

function Arrow({ ch = "▼" }) {
  return <div style={{ textAlign: "center", color: "#999", fontSize: 12, lineHeight: 1.4 }}>{ch}</div>;
}

export default function AdmissionFlow() {
  return (
    <div style={{ background: "#fff", border: "0.5px solid #dde2ec", borderRadius: 10, padding: 11 }}>
      <div style={{ fontSize: 10.5, fontWeight: 600, color: "#1a3a6b", marginBottom: 8 }}>Admission flow</div>

      {/* Flow diagram */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, padding: "2px 0" }}>
        <FlowBox label="Enquiry Received" bg="#e3f2fd" color="#1565c0" border="#90caf9" />
        <Arrow />
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <FlowBox label="Counselling" bg="#fff3e0" color="#e65100" border="#ffcc80" />
          <span style={{ color: "#aaa", fontSize: 11 }}>→</span>
          <FlowBox label="Documents" bg="#f3e5f5" color="#6a1b9a" border="#ce93d8" />
        </div>
        <Arrow />
        <FlowBox label="Fee Payment" bg="#e8f5e9" color="#2e7d32" border="#a5d6a7" />
        <Arrow />
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <FlowBox label="Admitted ✓" bg="#e8f5e9" color="#1b5e20" border="#66bb6a" />
          <span style={{ color: "#aaa", fontSize: 11 }}>|</span>
          <FlowBox label="Rejected ✗" bg="#ffebee" color="#b71c1c" border="#ef9a9a" />
        </div>
        <Arrow />
        <FlowBox label="ID Card Issued" bg="#1a3a6b" color="#fff" border="#1a3a6b" />
      </div>

      {/* Monthly stats */}
      <div style={{ marginTop: 10, borderTop: "0.5px solid #eee", paddingTop: 8 }}>
        <div style={{ fontSize: 9, color: "#888", marginBottom: 5, fontWeight: 600 }}>This month</div>
        {ADMISSION_STATS.map(({ label, value, color }) => (
          <div
            key={label}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "0.5px solid #f5f5f5" }}
          >
            <span style={{ fontSize: 9, color: "#555" }}>{label}</span>
            <span style={{ fontSize: 9.5, fontWeight: 600, color }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
