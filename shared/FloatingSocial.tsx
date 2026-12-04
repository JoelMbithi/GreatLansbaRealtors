'use client';

import { useEffect, useRef, useState } from 'react';

type Action = {
  label: string;
  href: string;
  icon: string;
  color: string;
  external?: boolean;
};

// Replace the "#" links with your real profile URLs
const actions: Action[] = [

  { label: 'Call us', href: 'tel:+254792530530', icon: 'fa-solid fa-phone', color: '#013515' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61591965210608', icon: 'fa-brands fa-facebook-f', color: '#1877F2', external: true },
  { label: 'Instagram', href: 'https://www.instagram.com/greatlansbarealtors/', icon: 'fa-brands fa-instagram', color: '#E1306C', external: true },
  { label: 'TikTok', href: 'https://www.tiktok.com/search?q=great%20lansba%20realtors&t=1796392345140', icon: 'fa-brands fa-tiktok', color: '#000000', external: true },
  { label: 'X (Twitter)', href: 'https://twitter.com/greatlansbarealtors', icon: 'fa-brands fa-x-twitter', color: '#000000', external: true },
  { label: 'YouTube', href: 'https://www.youtube.com/@greatlansbarealtors', icon: 'fa-brands fa-youtube', color: '#FF0000', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/greatlansbarealtors', icon: 'fa-brands fa-linkedin-in', color: '#0A66C2', external: true },
];

export default function FloatingActions() {
  // Open by default — user clicks to close
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`fab ${open ? 'open' : ''}`}>
      <ul className="fab-list" id="fab-list">
        {actions.map((a, i) => (
          <li
            key={a.label}
            style={{ transitionDelay: open ? `${i * 45}ms` : `${(actions.length - i) * 25}ms` }}
          >
            <a
              href={a.href}
              className="fab-item"
              aria-label={a.label}
              title={a.label}
              tabIndex={open ? 0 : -1}
              style={{ '--brand': a.color } as React.CSSProperties}
              {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <i className={a.icon} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="fab-head"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close contact menu' : 'Open contact menu'}
        aria-expanded={open}
        aria-controls="fab-list"
      >
        <i className="fa-solid fa-plus" aria-hidden="true" />
      </button>

      <style jsx global>{`
        .fab {
          position: fixed;
          right: 22px;
          bottom: 20px; /* sits directly above the WhatsApp button */
          z-index: 900;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        /* ---- Main toggle ---- */
        .fab-head {
          width: 56px;
          height: 56px;
          border: 0;
          border-radius: 50%;
          background: #013515;
          color: #e0a63f;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(1, 53, 21, 0.35);
          transition: background 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }
        .fab-head:hover {
          background: #e0a63f;
          color: #013515;
        }
        .fab-head i {
          transition: transform 0.35s ease;
        }
        .fab.open .fab-head i {
          transform: rotate(135deg);
        }

        /* ---- List ---- */
        .fab-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          pointer-events: none;
        }
        .fab.open .fab-list {
          pointer-events: auto;
        }
        .fab-list li {
          opacity: 0;
          transform: translateY(14px) scale(0.6);
          transition: opacity 0.25s ease, transform 0.25s ease;
        }
        .fab.open .fab-list li {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        /* ---- Items with real brand colors ---- */
        .fab-item {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: var(--brand, #013515);
          color: #ffffff;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
        }
        .fab-item:hover {
          transform: scale(1.12);
          filter: brightness(1.15);
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
        }

        /* ---- Mobile ---- */
        @media (max-width: 767px) {
          .fab {
            right: 14px;
            bottom: 92px;
          }
          .fab-head { width: 52px; height: 52px; }
          .fab-item { width: 42px; height: 42px; font-size: 16px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .fab-list li,
          .fab-head i { transition: none !important; }
        }
      `}</style>
    </div>
  );
}