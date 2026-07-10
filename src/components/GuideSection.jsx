import React, { useEffect, useRef } from "react";

// Curated high-quality, relevant educational infrastructure visuals
const IMAGES = [
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1000", // Modern classroom learning
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000", // University digital resources
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1000", // Library / Institutional growth
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000", // Strategic planning & data execution
];

function GuideSection() {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.5;

    const animate = () => {
      posRef.current -= speed;

      // Track ki half height pe reset — seamless infinite loop
      const halfHeight = track.scrollHeight / 2;
      if (Math.abs(posRef.current) >= halfHeight) {
        posRef.current = 0;
      }

      track.style.transform = `translateY(${posRef.current}px)`;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  // Images ko duplicate karo seamless loop ke liye
  const allImages = [...IMAGES, ...IMAGES];

  return (
    <section className="guide-section">
      <style>{`
        .guide-section {
          background: #F8FAFC;
          padding: 100px 5%;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .guide-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 80px;
        }

        .guide-left {
          flex: 1;
          height: 540px;
          width: 100%;
          overflow: hidden;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
          border: 1px solid #E2E8F0;
        }

        .guide-right {
          flex: 1.1;
        }

        .guide-heading {
          font-size: 48px;
          line-height: 1.15;
          color: #0F172A;
          font-weight: 700;
          letter-spacing: -1px;
          margin: 0 0 24px;
        }

        .guide-button {
          margin-top: 36px;
          background: #1565C0;
          color: #fff;
          border: none;
          padding: 16px 36px;
          font-size: 15px;
          cursor: pointer;
          border-radius: 8px;
          font-weight: 600;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 14px rgba(21, 101, 192, 0.3);
          transition: background 0.2s ease;
          width: fit-content;
        }

        .guide-button:hover {
          background: #0D47A1;
        }

        /* Mobile & Tablet Responsive Styles */
        @media (max-width: 1024px) {
          .guide-container {
            gap: 40px;
          }
          .guide-heading {
            font-size: 40px;
          }
        }

        @media (max-width: 768px) {
          .guide-section {
            padding: 60px 5%;
          }
          .guide-container {
            flex-direction: column-reverse; /* Puts text above images on mobile */
            text-align: center;
          }
          .guide-left {
            height: 400px;
          }
          .guide-heading {
            font-size: 36px;
          }
          .guide-button {
            margin: 30px auto 0;
            width: 100%;
            max-width: 300px;
          }
        }

        @media (max-width: 480px) {
          .guide-left {
            height: 300px;
          }
          .guide-heading {
            font-size: 32px;
          }
        }
      `}</style>

      <div className="guide-container">
        {/* Left — Infinite scrolling image strip */}
        <div className="guide-left">
          <div ref={trackRef} style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "16px" }}>
            {allImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`EduCore infrastructure slide-${i}`}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                  display: "block",
                  borderRadius: "12px",
                }}
              />
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div className="guide-right">
          <p
            style={{
              color: "#1565C0",
              letterSpacing: "3px",
              fontWeight: "700",
              fontSize: "13px",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            EduCore Executive Resource
          </p>

          <h2 className="guide-heading">
            The 2026 Campus <br />
            <span style={{ color: "#1565C0" }}>ERP Buyer’s Guide</span>
          </h2>

          <p style={{ color: "#475569", fontSize: "16px", lineHeight: "1.8", marginBottom: "20px", fontWeight: "400" }}>
            Selecting a management system isn't just about digitizing paperwork—it's about building an agile infrastructure that directly improves enrollment, resource allocation, and institutional cash flow.
          </p>

          <p style={{ color: "#475569", fontSize: "16px", lineHeight: "1.8", fontWeight: "400" }}>
            This comprehensive blueprint breaks down the non-negotiable security protocols, automation features, and ROI baselines required to transition your institution into a high-performing smart campus.
          </p>

          <button className="guide-button">
            Download Free Blueprint (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}

export default GuideSection;