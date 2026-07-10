import React, { useEffect, useRef, useState } from "react";

// ─── Load external scripts/styles once ───────────────────────────────────────
function useExternalAssets() {
  useEffect(() => {
    if (!document.getElementById("chartjs-cdn")) {
      const s = document.createElement("script");
      s.id = "chartjs-cdn";
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js";
      document.head.appendChild(s);
    }
    if (!document.getElementById("tabler-css")) {
      const l = document.createElement("link");
      l.id = "tabler-css";
      l.rel = "stylesheet";
      l.href = "https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css";
      document.head.appendChild(l);
    }
  }, []);
}

// ─── Safe chart hook ──────────────────────────────────────────────────────────
function useChart(canvasRef, getConfig) {
  useEffect(() => {
    let chart = null;
    let attempts = 0;
    function tryInit() {
      if (window.Chart && canvasRef.current) {
        chart = new window.Chart(canvasRef.current, getConfig());
      } else if (attempts < 20) {
        attempts++;
        setTimeout(tryInit, 200);
      }
    }
    tryInit();
    return () => { if (chart) chart.destroy(); };
  }, []);
}

const BASE = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 600 },
  plugins: { legend: { display: false } },
};

// ─── Chart Components ─────────────────────────────────────────────────────────
function BarFeesChart() {
  const ref = useRef(null);
  useChart(ref, () => ({
    type: "bar",
    data: {
      labels: ["Unpaid", "Partial", "Paid"],
      datasets: [{ data: [42, 18, 176], backgroundColor: ["#e34948", "#eda100", "#2a78d6"], borderRadius: 5, barThickness: 30 }],
    },
    options: { ...BASE, scales: { x: { ticks: { font: { size: 8 } }, grid: { display: false } }, y: { ticks: { font: { size: 8 } }, grid: { color: "#f0f0f0" } } } },
  }));
  return <canvas ref={ref} style={{ display: "block" }} />;
}

function PieEnquiryChart() {
  const ref = useRef(null);
  useChart(ref, () => ({
    type: "pie",
    data: {
      labels: ["Active", "Won", "Passive", "Lost", "Dead"],
      datasets: [{ data: [28, 14, 9, 6, 3], backgroundColor: ["#2a78d6", "#1baf7a", "#eda100", "#e34948", "#aaa"], borderWidth: 2, borderColor: "#fff" }],
    },
    options: { ...BASE },
  }));
  return <canvas ref={ref} style={{ display: "block" }} />;
}

function LineAttendanceChart() {
  const ref = useRef(null);
  useChart(ref, () => ({
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      datasets: [
        { label: "Present", data: [198, 202, 195, 210, 205, 188], borderColor: "#1baf7a", backgroundColor: "rgba(27,175,122,0.1)", tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2 },
        { label: "Absent",  data: [18, 16, 22, 12, 15, 24],       borderColor: "#e34948", backgroundColor: "rgba(227,73,72,0.07)",  tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2 },
        { label: "Late",    data: [14, 12, 17, 10, 14, 20],        borderColor: "#eda100", backgroundColor: "rgba(237,161,0,0.07)",  tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2 },
      ],
    },
    options: { ...BASE, scales: { x: { ticks: { font: { size: 8 } }, grid: { display: false } }, y: { ticks: { font: { size: 8 } }, grid: { color: "#f0f0f0" } } } },
  }));
  return <canvas ref={ref} style={{ display: "block" }} />;
}

function DoughnutLibraryChart() {
  const ref = useRef(null);
  useChart(ref, () => ({
    type: "doughnut",
    data: {
      labels: ["Due return", "Returned", "Issued", "Available"],
      datasets: [{ data: [12, 48, 65, 110], backgroundColor: ["#eda100", "#1baf7a", "#2a78d6", "#e34948"], borderWidth: 2, borderColor: "#fff" }],
    },
    options: { ...BASE, cutout: "60%" },
  }));
  return <canvas ref={ref} style={{ display: "block" }} />;
}

function LineRevenueChart() {
  const ref = useRef(null);
  useChart(ref, () => ({
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        { label: "Revenue",  data: [380, 420, 390, 460, 482, 510], borderColor: "#2a78d6", backgroundColor: "rgba(42,120,214,0.08)", tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2 },
        { label: "Expenses", data: [200, 210, 195, 220, 210, 215], borderColor: "#e34948", backgroundColor: "rgba(227,73,72,0.06)",  tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2 },
      ],
    },
    options: {
      ...BASE,
      scales: {
        x: { ticks: { font: { size: 8 } }, grid: { display: false } },
        y: { ticks: { font: { size: 8 }, callback: (v) => v + "k" }, grid: { color: "#f0f0f0" } },
      },
    },
  }));
  return <canvas ref={ref} style={{ display: "block" }} />;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { icon: "ti-layout-dashboard", label: "Welcome Desk", active: true },
  { icon: "ti-users",            label: "Student Records" },
  { icon: "ti-credit-card",      label: "Payment Collection" },
  { icon: "ti-book",             label: "E-Learning" },
  { icon: "ti-mood-happy",       label: "Behaviour Records" },
  { icon: "ti-lock",             label: "Dual Authentication" },
  { icon: "ti-video",            label: "Greet Virtual Classes" },
  { icon: "ti-sitemap",          label: "Multi Branch" },
  { icon: "ti-brand-zoom",       label: "Zoom Virtual Classes" },
  { icon: "ti-currency-dollar",  label: "Revenue" },
  { icon: "ti-receipt",          label: "Expenditure" },
  { icon: "ti-clipboard-list",   label: "CBSE Examination" },
];

const KPI_CARDS = [
  { icon: "ti-cash",        color: "#1565c0", bg: "#e3f2fd", label: "Monthly Fees Collection", value: "₹4,82,500", sub: "↑ 12% vs last month", subColor: "#4caf50" },
  { icon: "ti-calculator",  color: "#e65100", bg: "#fff3e0", label: "Monthly Expenses",        value: "₹2,10,000", sub: "↓ 3% vs last month",  subColor: "#f44336" },
  { icon: "ti-users",       color: "#2e7d32", bg: "#e8f5e9", label: "Students",               value: "236",        sub: "Active enrollment",     subColor: "#9e9e9e" },
];

const CHARTS = [
  { id: "fees",    title: "📊 Fees overview",    Component: BarFeesChart,       legend: [{ c: "#e34948", l: "Unpaid" }, { c: "#eda100", l: "Partial" }, { c: "#2a78d6", l: "Paid" }] },
  { id: "enquiry", title: "🥧 Enquiry overview", Component: PieEnquiryChart,    legend: [{ c: "#2a78d6", l: "Active" }, { c: "#1baf7a", l: "Won" }, { c: "#eda100", l: "Passive" }, { c: "#e34948", l: "Lost" }, { c: "#aaa", l: "Dead" }] },
  { id: "attend",  title: "📈 Attendance trend", Component: LineAttendanceChart, legend: [{ c: "#1baf7a", l: "Present" }, { c: "#e34948", l: "Absent" }, { c: "#eda100", l: "Late" }] },
  { id: "lib",     title: "📚 Library overview", Component: DoughnutLibraryChart, legend: [{ c: "#eda100", l: "Due" }, { c: "#1baf7a", l: "Returned" }, { c: "#2a78d6", l: "Issued" }, { c: "#e34948", l: "Available" }] },
];

const PENDING_FEES = [
  { initials: "RK", name: "Rahul Kumar — 8A",  date: "01 Jul", amount: "₹8,500" },
  { initials: "SP", name: "Sneha Patel — 6B",  date: "05 Jul", amount: "₹6,200" },
  { initials: "AM", name: "Arjun Mehta — 10C", date: "08 Jul", amount: "₹12,000" },
  { initials: "PG", name: "Priya Gupta — 5A",  date: "10 Jul", amount: "₹5,800" },
];

// ─── ERP Table Data ───────────────────────────────────────────────────────────
const STUDENTS_DATA = [
  { adm: "#2401", initials: "RK", bg: "#e3f2fd", fg: "#1565c0", name: "Rahul Kumar",  cls: "8-A",  parent: "Suresh Kumar",  phone: "9876543210", dob: "12 Mar 2012", house: "Sapphire", houseColor: "blue",   status: "Active" },
  { adm: "#2402", initials: "SP", bg: "#fce4ec", fg: "#c62828", name: "Sneha Patel",  cls: "6-B",  parent: "Ramesh Patel",  phone: "9845612300", dob: "05 Jun 2013", house: "Emerald",  houseColor: "green",  status: "Active" },
  { adm: "#2403", initials: "AM", bg: "#f3e5f5", fg: "#6a1b9a", name: "Arjun Mehta",  cls: "10-C", parent: "Vikram Mehta",  phone: "9912345678", dob: "22 Jan 2010", house: "Ruby",     houseColor: "red",    status: "On Leave" },
  { adm: "#2404", initials: "PG", bg: "#e8f5e9", fg: "#2e7d32", name: "Priya Gupta",  cls: "5-A",  parent: "Manoj Gupta",   phone: "9988776655", dob: "18 Sep 2014", house: "Amber",    houseColor: "orange", status: "Active" },
  { adm: "#2405", initials: "KS", bg: "#fff3e0", fg: "#e65100", name: "Karan Sharma", cls: "9-B",  parent: "Deepak Sharma", phone: "9765432101", dob: "07 Dec 2010", house: "Sapphire", houseColor: "blue",   status: "Active" },
  { adm: "#2406", initials: "DV", bg: "#e8eaf6", fg: "#283593", name: "Divya Verma",  cls: "7-A",  parent: "Anita Verma",   phone: "9654321098", dob: "30 Apr 2012", house: "Emerald",  houseColor: "green",  status: "TC Issued" },
  { adm: "#2407", initials: "NS", bg: "#fce4ec", fg: "#880e4f", name: "Neha Singh",   cls: "6-C",  parent: "Rajiv Singh",   phone: "9543210987", dob: "14 Aug 2013", house: "Ruby",     houseColor: "red",    status: "Active" },
  { adm: "#2408", initials: "MT", bg: "#e0f2f1", fg: "#00695c", name: "Mohit Tiwari", cls: "10-A", parent: "Sanjay Tiwari", phone: "9432109876", dob: "02 Feb 2010", house: "Amber",    houseColor: "orange", status: "Active" },
];

const FEES_DATA = [
  { receipt: "#R-1041", name: "Rahul Kumar",  cls: "8-A",  month: "Jun 2025", total: "₹12,500", paid: "₹4,000",  balance: "₹8,500",  balNeg: true,  date: "—",         mode: null,     status: "Partial" },
  { receipt: "#R-1042", name: "Sneha Patel",  cls: "6-B",  month: "Jun 2025", total: "₹10,000", paid: "₹3,800",  balance: "₹6,200",  balNeg: true,  date: "—",         mode: null,     status: "Partial" },
  { receipt: "#R-1043", name: "Arjun Mehta",  cls: "10-C", month: "Jun 2025", total: "₹15,000", paid: "₹0",      balance: "₹15,000", balNeg: true,  date: "—",         mode: null,     status: "Unpaid" },
  { receipt: "#R-1044", name: "Priya Gupta",  cls: "5-A",  month: "Jun 2025", total: "₹9,500",  paid: "₹3,700",  balance: "₹5,800",  balNeg: true,  date: "—",         mode: null,     status: "Partial" },
  { receipt: "#R-1045", name: "Karan Sharma", cls: "9-B",  month: "Jun 2025", total: "₹13,000", paid: "₹13,000", balance: "₹0",      balNeg: false, date: "12 Jun 25", mode: "UPI",    status: "Paid" },
  { receipt: "#R-1046", name: "Divya Verma",  cls: "7-A",  month: "Jun 2025", total: "₹11,000", paid: "₹11,000", balance: "₹0",      balNeg: false, date: "10 Jun 25", mode: "Cash",   status: "Paid" },
  { receipt: "#R-1047", name: "Neha Singh",   cls: "6-C",  month: "Jun 2025", total: "₹10,000", paid: "₹10,000", balance: "₹0",      balNeg: false, date: "08 Jun 25", mode: "Online", status: "Paid" },
  { receipt: "#R-1048", name: "Mohit Tiwari", cls: "10-A", month: "Jun 2025", total: "₹15,000", paid: "₹0",      balance: "₹15,000", balNeg: true,  date: "—",         mode: null,     status: "Unpaid" },
];

const ATTENDANCE_DATA = [
  { adm: "#2401", name: "Rahul Kumar",  cls: "8-A",  present: 22, absent: 2, late: 2, total: 26, pct: 84.6, pctColor: "#1baf7a", remark: "Good" },
  { adm: "#2402", name: "Sneha Patel",  cls: "6-B",  present: 25, absent: 1, late: 0, total: 26, pct: 96.2, pctColor: "#1baf7a", remark: "Excellent" },
  { adm: "#2403", name: "Arjun Mehta",  cls: "10-C", present: 18, absent: 6, late: 2, total: 26, pct: 69.2, pctColor: "#e34948", remark: "Low" },
  { adm: "#2404", name: "Priya Gupta",  cls: "5-A",  present: 24, absent: 1, late: 1, total: 26, pct: 92.3, pctColor: "#1baf7a", remark: "Good" },
  { adm: "#2405", name: "Karan Sharma", cls: "9-B",  present: 23, absent: 2, late: 1, total: 26, pct: 88.5, pctColor: "#1baf7a", remark: "Good" },
  { adm: "#2406", name: "Divya Verma",  cls: "7-A",  present: 20, absent: 4, late: 2, total: 26, pct: 76.9, pctColor: "#eda100", remark: "Average" },
  { adm: "#2407", name: "Neha Singh",   cls: "6-C",  present: 26, absent: 0, late: 0, total: 26, pct: 100,  pctColor: "#1baf7a", remark: "Excellent" },
  { adm: "#2408", name: "Mohit Tiwari", cls: "10-A", present: 21, absent: 3, late: 2, total: 26, pct: 80.8, pctColor: "#1baf7a", remark: "Good" },
];

const STAFF_DATA = [
  { id: "#E-001", initials: "RS", bg: "#e3f2fd", fg: "#1565c0", name: "Ritu Sharma",   desig: "Principal",    dept: "Administration", phone: "9811223344", join: "01 Apr 2015", salary: "₹85,000", status: "Active" },
  { id: "#E-002", initials: "AK", bg: "#e8f5e9", fg: "#2e7d32", name: "Anil Kumar",    desig: "PGT Science",  dept: "Science",        phone: "9822334455", join: "15 Jul 2018", salary: "₹52,000", status: "Active" },
  { id: "#E-003", initials: "MP", bg: "#fff3e0", fg: "#e65100", name: "Meena Pillai",  desig: "TGT Maths",    dept: "Mathematics",    phone: "9833445566", join: "10 Jun 2017", salary: "₹44,000", status: "Active" },
  { id: "#E-004", initials: "SC", bg: "#f3e5f5", fg: "#6a1b9a", name: "Sunita Chauhan",desig: "PRT English",  dept: "English",        phone: "9844556677", join: "05 Mar 2020", salary: "₹38,000", status: "On Leave" },
  { id: "#E-005", initials: "VJ", bg: "#fce4ec", fg: "#c62828", name: "Vijay Joshi",   desig: "Sports Coach", dept: "Sports",         phone: "9855667788", join: "01 Aug 2019", salary: "₹32,000", status: "Active" },
  { id: "#E-006", initials: "LM", bg: "#e0f2f1", fg: "#00695c", name: "Lalita Mishra", desig: "Accountant",   dept: "Admin",          phone: "9866778899", join: "12 Jan 2016", salary: "₹40,000", status: "Active" },
];

const EXAM_DATA = [
  { roll: 101, name: "Rahul Kumar",  cls: "8-A",  maths: 78, sci: 82, eng: 71, hindi: 85, sst: 74, total: "390/500", pct: "78%",    grade: "B+", result: "Pass" },
  { roll: 102, name: "Sneha Patel",  cls: "6-B",  maths: 95, sci: 91, eng: 88, hindi: 92, sst: 89, total: "455/500", pct: "91%",    grade: "A+", result: "Pass" },
  { roll: 103, name: "Arjun Mehta",  cls: "10-C", maths: 52, sci: 48, eng: 55, hindi: 60, sst: 45, total: "260/500", pct: "52%",    grade: "C",  result: "Pass" },
  { roll: 104, name: "Priya Gupta",  cls: "5-A",  maths: 88, sci: 85, eng: 90, hindi: 87, sst: 84, total: "434/500", pct: "86.8%",  grade: "A",  result: "Pass" },
  { roll: 105, name: "Karan Sharma", cls: "9-B",  maths: 72, sci: 68, eng: 75, hindi: 70, sst: 65, total: "350/500", pct: "70%",    grade: "B",  result: "Pass" },
  { roll: 106, name: "Divya Verma",  cls: "7-A",  maths: 35, sci: 42, eng: 38, hindi: 45, sst: 30, total: "190/500", pct: "38%",    grade: "F",  result: "Fail" },
  { roll: 107, name: "Neha Singh",   cls: "6-C",  maths: 98, sci: 96, eng: 94, hindi: 99, sst: 97, total: "484/500", pct: "96.8%",  grade: "A+", result: "Pass" },
  { roll: 108, name: "Mohit Tiwari", cls: "10-A", maths: 65, sci: 70, eng: 62, hindi: 68, sst: 60, total: "325/500", pct: "65%",    grade: "B",  result: "Pass" },
];

// ─── Shared UI helpers ────────────────────────────────────────────────────────
function Legend({ items }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 5 }}>
      {items.map(({ c, l }) => (
        <div key={l} style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 8, color: "#555" }}>
          <div style={{ width: 7, height: 7, borderRadius: 1, background: c, flexShrink: 0 }} />
          {l}
        </div>
      ))}
    </div>
  );
}

function Badge({ type, children }) {
  const colors = {
    green:  { background: "#e8f5e9", color: "#2e7d32" },
    red:    { background: "#ffebee", color: "#c62828" },
    orange: { background: "#fff3e0", color: "#e65100" },
    blue:   { background: "#e3f2fd", color: "#1565c0" },
    grey:   { background: "#f5f5f5", color: "#616161" },
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 7px", borderRadius: 10, fontSize: 8.5, fontWeight: 600, ...colors[type] }}>
      {children}
    </span>
  );
}

function statusBadge(status) {
  if (status === "Active" || status === "Pass" || status === "Paid" || status === "Excellent") return <Badge type="green">{status}</Badge>;
  if (status === "Fail" || status === "Unpaid" || status === "Low") return <Badge type="red">{status}</Badge>;
  if (status === "On Leave" || status === "Partial" || status === "Average") return <Badge type="orange">{status}</Badge>;
  if (status === "TC Issued" || status === "Good") return <Badge type="grey">{status}</Badge>;
  return <Badge type="blue">{status}</Badge>;
}

function Avatar({ initials, bg, fg, size = 24 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: bg, color: fg, fontSize: size * 0.375, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      {initials}
    </div>
  );
}

function ERPToolbar({ searchPlaceholder, onSearch, filters, onExport, chips }) {
  return (
    <div>
      {chips && (
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 8 }}>
          {chips.map(({ dot, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 4, background: "#fff", border: "1px solid #e0e0e0", borderRadius: 20, padding: "3px 10px", fontSize: 9.5, color: "#444" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: dot }} />
              {label}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#f5f7fa", border: "1px solid #e0e0e0", borderRadius: 6, padding: "5px 9px", flex: 1, maxWidth: 240 }}>
          <i className="ti ti-search" style={{ color: "#9e9e9e", fontSize: 12 }} />
          <input placeholder={searchPlaceholder} onChange={e => onSearch && onSearch(e.target.value)} style={{ border: "none", background: "none", outline: "none", fontSize: 10, color: "#333", width: "100%" }} />
        </div>
        {filters && filters.map(({ options }, i) => (
          <select key={i} style={{ border: "1px solid #e0e0e0", borderRadius: 6, padding: "4px 8px", fontSize: 10, color: "#444", background: "#fff", cursor: "pointer" }}>
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
        <button onClick={onExport} style={{ background: "#1a3a6b", color: "#fff", border: "none", borderRadius: 6, padding: "5px 11px", fontSize: 10, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          <i className="ti ti-download" style={{ fontSize: 11 }} /> Export
        </button>
      </div>
    </div>
  );
}

function Pagination({ showing, total, label = "records" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
      <div style={{ fontSize: 9.5, color: "#9e9e9e" }}>Showing 1–{showing} of {total} {label}</div>
      <div style={{ display: "flex", gap: 3 }}>
        {["‹", "1", "2", "3", "›"].map((p, i) => (
          <button key={i} style={{ border: "1px solid #e0e0e0", background: p === "1" ? "#1a3a6b" : "#fff", color: p === "1" ? "#fff" : "#444", borderColor: p === "1" ? "#1a3a6b" : "#e0e0e0", borderRadius: 4, padding: "3px 8px", fontSize: 9.5, cursor: "pointer" }}>
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── ERP Table Tabs ───────────────────────────────────────────────────────────
const ERP_TABS = [
  { key: "students",   icon: "ti-users",          label: "Students" },
  { key: "fees",       icon: "ti-credit-card",    label: "Fees Ledger" },
  { key: "attendance", icon: "ti-calendar-check", label: "Attendance" },
  { key: "staff",      icon: "ti-briefcase",      label: "Staff" },
  { key: "exam",       icon: "ti-clipboard-list", label: "Exam Results" },
];

const thStyle = { padding: "8px 10px", textAlign: "left", fontSize: 9.5, fontWeight: 700, color: "#1a3a6b", borderBottom: "1.5px solid #e3f2fd", whiteSpace: "nowrap", background: "#f5f8ff" };
const tdStyle = { padding: "7px 10px", borderBottom: "0.5px solid #f0f0f0", color: "#333", verticalAlign: "middle", fontSize: 10 };

function StudentsTab() {
  const [query, setQuery] = useState("");
  const rows = STUDENTS_DATA.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) || r.adm.includes(query) || r.cls.includes(query));
  return (
    <div>
      <ERPToolbar
        searchPlaceholder="Search student..."
        onSearch={setQuery}
        filters={[{ options: ["All Classes", "Class 5", "Class 6", "Class 8", "Class 10"] }, { options: ["All Status", "Active", "On Leave", "TC Issued"] }]}
        chips={[{ dot: "#2a78d6", label: "Total: 236" }, { dot: "#1baf7a", label: "Active: 218" }, { dot: "#e34948", label: "TC Issued: 12" }, { dot: "#eda100", label: "On Leave: 6" }]}
      />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
          <thead><tr>
            {["Adm No", "Student Name", "Class / Sec", "Parent", "Contact", "DOB", "House", "Status", "Actions"].map(h => <th key={h} style={thStyle}>{h}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.adm} style={{ cursor: "default" }} onMouseEnter={e => e.currentTarget.querySelectorAll("td").forEach(td => td.style.background = "#fafbff")} onMouseLeave={e => e.currentTarget.querySelectorAll("td").forEach(td => td.style.background = "")}>
                <td style={tdStyle}>{r.adm}</td>
                <td style={tdStyle}><div style={{ display: "flex", alignItems: "center", gap: 7 }}><Avatar initials={r.initials} bg={r.bg} fg={r.fg} />{r.name}</div></td>
                <td style={tdStyle}>{r.cls}</td>
                <td style={tdStyle}>{r.parent}</td>
                <td style={tdStyle}>{r.phone}</td>
                <td style={tdStyle}>{r.dob}</td>
                <td style={tdStyle}><Badge type={r.houseColor}>{r.house}</Badge></td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
                <td style={tdStyle}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9e9e9e", fontSize: 13, padding: "2px 3px", borderRadius: 4 }}><i className="ti ti-eye" /></button>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9e9e9e", fontSize: 13, padding: "2px 3px", borderRadius: 4 }}><i className="ti ti-edit" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination showing={rows.length} total={236} label="students" />
    </div>
  );
}

function FeesTab() {
  const [query, setQuery] = useState("");
  const rows = FEES_DATA.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <ERPToolbar
        searchPlaceholder="Search student..."
        onSearch={setQuery}
        filters={[{ options: ["All Months", "Apr 2025", "May 2025", "Jun 2025", "Jul 2025"] }, { options: ["All Status", "Paid", "Partial", "Unpaid"] }]}
        chips={[{ dot: "#2a78d6", label: "Total Due: ₹14,82,000" }, { dot: "#1baf7a", label: "Collected: ₹11,20,500" }, { dot: "#e34948", label: "Pending: ₹3,61,500" }]}
      />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
          <thead><tr>
            {["Receipt No", "Student Name", "Class", "Month", "Total Fees", "Paid", "Balance", "Payment Date", "Mode", "Status"].map(h => <th key={h} style={thStyle}>{h}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.receipt}>
                <td style={tdStyle}>{r.receipt}</td>
                <td style={tdStyle}>{r.name}</td>
                <td style={tdStyle}>{r.cls}</td>
                <td style={tdStyle}>{r.month}</td>
                <td style={tdStyle}>{r.total}</td>
                <td style={tdStyle}>{r.paid}</td>
                <td style={{ ...tdStyle, color: r.balNeg ? "#c62828" : "#2e7d32", fontWeight: 600 }}>{r.balance}</td>
                <td style={tdStyle}>{r.date}</td>
                <td style={tdStyle}>{r.mode ? <Badge type={r.mode === "UPI" ? "blue" : r.mode === "Cash" ? "grey" : "blue"}>{r.mode}</Badge> : "—"}</td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination showing={rows.length} total={236} label="records" />
    </div>
  );
}

function AttendanceTab() {
  const [query, setQuery] = useState("");
  const rows = ATTENDANCE_DATA.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <ERPToolbar
        searchPlaceholder="Search student..."
        onSearch={setQuery}
        filters={[{ options: ["Jun 2025", "May 2025", "Apr 2025"] }, { options: ["All Classes", "Class 6", "Class 8", "Class 10"] }]}
        chips={[{ dot: "#1baf7a", label: "Avg Present: 89.2%" }, { dot: "#e34948", label: "Avg Absent: 6.8%" }, { dot: "#eda100", label: "Avg Late: 4%" }]}
      />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
          <thead><tr>
            {["Adm No", "Student Name", "Class", "Present", "Absent", "Late", "Total Days", "% Attendance", "Remark"].map(h => <th key={h} style={thStyle}>{h}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.adm}>
                <td style={tdStyle}>{r.adm}</td>
                <td style={tdStyle}>{r.name}</td>
                <td style={tdStyle}>{r.cls}</td>
                <td style={{ ...tdStyle, color: "#2e7d32", fontWeight: 600 }}>{r.present}</td>
                <td style={{ ...tdStyle, color: "#c62828" }}>{r.absent}</td>
                <td style={{ ...tdStyle, color: "#e65100" }}>{r.late}</td>
                <td style={tdStyle}>{r.total}</td>
                <td style={tdStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{ background: "#e0e0e0", borderRadius: 3, height: 5, width: 70, overflow: "hidden", display: "inline-block" }}>
                      <div style={{ height: "100%", borderRadius: 3, background: r.pctColor, width: `${r.pct}%` }} />
                    </div>
                    <span>{r.pct}%</span>
                  </div>
                </td>
                <td style={tdStyle}>{statusBadge(r.remark)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination showing={rows.length} total={236} label="students" />
    </div>
  );
}

function StaffTab() {
  const [query, setQuery] = useState("");
  const rows = STAFF_DATA.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <ERPToolbar
        searchPlaceholder="Search staff..."
        onSearch={setQuery}
        filters={[{ options: ["All Dept", "Science", "Maths", "English", "Admin"] }]}
        chips={[{ dot: "#2a78d6", label: "Total Staff: 38" }, { dot: "#1baf7a", label: "Teaching: 26" }, { dot: "#eda100", label: "Non-Teaching: 12" }]}
      />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
          <thead><tr>
            {["Emp ID", "Name", "Designation", "Department", "Contact", "Join Date", "Salary", "Status", "Actions"].map(h => <th key={h} style={thStyle}>{h}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td style={tdStyle}>{r.id}</td>
                <td style={tdStyle}><div style={{ display: "flex", alignItems: "center", gap: 7 }}><Avatar initials={r.initials} bg={r.bg} fg={r.fg} />{r.name}</div></td>
                <td style={tdStyle}>{r.desig}</td>
                <td style={tdStyle}>{r.dept}</td>
                <td style={tdStyle}>{r.phone}</td>
                <td style={tdStyle}>{r.join}</td>
                <td style={tdStyle}>{r.salary}</td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
                <td style={tdStyle}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9e9e9e", fontSize: 13, padding: "2px 3px", borderRadius: 4 }}><i className="ti ti-eye" /></button>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#9e9e9e", fontSize: 13, padding: "2px 3px", borderRadius: 4 }}><i className="ti ti-edit" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination showing={rows.length} total={38} label="staff members" />
    </div>
  );
}

function ExamTab() {
  const [query, setQuery] = useState("");
  const rows = EXAM_DATA.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
  const gradeColor = (g) => g === "A+" || g === "A" ? "green" : g === "B+" || g === "B" ? "blue" : g === "C" ? "orange" : "red";
  return (
    <div>
      <ERPToolbar
        searchPlaceholder="Search student..."
        onSearch={setQuery}
        filters={[{ options: ["Term 1 2025", "Term 2 2025", "Annual 2024"] }, { options: ["All Classes", "Class 10", "Class 8", "Class 6"] }]}
        chips={[{ dot: "#1baf7a", label: "Pass: 219" }, { dot: "#e34948", label: "Fail: 11" }, { dot: "#2a78d6", label: "Distinction: 48" }, { dot: "#eda100", label: "Avg Score: 74.2%" }]}
      />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
          <thead><tr>
            {["Roll No", "Student Name", "Class", "Maths", "Science", "English", "Hindi", "SST", "Total", "%", "Grade", "Result"].map(h => <th key={h} style={thStyle}>{h}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.roll}>
                <td style={tdStyle}>{r.roll}</td>
                <td style={tdStyle}>{r.name}</td>
                <td style={tdStyle}>{r.cls}</td>
                <td style={tdStyle}>{r.maths}</td>
                <td style={tdStyle}>{r.sci}</td>
                <td style={tdStyle}>{r.eng}</td>
                <td style={tdStyle}>{r.hindi}</td>
                <td style={tdStyle}>{r.sst}</td>
                <td style={{ ...tdStyle, fontWeight: 600 }}>{r.total}</td>
                <td style={tdStyle}>{r.pct}</td>
                <td style={tdStyle}><Badge type={gradeColor(r.grade)}>{r.grade}</Badge></td>
                <td style={tdStyle}>{statusBadge(r.result)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination showing={rows.length} total={230} label="results" />
    </div>
  );
}

// ─── ERP Section ──────────────────────────────────────────────────────────────
function ERPSection() {
  const [activeTab, setActiveTab] = useState("students");
  return (
    <div style={{ background: "#fff", border: "0.5px solid #e0e0e0", borderRadius: 9, padding: 13, marginTop: 9 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#1a3a6b", marginBottom: 9, paddingBottom: 6, borderBottom: "2px solid #e3f2fd", display: "flex", alignItems: "center", gap: 6 }}>
        <i className="ti ti-database" style={{ color: "#2a78d6", fontSize: 16 }} />
        ERP Data Tables
      </div>
      {/* Tabs */}
      <div style={{ display: "flex", gap: 0, marginBottom: 10, borderBottom: "2px solid #e0e0e0" }}>
        {ERP_TABS.map(({ key, icon, label }) => (
          <div
            key={key}
            onClick={() => setActiveTab(key)}
            style={{
              padding: "7px 16px", fontSize: 10.5, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
              color: activeTab === key ? "#1a3a6b" : "#757575",
              borderBottom: activeTab === key ? "2px solid #1a3a6b" : "2px solid transparent",
              marginBottom: -2,
              transition: "all 0.15s",
            }}
          >
            <i className={`ti ${icon}`} style={{ fontSize: 12 }} />
            {label}
          </div>
        ))}
      </div>
      {/* Tab content */}
      {activeTab === "students"   && <StudentsTab />}
      {activeTab === "fees"       && <FeesTab />}
      {activeTab === "attendance" && <AttendanceTab />}
      {activeTab === "staff"      && <StaffTab />}
      {activeTab === "exam"       && <ExamTab />}
    </div>
  );
}

// ─── Flowchart ────────────────────────────────────────────────────────────────
function AdmissionFlow() {
  const fbox = (label, bg, color, border) => (
    <div style={{ borderRadius: 6, padding: "4px 9px", fontSize: 8, fontWeight: 600, background: bg, color, border: `1px solid ${border}`, whiteSpace: "nowrap" }}>
      {label}
    </div>
  );
  const arrow = (ch) => <div style={{ textAlign: "center", color: "#888", fontSize: 11, lineHeight: 1.3 }}>{ch}</div>;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, padding: "4px 0" }}>
      <div style={{ display: "flex", justifyContent: "center" }}>{fbox("Enquiry Received", "#e3f2fd", "#1565c0", "#90caf9")}</div>
      {arrow("▼")}
      <div style={{ display: "flex", alignItems: "center", gap: 5, justifyContent: "center" }}>
        {fbox("Counselling", "#fff3e0", "#e65100", "#ffcc80")}
        <span style={{ color: "#888", fontSize: 11 }}>→</span>
        {fbox("Documents", "#f3e5f5", "#6a1b9a", "#ce93d8")}
      </div>
      {arrow("▼")}
      <div style={{ display: "flex", justifyContent: "center" }}>{fbox("Fee Payment", "#e8f5e9", "#2e7d32", "#a5d6a7")}</div>
      {arrow("▼")}
      <div style={{ display: "flex", alignItems: "center", gap: 5, justifyContent: "center" }}>
        {fbox("Admitted ✓", "#e8f5e9", "#1b5e20", "#66bb6a")}
        <span style={{ color: "#888", fontSize: 11 }}>|</span>
        {fbox("Rejected ✗", "#ffebee", "#b71c1c", "#ef9a9a")}
      </div>
      {arrow("▼")}
      <div style={{ display: "flex", justifyContent: "center" }}>{fbox("ID Card Issued", "#1a3a6b", "#fff", "#1a3a6b")}</div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  useExternalAssets();
  const [activeNav, setActiveNav] = useState("Welcome Desk");

  const s = {
    wrap:    { display: "flex", height: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: "#f0f2f5" },
    sidebar: { width: 192, background: "#1a3a6b", display: "flex", flexDirection: "column", flexShrink: 0, overflowY: "auto" },
    logo:    { padding: "11px 13px", background: "#142d54", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 },
    sess:    { background: "#142d54", padding: "5px 13px", fontSize: 9.5, color: "#90caf9", borderBottom: "1px solid #1e4080" },
    main:    { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
    topbar:  { background: "#1a3a6b", padding: "0 13px", height: 40, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 },
    body:    { flex: 1, overflowY: "auto", padding: 9, background: "#f0f2f5" },
    card:    { background: "#fff", border: "0.5px solid #e0e0e0", borderRadius: 9 },
  };

  return (
    <div style={s.wrap}>
      {/* Sidebar */}
      <div style={s.sidebar}>
        <div style={s.logo}>
          <i className="ti ti-school" style={{ color: "#4fc3f7", fontSize: 20 }} />
          <div>
            <div style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>CADENCE</div>
            <div style={{ color: "#64b5f6", fontSize: 8.5 }}>INFOTECH</div>
          </div>
        </div>
        <div style={s.sess}>📅 Session: 2025-26</div>
        <div style={{ padding: "3px 0" }}>
          {NAV_ITEMS.map(({ icon, label }) => (
            <div
              key={label}
              onClick={() => setActiveNav(label)}
              style={{
                display: "flex", alignItems: "center", gap: 7, padding: "6px 13px",
                fontSize: 10.5, cursor: "pointer",
                color: activeNav === label ? "#fff" : "#b3cde8",
                background: activeNav === label ? "#1e4080" : "transparent",
              }}
            >
              <i className={`ti ${icon}`} style={{ fontSize: 13 }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={s.main}>
        {/* Topbar */}
        <div style={s.topbar}>
          <div style={{ color: "#fff", fontSize: 12.5, fontWeight: 500, display: "flex", alignItems: "center", gap: 7 }}>
            <i className="ti ti-menu-2" style={{ color: "#90caf9" }} /> Cadence School ERP
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ background: "#142d54", border: "0.5px solid #2a5298", borderRadius: 5, padding: "3px 9px", display: "flex", alignItems: "center", gap: 5, width: 175 }}>
              <i className="ti ti-search" style={{ color: "#64b5f6", fontSize: 11 }} />
              <input placeholder="Search by Student Name" style={{ background: "none", border: "none", outline: "none", color: "#fff", fontSize: 10, width: "100%" }} />
            </div>
            {["ti-bell", "ti-message", "ti-calendar"].map((ic) => (
              <i key={ic} className={`ti ${ic}`} style={{ color: "#90caf9", fontSize: 15, cursor: "pointer" }} />
            ))}
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#4fc3f7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "#142d54" }}>AD</div>
          </div>
        </div>

        {/* Body */}
        <div style={s.body}>

          {/* KPI Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 9 }}>
            {KPI_CARDS.map(({ icon, color, bg, label, value, sub, subColor }) => (
              <div key={label} style={{ ...s.card, padding: "9px 12px", display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 34, height: 34, borderRadius: 7, background: bg, color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>
                  <i className={`ti ${icon}`} />
                </div>
                <div>
                  <div style={{ fontSize: 8.5, color: "#757575" }}>{label}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#111", lineHeight: 1.2 }}>{value}</div>
                  <div style={{ fontSize: 8, color: subColor }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Charts */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 9 }}>
            {CHARTS.map(({ id, title, Component, legend }) => (
              <div key={id} style={{ ...s.card, padding: 9 }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: "#222", marginBottom: 5 }}>{title}</div>
                <div style={{ position: "relative", height: 115 }}>
                  <Component />
                </div>
                <Legend items={legend} />
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div style={{ ...s.card, padding: 9 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#1a3a6b", marginBottom: 6 }}>🔄 Admission flow</div>
              <AdmissionFlow />
            </div>
            <div style={{ ...s.card, padding: 9 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#1a3a6b", marginBottom: 5 }}>📉 Revenue vs Expenses</div>
              <div style={{ position: "relative", height: 130 }}>
                <LineRevenueChart />
              </div>
              <Legend items={[{ c: "#2a78d6", l: "Revenue" }, { c: "#e34948", l: "Expenses" }]} />
              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: 9, fontWeight: 600, color: "#c62828", marginBottom: 4 }}>🕐 Fees awaiting payment</div>
                {PENDING_FEES.map(({ initials, name, date, amount }) => (
                  <div key={name} style={{ display: "flex", alignItems: "center", gap: 7, padding: "4px 0", borderBottom: "0.5px solid #f5f5f5" }}>
                    <div style={{ width: 21, height: 21, borderRadius: "50%", background: "#e3f2fd", color: "#1565c0", fontSize: 8.5, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{initials}</div>
                    <div style={{ flex: 1, fontSize: 9, color: "#111" }}>{name}</div>
                    <div style={{ fontSize: 8.5, color: "#9e9e9e" }}>{date}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#c62828" }}>{amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── ERP DATA TABLES (NEW SECTION) ── */}
          <ERPSection />

        </div>
      </div>
    </div>
  );
}
