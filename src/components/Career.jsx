import React from "react";

const Career = () => {
  const RocketIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/>
      <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  );

  const TrendingIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
      <polyline points="16 7 22 7 22 13"/>
    </svg>
  );

  const TeacherIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/>
      <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  );

  const AutomationIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.07 4.93l-1.41 1.41M6.34 17.66l-1.41 1.41M2 12h2M20 12h2M17.66 17.66l1.41 1.41M4.93 4.93l1.41 1.41M12 2v2M12 20v2"/>
    </svg>
  );

  const TimeIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );

  const CloudIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>
    </svg>
  );

  const benefits = [
    { icon: <RocketIcon />, title: "A step towards Technologically advanced World", text: "School ERP system uses modern technology to manage school activities digitally with easy access." },
    { icon: <TrendingIcon />, title: "Increased Productivity", text: "The school management system increases productivity by reducing manual work and improving accuracy." },
    { icon: <TeacherIcon />, title: "Leading Student – Teacher Cooperation", text: "ERP helps teachers and students communicate better through online learning, assignments and feedback." },
    { icon: <AutomationIcon />, title: "Complete Automated Solution", text: "Automate fee management, attendance, timetable and daily school operations easily." },
    { icon: <TimeIcon />, title: "Increased time management", text: "Save time and reduce administrative costs with smart school management solutions." },
    { icon: <CloudIcon />, title: "Centralized Database", text: "Store all school information securely in one centralized database for easy access." }
  ];

  return (
    <div className="career-page">
      <style>{`
        .career-page { background: #fff; min-height: 100vh; font-family: sans-serif; }
        
        .banner {
          height: 400px;
          background: linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1580582932707-520aed937b7b');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #fff;
          padding: 20px;
        }

        .section { width: 90%; max-width: 1200px; margin: 60px auto; }
        .title { text-align: center; font-size: 36px; color: #1e3a8a; margin-bottom: 15px; }
        .desc { text-align: center; font-size: 17px; color: #555; line-height: 1.7; max-width: 800px; margin: auto; }
        
        .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-top: 50px; }
        .card { padding: 25px; border: 1px solid #eee; border-radius: 10px; }
        .icon-wrap { width: 60px; height: 60px; border-radius: 14px; background: #e3f2fd; display: flex; align-items: center; justify-content: center; margin-bottom: 18px; }

        @media (max-width: 992px) {
          .grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .banner { height: 300px; }
          .banner h1 { font-size: 32px; }
          .grid { grid-template-columns: 1fr; }
          .title { font-size: 28px; }
        }
      `}</style>

      <section className="banner">
        <div>
          <h1 style={{ fontSize: "48px", marginBottom: "15px" }}>Career With School ERP</h1>
          <p style={{ fontSize: "18px" }}>Join our team and build innovative education technology solutions.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="title">Advantages & Benefits</h2>
        <p className="desc">Our School ERP solution helps educational institutions manage students, teachers and administration efficiently.</p>

        <div className="grid">
          {benefits.map((item, index) => (
            <div className="card" key={index}>
              <div className="icon-wrap">{item.icon}</div>
              <h3 style={{ fontSize: "20px", marginBottom: "12px" }}>{item.title}</h3>
              <p style={{ fontSize: "14px", color: "#666", lineHeight: "1.6" }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Career;