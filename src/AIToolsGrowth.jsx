import React from "react";

export default function TrustedPartnerSection() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .trusted-section {
            padding: 60px 20px !important;
          }

          .trusted-heading {
            font-size: 28px !important;
            line-height: 1.25 !important;
            margin-bottom: 16px !important;
          }

          .trusted-text {
            font-size: 14px !important;
            line-height: 1.8 !important;
          }
        }
      `}</style>

      <section
        className="trusted-section"
        style={{
          background: "#ffffff",
          padding: "80px 20px",
          textAlign: "center",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {/* Heading */}
  <h2
  className="trusted-heading"
  style={{
    fontSize: "37px",
    fontWeight: 500,
    color: "#000",
    marginBottom: "20px",
    lineHeight: 1.2,
  }}
>
  Why Businesses Trust Us for AI Transformation?
</h2>

          {/* Description */}
          <p
  className="trusted-text"
  style={{
    fontSize: "16px",
    color: "#4b5563",
    lineHeight: 1.8,
    maxWidth: "900px",
    margin: "0 auto 18px auto",
  }}
>
  Our AI solutions are built to help businesses operate more intelligently,
  automate critical processes, and transform data into actionable insights.
  From workflow optimization to customer engagement and decision support, we
  enable organizations to achieve greater efficiency and long-term growth.
</p>

<p
  className="trusted-text"
  style={{
    fontSize: "16px",
    color: "#4b5563",
    lineHeight: 1.8,
    maxWidth: "900px",
    margin: "0 auto",
  }}
>
  <b>Trusted by forward-thinking businesses, we deliver scalable AI solutions that
  drive innovation, improve performance, and create measurable business value.</b>
</p>
        </div>
      </section>
    </>
  );
}