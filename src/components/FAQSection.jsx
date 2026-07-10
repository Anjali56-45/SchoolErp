import React, { useState } from "react";

function FAQSection() {
  const [open, setOpen] = useState(0);

  const faqs = [
    {
      question: "What is School ERP Software?",
      answer:
        "School ERP Software is a complete school management solution that automates attendance, fees, examinations, communication, and administration.",
    },
    {
      question: "Can parents access the system?",
      answer:
        "Yes. Parents can track attendance, exam results, homework, fee status, and communicate with teachers through the parent portal.",
    },
    {
      question: "Is the software cloud-based?",
      answer:
        "Yes. The software is fully cloud-based, allowing secure access anytime and anywhere.",
    },
    {
      question: "Does it support online fee collection?",
      answer:
        "Yes. Students and parents can pay fees online using multiple payment methods.",
    },
    {
      question: "Can teachers manage attendance and exams?",
      answer:
        "Yes. Teachers can manage attendance, assignments, exams, report cards, and student performance from their dashboard.",
    },
  ];

  return (
    <section className="faq-section">
      <style>{`
        .faq-section {
          padding: 80px 5%;
          background: #f8f9fa;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .faq-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .faq-subtitle {
          color: #e63946;
          letter-spacing: 4px;
          font-weight: 600;
          margin-bottom: 10px;
          font-size: 14px;
          text-transform: uppercase;
        }

        .faq-title {
          font-size: 42px;
          margin: 0;
          color: #111;
          line-height: 1.2;
        }

        .faq-item {
          background: #fff;
          margin-bottom: 15px;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
          transition: background-color 0.3s ease;
        }

        .faq-question {
          padding: 20px;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          font-size: 18px;
          color: #222;
          gap: 16px;
        }

        .faq-icon {
          font-size: 24px;
          color: #e63946;
          min-width: 24px;
          text-align: center;
          user-select: none;
        }

        .faq-answer {
          padding: 0 20px 20px;
          color: #555;
          line-height: 1.8;
          font-size: 16px;
        }

        /* ─── Mobile Responsiveness ─── */
        
        /* Tablets and small desktops */
        @media (max-width: 768px) {
          .faq-section {
            padding: 60px 5%;
          }
          .faq-header {
            margin-bottom: 40px;
          }
          .faq-title {
            font-size: 34px;
          }
          .faq-question {
            font-size: 16px;
            padding: 18px;
          }
          .faq-answer {
            padding: 0 18px 18px;
            font-size: 15px;
          }
        }

        /* Mobile phones */
        @media (max-width: 480px) {
          .faq-section {
            padding: 50px 5%;
          }
          .faq-title {
            font-size: 28px;
          }
          .faq-subtitle {
            font-size: 12px;
            letter-spacing: 3px;
          }
          .faq-question {
            font-size: 15px;
            padding: 16px;
          }
          .faq-answer {
            padding: 0 16px 16px;
            font-size: 14px;
          }
          .faq-icon {
            font-size: 22px;
          }
        }
      `}</style>

      <div className="faq-container">
        <div className="faq-header">
          <p className="faq-subtitle">FAQ'S</p>
          <h2 className="faq-title">Frequently Asked Questions</h2>
        </div>

        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <div
              className="faq-question"
              onClick={() => setOpen(open === index ? null : index)}
            >
              {faq.question}
              <span className="faq-icon">
                {open === index ? "−" : "+"}
              </span>
            </div>

            {open === index && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQSection;