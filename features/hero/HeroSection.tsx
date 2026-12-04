'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Cinzel, Montserrat } from 'next/font/google';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

type Slide = {
  id: number;
  image: string;
  subtitle: string;
  title: [string, string];
  description: string;
  primaryBtn: { text: string; href: string };
  secondaryBtn: { text: string; href: string };
};

// Keep in sync with the 7s in the .glx-bar.active animation below
const SLIDE_DURATION = 7000;

const slides: Slide[] = [
  {
    id: 1,
    image: '/images/residential.webp',
    subtitle: 'REAL ESTATE • PROPERTY SALES',
    title: ['Find Your Place.', 'Build Your Future.'],
    description:
      'Professional real estate solutions for homes, apartments and commercial property across Kenya.',
    primaryBtn: { text: 'View Properties', href: '/property-listings' },
    secondaryBtn: { text: 'Contact Us', href: '/contact' },
  },
  {
    id: 2,
    image: '/images/land.webp',
    subtitle: 'REAL ESTATE • LAND TRANSACTIONS',
    title: ['Own Land.', 'Secure Tomorrow.'],
    description:
      'Verified land and plots for sale, ready to build, develop or hold as a long-term investment.',
    primaryBtn: { text: 'View Land & Plots', href: '/property-listings' },
    secondaryBtn: { text: 'Contact Us', href: '/contact' },
  },
  {
    id: 3,
    image: '/images/valuation.webp',
    subtitle: 'REAL ESTATE • PROPERTY VALUATION',
    title: ['Know What Your', 'Property Is Worth.'],
    description:
      'Accurate valuations to help you buy, sell, finance or plan with confidence.',
    primaryBtn: { text: 'Request a Valuation', href: '/contact' },
    secondaryBtn: { text: 'Contact Us', href: '/contact' },
  },
  {
    id: 4,
    image: '/images/management.webp',
    subtitle: 'REAL ESTATE • PROPERTY MANAGEMENT',
    title: ['We Look After', 'Your Investment.'],
    description:
      'Tenant sourcing, rent collection and day-to-day upkeep, so your property keeps earning.',
    primaryBtn: { text: 'Manage My Property', href: '/contact' },
    secondaryBtn: { text: 'Contact Us', href: '/contact' },
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  // Restarts on every slide change, so manual clicks reset the timer too
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => goTo(current + 1), SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [current, paused, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo(current + 1);
      if (e.key === 'ArrowLeft') goTo(current - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, goTo]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) goTo(diff < 0 ? current + 1 : current - 1);
    touchStartX.current = null;
  };

  return (
    <section
      className={`glx ${cinzel.variable} ${montserrat.variable}`}
      aria-roledescription="carousel"
      aria-label="Our services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`glx-slide ${index === current ? 'active' : ''}`}
          aria-hidden={index !== current}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
            className="glx-img"
          />
          <div className="glx-overlay" />

          <div className="glx-content">
            <p className="glx-subtitle">
              <span className="glx-line" />
              {slide.subtitle}
              <span className="glx-line" />
            </p>

            {index === 0 ? (
              <h1 className="glx-title">
                {slide.title[0]}
                <br />
                <em>{slide.title[1]}</em>
              </h1>
            ) : (
              <h2 className="glx-title">
                {slide.title[0]}
                <br />
                <em>{slide.title[1]}</em>
              </h2>
            )}

            <p className="glx-desc">{slide.description}</p>

            <div className="glx-buttons">
              <Link href={slide.primaryBtn.href} className="glx-btn glx-btn-gold">
                {slide.primaryBtn.text}
              </Link>
              <Link href={slide.secondaryBtn.href} className="glx-btn glx-btn-glass">
                {slide.secondaryBtn.text}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button className="glx-arrow glx-prev" onClick={() => goTo(current - 1)} aria-label="Previous slide">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className="glx-arrow glx-next" onClick={() => goTo(current + 1)} aria-label="Next slide">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

     

      <style jsx global>{`
        .glx {
          /* ✅ Matches your global CSS exactly */
          --green: #013515;         /* --deep-emerald */
          --green-deep: #023216;    /* --dark-green */
          --gold: #E0A63F;          /* --luxury-gold */
          --gold-soft: #F4C561;     /* --light-gold */

          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 640px;
          max-height: 920px;
          overflow: hidden;
          background: var(--green-deep);
          color: #fff;
          font-family: var(--font-montserrat), 'Segoe UI', sans-serif;
        }
        .glx * {
          box-sizing: border-box;
        }

        /* ---------- Slides ---------- */
        .glx-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
          transition: opacity 1.4s ease, visibility 1.4s ease;
          z-index: 1;
        }
        .glx-slide.active {
          opacity: 1;
          visibility: visible;
          z-index: 2;
        }
        .glx-img {
          object-fit: cover;
          object-position: center;
          transform: scale(1.1);
          transition: transform 9s ease-out;
        }
        .glx-slide.active .glx-img {
          transform: scale(1);
        }

        .glx-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          background:
            radial-gradient(ellipse at center, rgba(1, 37, 16, 0.25) 0%, rgba(1, 37, 16, 0.75) 100%),
            linear-gradient(180deg, rgba(1, 37, 16, 0.45) 0%, rgba(1, 37, 16, 0.35) 45%, rgba(1, 37, 16, 0.92) 100%);
        }

        /* ---------- Content ---------- */
        .glx-content {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 24px 70px;
          max-width: 980px;
          margin: 0 auto;
        }

        .glx-subtitle {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 0 0 24px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold-soft);
        }
        .glx-line {
          display: block;
          width: 44px;
          height: 1px;
          background: var(--gold);
          opacity: 0.8;
        }

        .glx-title {
          margin: 0 0 26px;
          font-family: var(--font-cinzel), Georgia, serif;
          font-size: clamp(34px, 6vw, 76px);
          line-height: 1.08;
          letter-spacing: 5px;
          font-weight: 500;
          color: #fff;
          text-shadow: 0 6px 40px rgba(0, 0, 0, 0.5);
        }
        .glx-title em {
          font-style: normal;
          color: var(--gold);
        }

        .glx-desc {
          max-width: 620px;
          margin: 0 0 40px;
          font-size: 16px;
          line-height: 1.75;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.9);
        }

        .glx-buttons {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px;
        }
        .glx-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 188px;
          min-height: 54px;
          padding: 15px 34px;
          border-radius: 2px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2.4px;
          text-transform: uppercase;
          text-decoration: none;
          transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
        }
        .glx-btn-gold {
          background: var(--gold);
          color: var(--green-deep);
          border: 1px solid var(--gold);
        }
        .glx-btn-gold:hover {
          background: var(--gold-soft);
          border-color: var(--gold-soft);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(224, 166, 63, 0.35);
        }
        .glx-btn-glass {
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(6px);
        }
        .glx-btn-glass:hover {
          background: #fff;
          color: var(--green);
          border-color: #fff;
          transform: translateY(-3px);
        }

        /* Staggered entrance on the active slide */
        .glx-slide .glx-subtitle,
        .glx-slide .glx-title,
        .glx-slide .glx-desc,
        .glx-slide .glx-buttons {
          opacity: 0;
        }
        .glx-slide.active .glx-subtitle { animation: glxUp 0.9s ease 0.3s forwards; }
        .glx-slide.active .glx-title    { animation: glxUp 0.9s ease 0.5s forwards; }
        .glx-slide.active .glx-desc     { animation: glxUp 0.9s ease 0.7s forwards; }
        .glx-slide.active .glx-buttons  { animation: glxUp 0.9s ease 0.9s forwards; }

        @keyframes glxUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ---------- Arrows ---------- */
        .glx-arrow {
          position: absolute;
          z-index: 8;
          top: 50%;
          transform: translateY(-50%);
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          color: #fff;
          cursor: pointer;
          backdrop-filter: blur(6px);
          transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
        }
        .glx-arrow:hover {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--green-deep);
          transform: translateY(-50%) scale(1.08);
        }
        .glx-prev { left: 36px; }
        .glx-next { right: 36px; }

        /* ---------- Footer: counter + bars ---------- */
        .glx-footer {
          position: absolute;
          z-index: 9;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          align-items: center;
          gap: 28px;
          padding: 0 clamp(24px, 5vw, 70px) 34px;
        }
        .glx-counter {
          display: flex;
          align-items: baseline;
          gap: 8px;
          font-family: var(--font-cinzel), Georgia, serif;
          white-space: nowrap;
        }
        .glx-counter strong {
          font-size: 30px;
          font-weight: 600;
          color: var(--gold);
        }
        .glx-counter span {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.65);
        }

        .glx-bars {
          flex: 1;
          display: flex;
          gap: 10px;
          max-width: 520px;
          margin-left: auto;
        }
        .glx-bar {
          position: relative;
          flex: 1;
          height: 18px;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }
        .glx-bar::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 3px;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.28);
          transition: background 0.3s ease;
        }
        .glx-bar:hover::before {
          background: rgba(255, 255, 255, 0.5);
        }
        .glx-bar.done::before {
          background: var(--gold);
        }
        .glx-bar-fill {
          position: absolute;
          left: 0;
          top: 50%;
          height: 3px;
          width: 0;
          transform: translateY(-50%);
          background: var(--gold);
        }
        .glx-bar.active .glx-bar-fill {
          animation: glxFill 7s linear forwards;
        }
        .glx-bar-fill.paused {
          animation-play-state: paused;
        }
        @keyframes glxFill {
          to { width: 100%; }
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 1024px) {
          .glx { min-height: 600px; }
          .glx-title { letter-spacing: 4px; }
          .glx-prev { left: 20px; }
          .glx-next { right: 20px; }
          .glx-arrow { width: 46px; height: 46px; }
        }

        @media (max-width: 767px) {
          .glx { height: 100svh; min-height: 580px; max-height: 760px; }
          .glx-content { padding: 30px 22px 100px; }
          .glx-subtitle {
            gap: 10px;
            margin-bottom: 18px;
            font-size: 9px;
            letter-spacing: 2.5px;
          }
          .glx-line { width: 22px; }
          .glx-title {
            font-size: clamp(29px, 8.6vw, 42px);
            letter-spacing: 2.5px;
            margin-bottom: 18px;
          }
          .glx-desc {
            font-size: 14px;
            line-height: 1.65;
            margin-bottom: 28px;
          }
          .glx-buttons { gap: 10px; }
          .glx-btn {
            min-width: 150px;
            min-height: 48px;
            padding: 13px 22px;
            font-size: 10.5px;
            letter-spacing: 1.8px;
          }
          .glx-arrow { display: none; }
          .glx-footer { gap: 18px; padding-bottom: 26px; }
          .glx-counter strong { font-size: 24px; }
        }

        @media (max-width: 390px) {
          .glx-btn { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .glx-slide,
          .glx-img { transition: none !important; }
          .glx-slide .glx-subtitle,
          .glx-slide .glx-title,
          .glx-slide .glx-desc,
          .glx-slide .glx-buttons {
            animation: none !important;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}