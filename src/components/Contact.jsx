import React from "react";

export default function Contact() {
  return (
    <div className="contact-wrapper">
      <style>{`
        .contact-wrapper { background: #f7f7f7; min-height: 100vh; font-family: sans-serif; }
        
        .banner {
          height: 300px;
          background: #0b1f3a;
          color: #fff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 20px;
        }

        .form-card {
          width: 650px;
          max-width: 90%;
          margin: -60px auto 50px;
          background: #fff;
          padding: 40px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }

        .icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: #00d9e8;
          margin: 0 auto 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 35px;
        }

        .input-row { display: flex; gap: 20px; }
        .input-style {
          width: 100%;
          padding: 15px;
          margin: 10px 0;
          border: 1px solid #ccc;
          font-size: 15px;
          box-sizing: border-box;
          border-radius: 5px;
        }

        .submit-btn {
          background: #00d9e8;
          border: none;
          padding: 15px 40px;
          border-radius: 30px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 10px;
          width: 100%;
          transition: background 0.3s;
        }

        .submit-btn:hover { background: #00b8c4; }

        /* Mobile Adjustments */
        @media (max-width: 600px) {
          .input-row { flex-direction: column; gap: 0; }
          .form-card { padding: 20px; }
          .banner h1 { font-size: 32px; }
        }
      `}</style>

      {/* Banner */}
      <section className="banner">
        <h1 style={{ margin: 0 }}>Contact Us</h1>
        <p style={{ fontSize: "18px" }}>We would love to hear from you</p>
      </section>

      {/* Form Card */}
      <section className="form-card">
        <div className="icon-circle">💬</div>
        <h2 style={{ fontSize: "28px", margin: "10px 0" }}>General Inquiries</h2>
        <h3 style={{ fontSize: "18px", color: "#666" }}>Want to know more about RIO Education?</h3>
        <p style={{ color: "#888", marginBottom: "30px" }}>Fill out the form below and we’ll be in touch.</p>

        <form>
          <div className="input-row">
            <input type="text" placeholder="First name *" className="input-style" />
            <input type="text" placeholder="Last name *" className="input-style" />
          </div>

          <input type="email" placeholder="Email *" className="input-style" />
          <input type="text" placeholder="Phone" className="input-style" />
          <input type="text" placeholder="Company/Organization/School *" className="input-style" />

          <select className="input-style">
            <option>How did you hear about RIO?</option>
            <option>Google</option>
            <option>Social Media</option>
          </select>

          <textarea
            placeholder="How can we help?"
            className="input-style"
            style={{ height: "100px" }}
          />

          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </section>
    </div>
  );
}