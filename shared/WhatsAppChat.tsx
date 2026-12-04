'use client';

export default function WhatsAppChat() {
  return (
    <div className="qlwapp">
      <a
        href="https://wa.me/254708326799?text=Hello%20Great%20Lansba%20Realtors%2C%20I%20would%20like%20to%20make%20an%20enquiry."
        className="qlwapp-button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Great Lansba Realtors on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp qlwapp-icon" aria-hidden="true" />
        <span className="qlwapp-text">Chat Us</span>
      </a>

      <style jsx>{`
        .qlwapp {
          position: fixed;
          left: 25px;
          bottom: 25px;
          z-index: 9998;
        }

        .qlwapp-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 22px 12px 16px;
          background: #25d366;
          color: #ffffff;
          border-radius: 50px;
          font-family: var(--font-montserrat), 'Segoe UI', sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.3px;
          text-decoration: none;
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.45);
          transition: transform 0.3s ease, box-shadow 0.3s ease,
            background 0.3s ease;
        }
        .qlwapp-button:hover {
          background: #1ebe5b;
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(37, 211, 102, 0.55);
        }

        .qlwapp-icon {
          font-size: 22px;
          line-height: 1;
        }

        .qlwapp-text {
          white-space: nowrap;
        }

        @media (max-width: 600px) {
          .qlwapp {
            left: 18px;
            bottom: 18px;
          }
          .qlwapp-button {
            padding: 10px 18px 10px 13px;
            font-size: 13px;
          }
          .qlwapp-icon {
            font-size: 20px;
          }
        }

        /* Optional: compact circle-only on very small screens */
        @media (max-width: 390px) {
          .qlwapp-text {
            display: none;
          }
          .qlwapp-button {
            padding: 12px;
            border-radius: 50%;
          }
        }
      `}</style>
    </div>
  );
}