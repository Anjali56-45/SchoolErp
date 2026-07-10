import { useState } from "react";
import {
  MessageCircle,
  ClipboardList,
  Bell,
  BookCheck,
  CalendarDays,
  BellRing,
  CreditCard,
  Image,
  GraduationCap,
  FileText,
  Users,
  LayoutDashboard,
  Smartphone,
  ShieldCheck,
  TrendingUp,
  Clock,
  PieChart,
} from "lucide-react";

const COLORS = {
  ink: "#0A1929",
  inkSoft: "rgba(10, 25, 41, 0.65)",
  accent: "#1565C0",
  accentDark: "#0D47A1",
  accentSoft: "#E3F2FD",
  paper: "#FFFFFF",
  card: "#F8FAFC",
  border: "#E2E8F0",
  activeCard: "#EDF5FD",
};

const TABS = [
  { id: "parent", label: "Parent Portal" },
  { id: "teacher", label: "Faculty Workspace" },
  { id: "director", label: "Executive Suite" },
  { id: "student", label: "Student Hub" },
  { id: "admin", label: "System Control" },
];

const FEATURES = {
  parent: [
    { icon: MessageCircle, label: "Real-time Messaging" },
    { icon: Bell, label: "Instant Push Alerts" },
    { icon: ClipboardList, label: "Academic Gradebooks" },
    { icon: FileText, label: "Digital Leave Request" },
    { icon: BellRing, label: "Live Attendance Logs" },
    { icon: CalendarDays, label: "Examination Timelines" },
    { icon: BookCheck, label: "Assignment Tracking" },
    { icon: CreditCard, label: "Instant Fee Invoicing" },
    { icon: Clock, label: "Live Transport Status" },
    { icon: Image, label: "Media & Event Gallery" },
  ],
  teacher: [
    { icon: ClipboardList, label: "Automated Attendance" },
    { icon: Bell, label: "Instant Broadcasts" },
    { icon: BookCheck, label: "Lesson Distribution" },
    { icon: GraduationCap, label: "Smart Marks Entry" },
    { icon: FileText, label: "Leave Approvals" },
    { icon: CalendarDays, label: "Dynamic Timetables" },
    { icon: MessageCircle, label: "Direct Parent Connect" },
    { icon: Image, label: "Class Activity Log" },
  ],
  director: [
    { icon: LayoutDashboard, label: "Institutional KPI Metrics" },
    { icon: Users, label: "HR & Payroll Overview" },
    { icon: GraduationCap, label: "Consolidated Analytics" },
    { icon: CreditCard, label: "Real-time Revenue Streams" },
    { icon: Bell, label: "Global Emergency Broadcast" },
    { icon: TrendingUp, label: "Admission Funnel Stats" },
    { icon: CalendarDays, label: "Strategic Planner" },
    { icon: ShieldCheck, label: "Audit & Compliance Data" },
  ],
  student: [
    { icon: CalendarDays, label: "Classroom Schedules" },
    { icon: BookCheck, label: "Digital Assignments" },
    { icon: GraduationCap, label: "Report Cards" },
    { icon: Bell, label: "Institutional Alerts" },
    { icon: FileText, label: "Leave Requests" },
    { icon: CreditCard, label: "Fee Ledger Status" },
    { icon: Image, label: "Campus Life Feed" },
    { icon: MessageCircle, label: "Peer Forums" },
  ],
  admin: [
    { icon: Users, label: "User Access Control" },
    { icon: LayoutDashboard, label: "Central Infrastructure" },
    { icon: ClipboardList, label: "Enrollment Pipeline" },
    { icon: CreditCard, label: "Gateway Configurations" },
    { icon: Bell, label: "System Notification Engine" },
    { icon: FileText, label: "Automated Report Exports" },
    { icon: CalendarDays, label: "Academic Setup" },
    { icon: Smartphone, label: "White-label App Configurations" },
  ],
};

export default function EcosystemOfApps() {
  const [activeTab, setActiveTab] = useState("parent");
  const [hoveredCard, setHoveredCard] = useState(null);

  const features = FEATURES[activeTab] || [];

  return (
    <section className="eco-section" style={{ backgroundColor: COLORS.paper, fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&display=swap');
        
        .eco-section {
          padding: 100px 24px;
        }

        /* Tabs styling & scrolling */
        .eco-tab { 
          background: none; 
          border: none; 
          cursor: pointer; 
          padding: 0; 
          flex-shrink: 0; 
        }
        .eco-tab:focus-visible { 
          outline: 2px solid #1565C0; 
          outline-offset: 4px; 
          border-radius: 4px; 
        }
        
        .eco-tabs-container {
          position: relative;
          max-width: 100%;
          margin-bottom: 60px;
        }
        
        .eco-tabs-scroll {
          display: flex;
          justify-content: center;
          gap: 0;
          overflow-x: auto;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
          padding: 10px 0;
          position: relative;
        }
        .eco-tabs-scroll::-webkit-scrollbar {
          display: none; /* Safari/Chrome */
        }

        .eco-tab-line {
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 75%;
          height: 2px;
          background-color: ${COLORS.border};
          z-index: 0;
        }

        /* Layout Grids */
        .eco-main-layout {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 50px;
          align-items: center;
        }

        .eco-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        /* Mobile & Tablet Responsiveness */
        @media (max-width: 992px) {
          .eco-main-layout {
            grid-template-columns: 1fr;
            justify-items: center;
            gap: 40px;
          }
          .eco-features-grid {
            width: 100%;
          }
          .eco-tab-line {
            width: 90%;
            min-width: 600px;
          }
          .eco-tabs-scroll {
            justify-content: flex-start;
          }
        }

        @media (max-width: 640px) {
          .eco-section {
            padding: 60px 20px;
          }
          .eco-features-grid {
            grid-template-columns: 1fr;
          }
          .eco-tabs-container {
            margin-bottom: 40px;
          }
          .eco-tab-line {
            left: 20px;
            transform: none;
            width: 800px; /* Stretch line for horizontal scroll */
          }
        }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 700,
            color: COLORS.ink,
            fontFamily: "'Space Grotesk', sans-serif",
            marginBottom: 12,
            letterSpacing: "-0.5px",
          }}
        >
          A Unified App Ecosystem
        </h2>
        <p
          style={{
            textAlign: "center",
            color: COLORS.inkSoft,
            fontSize: "16px",
            maxWidth: "600px",
            margin: "0 auto 50px",
            lineHeight: "1.6",
          }}
        >
          EduCore connects every stakeholder through specialized mobile platforms working synchronously in real-time.
        </p>

        {/* Tab Navigation */}
        <div className="eco-tabs-container">
          <div className="eco-tabs-scroll">
            <div className="eco-tab-line" />
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  className="eco-tab"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setHoveredCard(null);
                  }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "0 32px", position: "relative", zIndex: 1 }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: isActive ? COLORS.accent : COLORS.paper,
                      border: `3px solid ${isActive ? COLORS.accentDark : "#CBD5E1"}`,
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      boxShadow: isActive ? "0 0 12px rgba(21, 101, 192, 0.4)" : "none",
                    }}
                  />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? COLORS.accentDark : COLORS.inkSoft,
                      whiteSpace: "nowrap",
                      transition: "color 0.2s",
                    }}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="eco-main-layout">
          {/* Dynamic Interactive Cards Grid */}
          <div className="eco-features-grid">
            {features.map((f, i) => {
              const isEffectivelyActive = hoveredCard !== null ? hoveredCard === i : i === 0;
              const Icon = f.icon;
              
              return (
                <div
                  key={f.label}
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    backgroundColor: isEffectivelyActive ? COLORS.activeCard : COLORS.card,
                    border: `1.5px solid ${isEffectivelyActive ? COLORS.accent : COLORS.border}`,
                    borderRadius: 12,
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    transition: "all 0.2s ease-in-out",
                    cursor: "pointer",
                    transform: isEffectivelyActive ? "translateY(-1px)" : "none",
                    boxShadow: isEffectivelyActive ? "0 4px 12px rgba(21, 101, 192, 0.05)" : "none"
                  }}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.75}
                    style={{ color: isEffectivelyActive ? COLORS.accent : COLORS.inkSoft, flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: isEffectivelyActive ? 600 : 400,
                      color: isEffectivelyActive ? COLORS.accentDark : COLORS.ink,
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {f.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Premium Phone Mockup */}
          <div
            style={{
              width: 240,
              flexShrink: 0,
              borderRadius: 36,
              overflow: "hidden",
              border: "12px solid #0F172A",
              boxShadow: "0 30px 70px rgba(10,25,41,0.15)",
              backgroundColor: "#F8FAFC",
            }}
          >
            {/* Status bar */}
            <div style={{ backgroundColor: "#0F172A", padding: "10px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#94A3B8", fontSize: 10, fontWeight: 600 }}>09:41</span>
              <div style={{ display: "flex", gap: 3 }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", backgroundColor: "#94A3B8" }} />
                <div style={{ width: 4, height: 4, borderRadius: "50%", backgroundColor: "#94A3B8" }} />
                <div style={{ width: 4, height: 4, borderRadius: "50%", backgroundColor: "#475569" }} />
              </div>
            </div>

            {/* App Header */}
            <div style={{ backgroundColor: COLORS.accent, padding: "16px 16px 20px" }}>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 10, margin: "0 0 2px" }}>Welcome Back,</p>
              <p style={{ color: "white", fontSize: 15, fontWeight: 700, margin: 0, letterSpacing: "-0.2px" }}>Management Console</p>
              <div style={{ marginTop: 10, backgroundColor: "rgba(255,255,255,0.18)", borderRadius: 20, padding: "4px 10px", display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Bell size={11} color="white" />
                <span style={{ color: "white", fontSize: 9, fontWeight: 500 }}>System secure & online</span>
              </div>
            </div>

            {/* Simulated UI Grid */}
            <div style={{ padding: 14, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[
                { label: "ACADEMICS", color: "#1E3A8A" },
                { label: "FEE LEDGER", color: "#1565C0" },
                { label: "ANALYTICS", color: "#0284C7" },
                { label: "ROSTERS", color: "#0369A1" },
                { label: "REPORTS", color: "#075985" },
                { label: "TRACKING", color: "#0C4A6E" },
              ].map((item, idx) => (
                <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: item.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Smartphone size={16} color="white" />
                  </div>
                  <span style={{ fontSize: 8, color: COLORS.ink, textAlign: "center", fontWeight: 600, letterSpacing: "0.2px" }}>{item.label}</span>
                </div>
              ))}
            </div>

            {/* Bottom Nav Sync */}
            <div style={{ backgroundColor: "white", padding: "10px 0", display: "flex", justifyContent: "space-around", borderTop: `1px solid ${COLORS.border}` }}>
              {[LayoutDashboard, PieChart, Users, Smartphone].map((Icon, i) => (
                <Icon key={i} size={16} color={i === 0 ? COLORS.accent : "#94A3B8"} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}