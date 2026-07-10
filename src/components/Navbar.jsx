import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // Lock body scroll whenever the mobile drawer or a modal is open
  useEffect(() => {
    const shouldLock = menuOpen || showDemoModal || showLoginModal;
    if (shouldLock) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = originalOverflow; };
    }
  }, [menuOpen, showDemoModal, showLoginModal]);

  // If the window is resized back up past the mobile breakpoint, close the drawer
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handleChange = (e) => {
      if (!e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const handleDemoChange = (e) => setDemoForm({ ...demoForm, [e.target.name]: e.target.value });
  const handleLoginChange = (e) => setLoginForm({ ...loginForm, [e.target.name]: e.target.value });

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    console.log("Demo request:", demoForm);
    setDemoSubmitted(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", loginForm);
  };

  const closeDemoModal = () => {
    setShowDemoModal(false);
    setDemoSubmitted(false);
    setDemoForm({ name: "", email: "", phone: "", message: "" });
  };

  const closeLoginModal = () => {
    setShowLoginModal(false);
    setLoginForm({ email: "", password: "" });
  };

  const openDemo = () => { setMenuOpen(false); setShowDemoModal(true); };
  const openLogin = () => { setMenuOpen(false); setShowLoginModal(true); };
  const closeMenuAndNavigate = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        :root {
          --navbar-height: 70px;
        }

        .navbar {
          width: 100%;
          height: var(--navbar-height);
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 12px rgba(37,99,235,0.07);
          padding-top: env(safe-area-inset-top);
          box-sizing: border-box;
        }
        .nav-container {
          width: 95%;
          max-width: 1400px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo-img {
          height: 45px;
          width: auto;
          display: block;
          object-fit: contain;
          cursor: pointer;
        }

        /* Desktop / tablet nav links + buttons — hidden on mobile */
        .nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-link {
          text-decoration: none;
          color: #1e3a8a;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.5px;
          white-space: nowrap;
        }
        .btn-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .login-btn {
          background: transparent;
          color: #2563eb;
          padding: 9px 18px;
          border-radius: 8px;
          border: 2px solid #2563eb;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          white-space: nowrap;
        }
        .demo-btn {
          background: #2563eb;
          color: #fff;
          padding: 10px 20px;
          border-radius: 8px;
          border: none;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          white-space: nowrap;
        }

        /* Hamburger — hidden on desktop, shown on mobile via media query below */
        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          background: none;
          border: none;
          width: 44px;
          height: 44px;
          margin-right: -10px;
        }
        .bar {
          width: 22px;
          height: 2.5px;
          background: #1e3a8a;
          border-radius: 4px;
          transition: all 0.25s ease;
        }
        .bar-top.open { transform: rotate(45deg) translate(5px, 5px); }
        .bar-mid.open { opacity: 0; }
        .bar-bottom.open { transform: rotate(-45deg) translate(5px, -5px); }

        .drawer-backdrop {
          position: fixed;
          top: var(--navbar-height);
          left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.35);
          z-index: 998;
          animation: fadeIn 0.2s ease;
        }
        .mobile-menu {
          position: fixed;
          top: var(--navbar-height);
          right: 0;
          bottom: 0;
          width: 78%;
          max-width: 320px;
          background: #fff;
          z-index: 999;
          padding: 8px 24px calc(24px + env(safe-area-inset-bottom));
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          box-shadow: -8px 0 30px rgba(0,0,0,0.12);
          animation: drawerSlideIn 0.25s ease;
        }
        .mobile-link {
          text-decoration: none;
          color: #1e3a8a;
          font-weight: 600;
          font-size: 16px;
          padding: 16px 4px;
          border-bottom: 1px solid #f3f4f6;
          display: block;
        }
        .mobile-btn-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 18px;
        }
        .mobile-login-btn {
          background: transparent;
          color: #2563eb;
          padding: 13px;
          border-radius: 8px;
          border: 2px solid #2563eb;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          min-height: 48px;
        }
        .mobile-demo-btn {
          background: #2563eb;
          color: #fff;
          padding: 13px;
          border-radius: 8px;
          border: none;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          min-height: 48px;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.45);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .modal {
          background: #fff;
          border-radius: 14px;
          width: 100%;
          max-width: 460px;
          padding: 36px 32px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.18);
          position: relative;
          max-height: 90vh;
          overflow-y: auto;
          box-sizing: border-box;
        }
        .close-btn {
          position: absolute;
          top: 10px;
          right: 12px;
          background: none;
          border: none;
          font-size: 22px;
          cursor: pointer;
          color: #6b7280;
          width: 40px;
          height: 40px;
        }
        .modal-title { font-size: 22px; font-weight: 700; color: #1e3a8a; margin-bottom: 4px; }
        .modal-subtitle { font-size: 14px; color: #6b7280; margin-bottom: 24px; }
        .field-label { display: block; font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 6px; }
        .field-input {
          width: 100%; padding: 12px 14px; border-radius: 8px;
          border: 1px solid #d1d5db; font-size: 16px; margin-bottom: 16px;
          box-sizing: border-box; outline: none; min-height: 46px;
        }
        .field-textarea {
          width: 100%; padding: 12px 14px; border-radius: 8px;
          border: 1px solid #d1d5db; font-size: 16px; margin-bottom: 20px;
          box-sizing: border-box; resize: vertical; min-height: 90px; outline: none;
        }
        .submit-btn {
          width: 100%; background: #2563eb; color: #fff; padding: 14px;
          border-radius: 8px; border: none; font-weight: 700; font-size: 15px; cursor: pointer;
          min-height: 48px;
        }
        .forgot-link {
          display: block; text-align: right; font-size: 13px;
          color: #2563eb; text-decoration: none; margin-top: -10px; margin-bottom: 18px;
        }
        .success-box { text-align: center; padding: 20px 0; }
        .success-icon { font-size: 48px; margin-bottom: 12px; }
        .success-title { font-size: 20px; font-weight: 700; color: #1e3a8a; margin-bottom: 8px; }
        .success-text { font-size: 14px; color: #6b7280; margin-bottom: 24px; }
        .done-btn {
          background: #2563eb; color: #fff; padding: 12px 32px;
          border-radius: 8px; border: none; font-weight: 600; font-size: 15px; cursor: pointer;
          min-height: 48px;
        }

        .field-input:focus, .field-textarea:focus {
          border-color: #2563eb !important;
        }

        @keyframes drawerSlideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* ===== Tablet ===== */
        @media (max-width: 1024px) {
          .nav-links { gap: 18px; }
          .btn-group { gap: 8px; }
          .login-btn { padding: 8px 14px; }
          .demo-btn { padding: 9px 14px; }
        }

        /* ===== Mobile — this is the breakpoint that shows the hamburger ===== */
        @media (max-width: 768px) {
          :root { --navbar-height: 60px; }
          .nav-container { width: 92%; }
          .logo-img { height: 36px; }
          .nav-links, .btn-group { display: none; }
          .hamburger { display: flex; }

          .modal-overlay { align-items: flex-end; padding: 0; }
          .modal {
            border-radius: 16px 16px 0 0;
            max-width: 100%;
            padding: 28px 20px calc(32px + env(safe-area-inset-bottom));
          }
          .modal-title { font-size: 19px; }
          .done-btn { width: 100%; }
        }
      `}</style>

      <nav className="navbar">
        <div className="nav-container">
          <a href="/">
            <img src="logoss.png" alt="School ERP Logo" className="logo-img" />
          </a>

          {/* Desktop / Tablet Nav — hidden on mobile via CSS */}
          <ul className="nav-links">
            <li><a href="/" className="nav-link">HOME</a></li>
            <li><a href="/schoolERP" className="nav-link">SCHOOL ERP</a></li>
            <li><a href="/career" className="nav-link">CAREER</a></li>
            <li><a href="/contact" className="nav-link">CONTACT</a></li>
          </ul>
          <div className="btn-group">
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>
            <button className="demo-btn" onClick={openDemo}>Request a Demo</button>
          </div>

          {/* Hamburger — hidden on desktop via CSS, shown on mobile */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`bar bar-top ${menuOpen ? "open" : ""}`} />
            <span className={`bar bar-mid ${menuOpen ? "open" : ""}`} />
            <span className={`bar bar-bottom ${menuOpen ? "open" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer + Backdrop */}
      {menuOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />
          <div className="mobile-menu">
            <a href="/" className="mobile-link" onClick={closeMenuAndNavigate}>HOME</a>
            <a href="/schoolERP" className="mobile-link" onClick={closeMenuAndNavigate}>SCHOOL ERP</a>
            <a href="/career" className="mobile-link" onClick={closeMenuAndNavigate}>CAREER</a>
            <a href="/contact" className="mobile-link" onClick={closeMenuAndNavigate}>CONTACT</a>
            <div className="mobile-btn-group">
              <button className="mobile-login-btn" onClick={openLogin}>Login</button>
              <button className="mobile-demo-btn" onClick={openDemo}>Request a Demo</button>
            </div>
          </div>
        </>
      )}

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeLoginModal()}>
          <div className="modal">
            <button className="close-btn" onClick={closeLoginModal}>✕</button>
            <div className="modal-title">Welcome Back</div>
            <div className="modal-subtitle">Login to your School ERP account</div>
            <form onSubmit={handleLoginSubmit}>
              <label className="field-label">Email Address *</label>
              <input className="field-input" type="email" name="email" placeholder="you@school.com"
                value={loginForm.email} onChange={handleLoginChange} required />
              <label className="field-label">Password *</label>
              <input className="field-input" type="password" name="password" placeholder="Enter your password"
                value={loginForm.password} onChange={handleLoginChange} required />
              <a href="/forgot-password" className="forgot-link">Forgot password?</a>
              <button type="submit" className="submit-btn">Login →</button>
            </form>
          </div>
        </div>
      )}

      {/* DEMO MODAL */}
      {showDemoModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeDemoModal()}>
          <div className="modal">
            <button className="close-btn" onClick={closeDemoModal}>✕</button>
            {!demoSubmitted ? (
              <>
                <div className="modal-title">Request a Free Demo</div>
                <div className="modal-subtitle">Fill in your details — we'll reach out within 24 hours.</div>
                <form onSubmit={handleDemoSubmit}>
                  <label className="field-label">Full Name *</label>
                  <input className="field-input" type="text" name="name" placeholder="e.g. Rahul Sharma"
                    value={demoForm.name} onChange={handleDemoChange} required />
                  <label className="field-label">Email Address *</label>
                  <input className="field-input" type="email" name="email" placeholder="you@school.com"
                    value={demoForm.email} onChange={handleDemoChange} required />
                  <label className="field-label">Phone Number *</label>
                  <input className="field-input" type="tel" name="phone" placeholder="+91 98214 55561"
                    value={demoForm.phone} onChange={handleDemoChange} required />
                  <label className="field-label">Message (optional)</label>
                  <textarea className="field-textarea" name="message"
                    placeholder="Tell us about your school or any specific requirements..."
                    value={demoForm.message} onChange={handleDemoChange} />
                  <button type="submit" className="submit-btn">Submit Request →</button>
                </form>
              </>
            ) : (
              <div className="success-box">
                <div className="success-icon">✅</div>
                <div className="success-title">Request Received!</div>
                <div className="success-text">
                  Thanks <strong>{demoForm.name}</strong>! Our team will contact you at{" "}
                  <strong>{demoForm.email}</strong> within 24 hours.
                </div>
                <button className="done-btn" onClick={closeDemoModal}>Done</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;