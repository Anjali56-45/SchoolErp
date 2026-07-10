import { STUDENTS } from "../data/dashboardData";

export default function StudentTable() {
  return (
    <div style={{ background: "#fff", border: "0.5px solid #dde2ec", borderRadius: 10, padding: 11 }}>
      <div style={{ fontSize: 10.5, fontWeight: 600, color: "#1a3a6b", marginBottom: 8 }}>Recent student activity</div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 9 }}>
        <thead>
          <tr>
            {["Student", "Class", "Attendance", "Fee status", "Last active"].map((h) => (
              <th
                key={h}
                style={{ background: "#f5f7fb", color: "#555", fontWeight: 600, padding: "5px 7px", textAlign: "left", borderBottom: "1px solid #e0e4ec" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STUDENTS.map(({ name, cls, att, attColor, fee, feeBg, feeColor, last }) => (
            <tr key={name} style={{ cursor: "default" }}>
              <td style={{ padding: "5px 7px", borderBottom: "0.5px solid #f0f0f0", color: "#333" }}>{name}</td>
              <td style={{ padding: "5px 7px", borderBottom: "0.5px solid #f0f0f0", color: "#555" }}>{cls}</td>
              <td style={{ padding: "5px 7px", borderBottom: "0.5px solid #f0f0f0", color: attColor, fontWeight: 600 }}>{att}</td>
              <td style={{ padding: "5px 7px", borderBottom: "0.5px solid #f0f0f0" }}>
                <span
                  style={{
                    borderRadius: 10,
                    padding: "2px 7px",
                    fontSize: 8,
                    fontWeight: 600,
                    background: feeBg,
                    color: feeColor,
                    display: "inline-block",
                  }}
                >
                  {fee}
                </span>
              </td>
              <td style={{ padding: "5px 7px", borderBottom: "0.5px solid #f0f0f0", color: "#aaa" }}>{last}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
