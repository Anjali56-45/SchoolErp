import React from "react";

const Icon = ({ children }) => (
  <svg
    width="45"
    height="45"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#111"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const services = [
  {
    title: "U-Dise Reports",
    desc: "Generates and submits data to the Unified District Information System for Education (U-DISE).",
    icon: (
      <Icon>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h5" />
        <circle cx="16" cy="16" r="3" />
      </Icon>
    ),
  },
  {
    title: "Event Management",
    desc: "This module plans, organizes, and tracks school events and activities.",
    icon: (
      <Icon>
        <circle cx="12" cy="7" r="4" />
        <path d="M5 21v-2a7 7 0 0114 0v2" />
        <rect x="16" y="15" width="6" height="6" />
      </Icon>
    ),
  },
  {
    title: "Hr Management",
    desc: "Manages employee records, recruitment, and HR-related processes.",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="3" />
        <path d="M4 21c1-4 15-4 16 0" />
        <path d="M12 3l2 2 3-.5-.5 3" />
      </Icon>
    ),
  },
  {
    title: "Biometric Integration",
    desc: "Integrates biometric authentication for access control and attendance tracking.",
    icon: (
      <Icon>
        <path d="M8 3H5a2 2 0 00-2 2v3M16 3h3a2 2 0 012 2v3M8 21H5a2 2 0 01-2-2v-3M16 21h3a2 2 0 002-2v-3" />
        <path d="M12 7c-3 0-4 3-4 5" />
        <path d="M12 7c3 0 4 3 4 5" />
      </Icon>
    ),
  },
  {
    title: "Inventory Management",
    desc: "This module manages school inventory, procurement, and asset tracking.",
    icon: (
      <Icon>
        <rect x="3" y="8" width="18" height="13" />
        <path d="M7 8V5h10v3" />
        <path d="M9 12h6" />
      </Icon>
    ),
  },
  {
    title: "Access Management System",
    desc: "Controls user access and security features within the software.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="8" height="6" />
        <rect x="13" y="4" width="8" height="6" />
        <rect x="8" y="14" width="8" height="6" />
        <path d="M12 10v4" />
      </Icon>
    ),
  },
  {
    title: "Scheduled Services",
    desc: "Optimizes scheduling of services such as maintenance and transportation.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="18" />
        <path d="M8 2v4M16 2v4M3 10h18" />
      </Icon>
    ),
  },
  {
    title: "Services Requests - Parents & Staff",
    desc: "Handles service requests from parents and staff members.",
    icon: (
      <Icon>
        <path d="M4 4h16v12H7l-3 3V4z" />
        <path d="M8 9h8M8 13h5" />
      </Icon>
    ),
  },
  {
    title: "Photo Gallery & School Videos",
    desc: "This module stores and shares photos and videos of school events and activities.",
    icon: (
      <Icon>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8" cy="10" r="2" />
        <path d="M21 15l-5-5L5 19" />
      </Icon>
    ),
  },
  {
    title: "News & Events",
    desc: "Communicates school news and upcoming events to the school community.",
    icon: (
      <Icon>
        <path d="M3 11l18-5v12L3 13v-2z" />
        <path d="M11 14l-1 6" />
      </Icon>
    ),
  },
  {
    title: "Invitees Management",
    desc: "Manages guest lists and invitations for school events and functions.",
    icon: (
      <Icon>
        <rect x="6" y="3" width="12" height="18" />
        <path d="M9 8h6M9 12h6" />
      </Icon>
    ),
  },
  {
    title: "Student Behavior Management",
    desc: "Records and manages student behavior incidents and interventions.",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="4" />
        <path d="M6 21c1-5 11-5 12 0" />
        <path d="M9 8h.01M15 8h.01" />
      </Icon>
    ),
  },
  {
    title: "Online Examination System",
    desc: "Conduct online exams, manage question banks, and generate results quickly.",
    icon: (
      <Icon>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h5M8 16h8" />
      </Icon>
    ),
  },
  {
    title: "Student Admission Management",
    desc: "Simplifies student admissions with digital forms, approvals, and record management.",
    icon: (
      <Icon>
        <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
        <path d="M4 21v-2a8 8 0 0116 0v2" />
        <path d="M19 8v4M17 10h4" />
      </Icon>
    ),
  },
  {
    title: "Fee Payment Gateway",
    desc: "Enables secure online fee payments and automated payment tracking.",
    icon: (
      <Icon>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M7 15h3" />
      </Icon>
    ),
  },
  {
    title: "Mobile App Integration",
    desc: "Provides mobile access for students, parents, teachers, and administrators.",
    icon: (
      <Icon>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </Icon>
    ),
  },
  {
    title: "Communication Management",
    desc: "Send notifications, messages, and updates between school and parents.",
    icon: (
      <Icon>
        <path d="M4 4h16v12H7l-3 3V4z" />
        <path d="M8 8h8M8 12h5" />
      </Icon>
    ),
  },
  {
    title: "Certificate Management",
    desc: "Create, manage, and issue digital certificates for students easily.",
    icon: (
      <Icon>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6M9 12h6" />
        <circle cx="12" cy="17" r="2" />
      </Icon>
    ),
  },
  {
    title: "Payroll Management System",
    desc: "Automates salary processing, payslips, attendance calculation, and employee payroll records.",
    icon: (
      <Icon>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M8 10h8M8 14h5" />
      </Icon>
    ),
  },
  {
    title: "Library Automation System",
    desc: "Manages books, issue records, returns, and digital library operations efficiently.",
    icon: (
      <Icon>
        <path d="M4 19V5a2 2 0 012-2h12v16H6a2 2 0 01-2-2z" />
        <path d="M8 7h6M8 11h6" />
      </Icon>
    ),
  },
  {
    title: "Learning Management System",
    desc: "Provides digital learning tools, online classes, assignments, and study resources.",
    icon: (
      <Icon>
        <path d="M12 3L2 8l10 5 10-5-10-5z" />
        <path d="M6 10v5c3 2 9 2 12 0v-5" />
      </Icon>
    ),
  },
  {
    title: "Hostel Management System",
    desc: "Manages hostel rooms, student allocation, attendance, and daily hostel activities.",
    icon: (
      <Icon>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h4" />
      </Icon>
    ),
  },
  {
    title: "Alumni Management System",
    desc: "Maintains alumni records, communication, events, and engagement activities.",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0116 0v2" />
      </Icon>
    ),
  },
  {
    title: "Dashboard & Analytics",
    desc: "Provides real-time reports, insights, and performance analytics for schools.",
    icon: (
      <Icon>
        <path d="M3 3v18h18" />
        <path d="M7 16l4-5 3 3 5-7" />
      </Icon>
    ),
  },
  {
    title: "School ERP Dashboard",
    desc: "Provides complete school insights with real-time reports, analytics, and performance tracking.",
    icon: (
      <Icon>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 15V9M12 15V6M17 15v-3" />
      </Icon>
    ),
  },
  {
    title: "Examination Management System",
    desc: "Manages exam schedules, marks entry, results generation, and student performance reports.",
    icon: (
      <Icon>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </Icon>
    ),
  },
  {
    title: "Homework Management",
    desc: "Allows teachers to assign homework and helps students track daily academic tasks.",
    icon: (
      <Icon>
        <path d="M6 3h12v18H6z" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </Icon>
    ),
  },
  {
    title: "Teacher Management System",
    desc: "Maintains teacher profiles, schedules, attendance, and academic responsibilities.",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1-5 15-5 16 0" />
      </Icon>
    ),
  },
  {
    title: "Student Portal",
    desc: "Provides students access to attendance, assignments, results, and school updates.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
      </Icon>
    ),
  },
  {
    title: "Cloud Data Management",
    desc: "Securely stores and manages school data with reliable cloud-based technology.",
    icon: (
      <Icon>
        <path d="M7 18h10a4 4 0 000-8 6 6 0 00-11-1A4 4 0 007 18z" />
      </Icon>
    ),
  },
  {
    title: "Online Fee Management",
    desc: "Manages fee collection, online payments, receipts, and automated fee reminders.",
    icon: (
      <Icon>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M6 15h4" />
      </Icon>
    ),
  },
  {
    title: "Smart Attendance System",
    desc: "Tracks student and staff attendance with real-time monitoring and reports.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 10l2 2 5-5" />
        <path d="M8 15h8" />
      </Icon>
    ),
  },
  {
    title: "Digital Classroom Management",
    desc: "Supports smart classrooms with digital learning tools and online resources.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 18v3" />
      </Icon>
    ),
  },
  {
    title: "Student Performance Analysis",
    desc: "Analyzes academic performance and provides detailed progress reports.",
    icon: (
      <Icon>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-5 3 3 6-8" />
      </Icon>
    ),
  },
  {
    title: "SMS & Email Notification",
    desc: "Sends instant alerts, messages, and important updates to parents and staff.",
    icon: (
      <Icon>
        <path d="M4 4h16v12H7l-3 3V4z" />
        <path d="M8 8h8" />
        <path d="M8 12h5" />
      </Icon>
    ),
  },
  {
    title: "Document Management System",
    desc: "Stores and manages school documents securely with easy access anytime.",
    icon: (
      <Icon>
        <path d="M6 2h9l3 3v17H6z" />
        <path d="M9 9h6M9 13h6M9 17h4" />
      </Icon>
    ),
  },
];

export default function Services() {
  return (
    <section className="services-section">
      <style>{`
        .services-section {
          padding: 60px 50px;
          background: #fff;
          font-family: 'Segoe UI', sans-serif;
        }
        
        .section-heading {
          text-align: center;
          font-size: 36px;
          font-weight: 600;
          color: #111;
          margin-top: 0;
          margin-bottom: 50px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 45px 35px;
          max-width: 1250px;
          margin: auto;
        }

        .service-card {
          display: flex;
          gap: 15px;
          align-items: flex-start;
        }

        .service-icon-container {
          width: 70px;
          height: 70px;
          border: 1px solid #777;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .service-title {
          margin: 0 0 8px;
          font-size: 21px;
          line-height: 1.2;
          font-weight: 500;
          color: #111;
        }

        .service-desc {
          margin: 0 0 12px;
          font-size: 15px;
          line-height: 1.5;
          color: #333;
        }

        .service-btn {
          background: #fff;
          border: 1px solid #1565C0;
          color: #1565C0;
          border-radius: 20px;
          padding: 6px 16px;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        
        .service-btn:hover {
          background: #1565C0;
          color: #fff;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .services-section {
            padding: 50px 30px;
          }
        }

        @media (max-width: 640px) {
          .section-heading {
            font-size: 28px;
            margin-bottom: 40px;
          }
          .services-grid {
            grid-template-columns: 1fr;
            gap: 35px 20px;
          }
          .services-section {
            padding: 40px 20px;
          }
          .service-title {
            font-size: 19px;
          }
        }
      `}</style>
      
      <h2 className="section-heading">Our Services</h2>

      <div className="services-grid">
        {services.map((item, index) => (
          <div key={index} className="service-card">
            <div className="service-icon-container">{item.icon}</div>
            <div>
              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.desc}</p>
              <button className="service-btn">Read more →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}