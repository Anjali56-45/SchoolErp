import React, { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed email:", email);
    setEmail("");
    alert("Thank you for subscribing!");
  };

  return (
    <footer className="site-footer">
      <style>{`
        .site-footer {
          background: #0F172A;
          color: #94A3B8;
          padding: 80px 5% 30px;
          font-family: system-ui, -apple-system, sans-serif;
          border-top: 1px solid #1E293B;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 40px;
          margin-bottom: 60px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
        }

        .brand-col {
          gap: 20px;
        }

        .brand-text {
          font-size: 14px;
          line-height: 1.7;
          color: #94A3B8;
          margin: 0;
        }

        .footer-heading {
          color: #FFFFFF;
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 24px 0;
          letter-spacing: 0.5px;
        }

        .footer-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-link {
          color: #94A3B8;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: #FFFFFF;
        }

        .info-text {
          font-size: 14px;
          line-height: 1.6;
          margin: 0 0 12px 0;
          color: #94A3B8;
        }

        .strong-text {
          color: #E2E8F0;
          font-weight: 500;
        }

        .newsletter-form {
          display: flex;
          align-items: center;
          background: #1E293B;
          border-radius: 8px;
          padding: 4px;
          border: 1px solid #334155;
          margin-top: 16px;
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 10px 14px;
          color: #FFFFFF;
          font-size: 14px;
          outline: none;
          min-width: 0; /* Prevents overflow in flex containers */
        }

        .newsletter-button {
          background: #1565C0;
          color: #FFFFFF;
          border: none;
          padding: 10px 16px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }

        .newsletter-button:hover {
          background: #0D47A1;
        }

        .bottom-bar {
          max-width: 1200px;
          margin: 0 auto;
          padding-top: 30px;
          border-top: 1px solid #1E293B;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          font-size: 13px;
        }

        .bottom-links {
          display: flex;
          gap: 24px;
        }

        /* ─── Mobile Responsiveness ─── */
        
        @media (max-width: 768px) {
          .site-footer {
            padding: 60px 5% 30px;
          }
          
          .footer-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px 30px;
            margin-bottom: 40px;
          }
        }

        @media (max-width: 576px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }
          
          .footer-heading {
            margin-bottom: 16px;
          }
          
          .bottom-bar {
            flex-direction: column-reverse;
            text-align: center;
            justify-content: center;
          }
          
          .bottom-links {
            justify-content: center;
            flex-wrap: wrap;
            gap: 16px;
          }
        }
      `}</style>

      <div className="footer-container">
        {/* Column 1: Brand & Logo */}
        <div className="footer-col brand-col">
          {/* Logo Placeholder Image */}
          <p className="brand-text">
            Empowering modern educational institutes with automated administrative pipelines, enterprise cloud security, and intelligent resource allocation modules.
          </p>
        </div>

        {/* Column 2: Contact Information */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact Information</h4>
          <p className="info-text">
            <span className="strong-text">A:</span> B 57, East Jyoti Nagar, Shahdra, Delhi 110093
          </p>
          <p className="info-text">
            <span className="strong-text">M:</span> +91 98214 55561
          </p>
          <p className="info-text">
            <span className="strong-text">E:</span> schoolerp2004@gmail.com
          </p>
          <p className="info-text">
            <span className="strong-text">T:</span> 10:00 AM - 06:00 PM (Mon - Sat)
          </p>
        </div>

        {/* Column 3: Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-list">
            <li><a href="/about" className="footer-link">About Institutional Hub</a></li>
            <li><a href="/services" className="footer-link">Core ERP Modules</a></li>
            <li><a href="/advantages" className="footer-link">Why Choose EduCore</a></li>
            <li><a href="/faq" className="footer-link">System FAQ Portal</a></li>
            <li><a href="/career" className="footer-link">Careers & Culture</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter Subscription */}
        <div className="footer-col">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="info-text">
            Subscribe to get the latest updates on campus automation tech trends and feature releases.
          </p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Email Address *"
              required
              className="newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="newsletter-button">
              {/* Paper airplane vector path inside button */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="bottom-bar">
        <div>
          © {new Date().getFullYear()} EduCore ERP Systems. All rights reserved.
        </div>
        <div className="bottom-links">
          <a href="/privacy" className="footer-link">Privacy Policy</a>
          <a href="/terms" className="footer-link">Terms and Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;