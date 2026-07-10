import React, { useState } from "react";

// Premium font import via style tag injected once
const fontStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');
`;

if (typeof document !== "undefined") {
  const existing = document.getElementById("premium-fonts");
  if (!existing) {
    const style = document.createElement("style");
    style.id = "premium-fonts";
    style.textContent = fontStyle;
    document.head.appendChild(style);
  }
}

// Meaningful, strong, and highly professional content update
const cards = [
  {
    title: "Cloud Infrastructure",
    desc: "Protect institutional data with enterprise-grade encrypted cloud servers, ensuring 99.9% uptime and zero local data liability.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    tag: "Security & Safety",
  },
  {
    title: "Unified Parent Portal",
    desc: "Bridge the communication gap with real-time tracking for academic progress, fee schedules, automated alerts, and safe transport updates.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
    tag: "Engagement",
  },
  {
    title: "Smart Teacher Suite",
    desc: "Automate complex routines like attendance logging, grading scales, and lesson distribution so teachers spend less time on administration and more on students.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    tag: "Efficiency",
  },
];

function BenefitsSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="benefits-section">
      <style>{`
        .benefits-section {
          background: #F7F8FC;
          padding: 100px 5%;
          font-family: 'Inter', sans-serif;
        }

        .benefits-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          gap: 60px;
          align-items: flex-start;
        }

        .benefits-left {
          width: 33%;
          padding-top: 8px;
          position: sticky;
          top: 100px;
        }

        .benefits-right {
          width: 67%;
          display: flex;
          gap: 16px;
        }

        .benefits-card {
          position: relative;
          height: 520px;
          overflow: hidden;
          border-radius: 20px;
          cursor: pointer;
          transition: flex 0.5s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s;
        }

        .card-desc {
          transition: opacity 0.3s;
        }

        .card-link {
          transition: all 0.3s ease;
        }

        /* Mobile Responsive Styles */
        @media (max-width: 1024px) {
          .benefits-section {
            padding: 60px 5%;
          }
          
          .benefits-container {
            flex-direction: column;
            gap: 40px;
          }

          .benefits-left {
            width: 100%;
            position: relative;
            top: 0;
          }

          .benefits-right {
            width: 100%;
            flex-direction: column;
            gap: 24px;
          }

          .benefits-card {
            width: 100%;
            height: 380px;
            flex: none !important; /* Disable flex-grow accordion on mobile */
          }

          /* Always show text and link on touch devices since hover isn't standard */
          .card-desc {
            opacity: 1 !important;
          }

          .card-link {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
        }

        @media (max-width: 640px) {
          .benefits-card {
            height: 320px;
          }
        }
      `}</style>

      <div className="benefits-container">
        {/* ── LEFT ── */}
        <div className="benefits-left">
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                display: "block",
                width: "32px",
                height: "2px",
                background: "#1565C0",
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: "600",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "#1565C0",
              }}
            >
              Why EduCore ERP
            </span>
          </div>

          {/* Headline — Playfair Display */}
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 8vw, 52px)",
              fontWeight: "700",
              lineHeight: "1.15",
              color: "#0A1929",
              margin: "0 0 28px",
              letterSpacing: "-0.5px",
            }}
          >
            Transform Your{" "}
            <br className="desktop-break" />
            <em
              style={{
                fontStyle: "italic",
                fontWeight: "400",
                color: "#1565C0",
              }}
            >
              Campus
            </em>{" "}
            Operations.
          </h2>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#546E7A",
              fontSize: "15px",
              lineHeight: "1.85",
              fontWeight: "400",
              margin: "0 0 40px",
            }}
          >
            EduCore ERP unifies administrative pipelines, digital learning tools, and stakeholders into a single, high-performance ecosystem. By removing manual oversight, your institution scales efficiently while maximizing resource output and reducing daily overhead costs.
          </p>

          {/* Mini stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { num: "11+", label: "Years of engineering trust" },
              { num: "300+", label: "Smart campuses onboarded" },
              { num: "99%", label: "Annual client retention rate" },
            ].map((s) => (
              <div
                key={s.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  paddingBottom: "20px",
                  borderBottom: "1px solid #E0E7F1",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "28px",
                    fontWeight: "700",
                    color: "#1565C0",
                    minWidth: "60px",
                  }}
                >
                  {s.num}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "#78909C",
                    fontWeight: "500",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT CARDS ── */}
        <div className="benefits-right">
          {cards.map((card, i) => (
            <div
              key={i}
              className="benefits-card"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                flex: hovered === i ? "1.35" : "1",
                boxShadow:
                  hovered === i
                    ? "0 24px 60px rgba(21,101,192,0.25)"
                    : "0 8px 24px rgba(0,0,0,0.12)",
              }}
            >
              {/* Image */}
              <img
                src={card.image}
                alt={card.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: hovered === i ? "scale(1.06)" : "scale(1)",
                  transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                }}
              />

              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(5,20,50,0.95) 0%, rgba(5,20,50,0.4) 55%, transparent 100%)",
                }}
              />

              {/* Tag pill */}
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  left: "20px",
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: "20px",
                  padding: "5px 12px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  fontWeight: "600",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#fff",
                }}
              >
                {card.tag}
              </div>

              {/* Card content */}
              <div
                style={{
                  position: "absolute",
                  bottom: "28px",
                  left: "24px",
                  right: "24px",
                  color: "#fff",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(22px, 2.5vw, 28px)",
                    fontWeight: "600",
                    lineHeight: "1.2",
                    margin: "0 0 12px",
                    letterSpacing: "-0.3px",
                  }}
                >
                  {card.title}
                </h3>

                <p
                  className="card-desc"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13.5px",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,0.85)",
                    margin: "0 0 18px",
                    opacity: hovered === i ? 1 : 0.75,
                  }}
                >
                  {card.desc}
                </p>

                {/* Learn more link */}
                <div
                  className="card-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "#90CAF9",
                    opacity: hovered === i ? 1 : 0,
                    transform: hovered === i ? "translateY(0)" : "translateY(10px)",
                  }}
                >
                  Learn more
                  <span style={{ fontSize: "16px" }}>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;