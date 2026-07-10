import React from "react";

const BANNER_IMAGE_URL = "banner.png";

const stats = [
  {
    value: "11+",
    label: "Successful Years",
    icon: (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1565C0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2l3 6 6.5 1-4.7 4.6 1.1 6.5L12 17l-5.9 3.1 1.1-6.5L2.5 9l6.5-1L12 2z" />
      </svg>
    ),
  },
  {
    value: "300+",
    label: "Happy Clients",
    icon: (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1565C0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21v-2a7 7 0 0114 0v2" />
        <path d="M17 11h5M19.5 8.5v5" />
      </svg>
    ),
  },
  {
    value: "99%",
    label: "Customer Satisfaction",
    icon: (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1565C0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M8 14l-2 7 6-3 6 3-2-7" />
      </svg>
    ),
  },
  {
    value: "1500+",
    label: "Reports",
    icon: (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1565C0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    value: "45+",
    label: "Modules",
    icon: (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1565C0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    value: "100000+",
    label: "Students",
    icon: (
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1565C0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3L2 8l10 5 10-5-10-5z" />
        <path d="M6 10v5c3 2 9 2 12 0v-5" />
      </svg>
    ),
  },
];

export default function SchoolBanner() {
  return (
    <div>
      <style>{`
        *{
          box-sizing:border-box;
        }

        .banner-section{
          width:100%;
          height:520px;
          background-image:url(${BANNER_IMAGE_URL});
          background-size:cover;
          background-position:center;
          background-repeat:no-repeat;
        }

        /* Stats Below Banner */
        .stats-grid{
          width:90%;
          max-width:1400px;
          margin:35px auto 0;
          display:grid;
          grid-template-columns:repeat(6,1fr);
          gap:22px;
        }

        .stat-card{
          background:#fff;
          border-radius:14px;
          padding:28px 15px;
          text-align:center;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          box-shadow:0 12px 35px rgba(0,0,0,.15);
          transition:.3s ease;
          cursor:pointer;
        }

        .stat-card:hover{
          transform:translateY(-8px);
          box-shadow:0 18px 45px rgba(0,0,0,.2);
        }

        .stat-icon-wrap{
          width:45px;
          height:45px;
          margin-bottom:12px;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .stat-value{
          margin:0;
          font-size:34px;
          font-weight:800;
          color:#111;
          line-height:1;
        }

        .stat-label{
          margin-top:10px;
          color:#555;
          font-size:15px;
          line-height:1.4;
        }

        .banner-spacer{
          height:40px;
        }

        /* Tablet */
        @media(max-width:1024px){

          .banner-section{
            height:420px;
          }

          .stats-grid{
            grid-template-columns:repeat(3,1fr);
            width:92%;
            gap:18px;
          }

          .stat-card{
            padding:22px 14px;
          }

          .stat-value{
            font-size:28px;
          }

          .stat-label{
            font-size:14px;
          }
        }

        /* Mobile */
        @media(max-width:640px){

          .banner-section{
            height:240px;
          }

          .stats-grid{
            width:92%;
            margin-top:20px;
            grid-template-columns:repeat(2,1fr);
            gap:12px;
          }

          .stat-card{
            padding:18px 10px;
          }

          .stat-card:hover{
            transform:none;
          }

          .stat-icon-wrap{
            width:32px;
            height:32px;
            margin-bottom:8px;
          }

          .stat-value{
            font-size:22px;
          }

          .stat-label{
            font-size:12px;
          }
        }
      `}</style>

      {/* Banner Image */}
      <section className="banner-section"></section>

      {/* Stats Cards Below Banner */}
      <section className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon-wrap">{item.icon}</div>
            <h2 className="stat-value">{item.value}</h2>
            <p className="stat-label">{item.label}</p>
          </div>
        ))}
      </section>

      <div className="banner-spacer"></div>
    </div>
  );
}