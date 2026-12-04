'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
];

const DEFAULT_LANG = 'en';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (options: object, elementId: string) => unknown;
      };
    };
  }
}

/* ---------- helpers (outside the component on purpose) ---------- */

function readLang(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([a-z-]+)/);
  const code = match?.[1];
  return code && LANGUAGES.some((l) => l.code === code) ? code : DEFAULT_LANG;
}

function applyLanguage(code: string) {
  const host = window.location.hostname;
  const domains = ['', `domain=${host};`, `domain=.${host};`];

  if (code === DEFAULT_LANG) {
    domains.forEach((d) => {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; ${d}`;
    });
  } else {
    domains.forEach((d) => {
      document.cookie = `googtrans=/en/${code}; path=/; ${d}`;
    });
  }
  window.location.reload();
}

function loadGoogleTranslate() {
  if (document.getElementById('google-translate-script')) return;

  window.googleTranslateElementInit = () => {
    if (!window.google) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: LANGUAGES.map((l) => l.code).join(','),
        autoDisplay: false,
      },
      'google_translate_element'
    );
  };

  const script = document.createElement('script');
  script.id = 'google-translate-script';
  script.src =
    'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.body.appendChild(script);
}

const subscribe = () => () => {};
const getServerSnapshot = () => DEFAULT_LANG;

/* ---------- component ---------- */

type Props = {
  /** 'up' opens the menu above the button (default), 'down' opens it below */
  direction?: 'up' | 'down';
};

export default function LanguageSelector({ direction = 'up' }: Props) {
  const lang = useSyncExternalStore(subscribe, readLang, getServerSnapshot);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang !== DEFAULT_LANG) loadGoogleTranslate();
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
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

  const change = (code: string) => {
    setOpen(false);
    if (code !== lang) applyLanguage(code);
  };

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div
      ref={wrapRef}
      className={`lang-selector notranslate ${direction} ${open ? 'is-open' : ''}`}
      translate="no"
    >
      <button
        type="button"
        className="lang-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        <span className="lang-name">{current.label}</span>
        <i
          className={`fa-solid ${
            direction === 'up' ? 'fa-chevron-up' : 'fa-chevron-down'
          } lang-chevron`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul className="lang-menu" role="listbox">
          {LANGUAGES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                className={`lang-option ${l.code === lang ? 'active' : ''}`}
                onClick={() => change(l.code)}
              >
                <span>{l.label}</span>
                {l.code === lang && (
                  <i className="fa-solid fa-check" aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Google Translate mounts here (hidden) */}
      <div id="google_translate_element" style={{ display: 'none' }} />

      <style jsx global>{`
        .lang-selector {
          position: relative;
          display: inline-block;
          font-family: var(--font-montserrat), 'Segoe UI', sans-serif;
        }

        .lang-trigger {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          min-width: 140px;
          padding: 10px 18px;
          background: #013515;
          border: 1px solid #e0a63f;
          border-radius: 50px;
          color: #f4f5f4;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(1, 53, 21, 0.35);
          transition: transform 0.3s ease, background 0.3s ease,
            box-shadow 0.3s ease;
        }
        .lang-trigger:hover {
          transform: translateY(-3px);
          background: #023216;
          box-shadow: 0 12px 30px rgba(1, 53, 21, 0.45);
        }
        .lang-chevron {
          font-size: 10px;
          transition: transform 0.25s ease;
        }
        .lang-selector.is-open .lang-chevron {
          transform: rotate(180deg);
        }

        /* Menu: same width as the button, sits directly above it, no gap */
        .lang-menu {
          position: absolute;
          left: 0;
          right: 0;
          width: 100%;
          max-height: 280px;
          overflow-y: auto;
          margin: 0;
          padding: 6px;
          list-style: none;
          background: #ffffff;
          border: 1px solid rgba(1, 53, 21, 0.12);
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
          z-index: 1200;
        }
        .lang-selector.up .lang-menu {
          bottom: 100%;
          margin-bottom: 4px;
          transform-origin: bottom center;
          animation: langUp 0.28s ease forwards;
        }
        .lang-selector.down .lang-menu {
          top: 100%;
          margin-top: 4px;
          transform-origin: top center;
          animation: langDown 0.28s ease forwards;
        }
        @keyframes langUp {
          from { opacity: 0; transform: translateY(14px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes langDown {
          from { opacity: 0; transform: translateY(-14px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .lang-option {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 10px 12px;
          background: transparent;
          border: 0;
          border-radius: 8px;
          color: #013515;
          font-size: 13px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .lang-option:hover,
        .lang-option.active {
          background: #f4f5f4;
        }
        .lang-option i {
          margin-left: auto;
          color: #e0a63f;
          font-size: 11px;
        }

        /* Hide Google's own toolbar and highlights */
        .goog-te-banner-frame,
        iframe.skiptranslate,
        #goog-gt-tt,
        .goog-te-balloon-frame {
          display: none !important;
        }
        body {
          top: 0 !important;
        }
        .goog-text-highlight {
          background: none !important;
          box-shadow: none !important;
        }

        @media (max-width: 900px) {
          .lang-trigger {
            min-width: 124px;
            padding: 8px 14px;
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .lang-menu { animation: none !important; }
        }
      `}</style>
    </div>
  );
}