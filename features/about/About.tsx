'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const CORE_VALUES = [
  { number: '01', title: 'Integrity', text: 'We conduct our business with honesty, transparency and accountability.' },
  { number: '02', title: 'Excellence', text: 'We strive for high standards in every service and property solution we provide.' },
  { number: '03', title: 'Innovation', text: 'We embrace technology, data and new ideas to improve real estate solutions.' },
  { number: '04', title: 'Client Focus', text: "Our clients' goals, needs and satisfaction remain at the centre of our work." },
  { number: '05', title: 'Professionalism', text: 'We provide dependable services built on knowledge, expertise and responsibility.' },
  { number: '06', title: 'Sustainability', text: 'We promote responsible property management practices that create long-term value.' },
];

const TEAM = [
  { name: 'Magdalyne Njeri', role: 'Finance', image: '/images/magdalyne-njeri-finance-officer.webp', bio: 'Supports financial administration, record keeping and financial reporting to promote accountability and sound financial management.' },
  { name: 'Nimrod Wanyama', role: 'Property Management', image: '/images/nimrod-wanyama-property-manager.webp', bio: 'Oversees property operations, coordinates maintenance and supports effective tenant and property management.' },
  { name: 'Eric Kyalo', role: 'Information Technology', image: '/images/eric-kyalo-it-manager.webp', bio: "Supports the company's technology systems, digital solutions and information management to improve operational efficiency." },
  { name: 'Joel Mbithi', role: 'Systems Support', image: '/images/joel.webp', bio: "Keeps business systems reliable resolving issues, maintaining data and supporting the team." },
  { name: 'Juliet Viticha', role: 'Marketing', image: '/images/juliet-viticha-marketing-officer.webp', bio: "Supports property marketing, promotional activities and client engagement to strengthen the company's market presence." },
  { name: 'Christiano Wesonga', role: 'Property Letting', image: '/images/christiano-wesonga-letting-officer.webp', bio: 'Supports property letting, prospective tenant engagement, viewing arrangements and the letting process.' },
  { name: 'Winnie Wanja', role: 'Senior Administrator', image: '/images/winnie-wanja-administrator.webp', bio: 'Oversees administrative coordination and office operations, ensuring proper records management, effective communication and smooth day-to-day running of company activities.' },
  { name: 'Eileen Atieno Opondo', role: 'Assistant Administrator', image: '/images/juliet-otieno-assistant-administrator.webp', bio: 'Supports administrative coordination, records management and day-to-day office operations to ensure smooth running of company activities.' },
  { name: 'John Murage', role: 'Letting Officer', image: '/images/John murage.webp', bio: 'Coordinates property viewings, handles rental enquiries and facilitates tenant placement, connecting prospective tenants with suitable properties while supporting landlords in securing reliable occupancy.' },
  { name: 'Chege Maxwell', role: 'Letting Officer', image: '/images/chege-Maxwel.webp',  bio: 'Manages rental listings, coordinates lease documentation and supports landlords with tenant screening to ensure compliant and well-documented letting processes.',},
]

const REASONS = [
  { number: '01', title: 'Experienced Leadership', text: 'Strong leadership backed by extensive experience in real estate, business development and property management.' },
  { number: '02', title: 'Data-Driven Approach', text: 'We use data and market insights to support informed property decisions and improve performance.' },
  { number: '03', title: 'Client-Centred Service', text: 'We focus on creating meaningful value for property owners, investors, tenants and business partners.' },
  { number: '04', title: 'Innovative Solutions', text: 'We embrace modern technology and innovative approaches to property management and real estate services.' },
];

const STEPS = [
  { number: '01', title: 'Understand', text: 'We understand your property, objectives and market environment.' },
  { number: '02', title: 'Strategize', text: 'We develop practical strategies based on data and market insights.' },
  { number: '03', title: 'Execute', text: 'We implement professional property and real estate solutions.' },
  { number: '04', title: 'Improve', text: 'We monitor performance and identify opportunities for continuous improvement.' },
];

export default function AboutPage() {
  const statsRef = useRef<HTMLDivElement>(null);

  // Counter animation for stats
  useEffect(() => {
    const boxes = statsRef.current?.querySelectorAll('.stat-number');
    if (!boxes) return;

    boxes.forEach((el) => {
      const target = parseInt((el as HTMLElement).dataset.target || '0', 10);
      let current = 0;
      const step = Math.max(1, Math.floor(target / 60));

      const tick = () => {
        current += step;
        if (current >= target) {
          el.textContent = target.toString();
        } else {
          el.textContent = current.toString();
          requestAnimationFrame(tick);
        }
      };
      tick();
    });
  }, []);

  return (
    <main>

      {/* ============ ABOUT HERO ============ */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <span>GREAT LANSBA REALTORS</span>
          <h1>About Us</h1>
          <p>
            Building better property experiences through
            expertise, innovation and professional real estate
            solutions.
          </p>
        </div>
      </section>

      {/* ============ WHO WE ARE ============ */}
      <section className="about-intro">
        <div className="about-container">
          <div className="about-intro-grid">

            <div className="about-text">
              <span className="section-label">WHO WE ARE</span>
              <h2>Transforming Real Estate Through Expertise &amp; Innovation</h2>

              <p>
                Great Lansba Realtors is a Nairobi-based
                property management and real estate services
                company dedicated to delivering professional,
                innovative and client-focused property solutions.
              </p>

              <p>
                Founded by industry veteran <strong>Eugene Orocho</strong>,
                the company brings together over 17 years of combined
                expertise and a deep understanding of the Kenyan real estate market.
              </p>

              <p>
                We combine professional property management,
                data-driven insights and strategic marketing
                to help property owners, investors and
                businesses achieve better results from their
                real estate assets.
              </p>

              <p>
                Our approach is designed to address some of
                the key challenges facing property owners,
                including rent arrears, tenant turnover,
                maintenance and property performance.
              </p>
            </div>

            <div className="about-highlights">
              <div className="about-highlight-card">
                <span className="highlight-number">17+</span>
                <h3>Years of Combined Expertise</h3>
                <p>Experience across real estate, property management and business development.</p>
              </div>
              <div className="about-highlight-card">
                <span className="highlight-number">85%</span>
                <h3>Rent Arrears Reduction</h3>
                <p>Demonstrated impact through professional property management strategies.</p>
              </div>
              <div className="about-highlight-card">
                <span className="highlight-number">KENYA</span>
                <h3>Local Market Knowledge</h3>
                <p>Professional property solutions designed for the Kenyan market.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============ COMPANY STATISTICS ============ */}
      <section className="about-stats" ref={statsRef}>
        <div className="about-stats-container">
          <div className="stat-box">
            <div className="stat-number" data-target="17">0</div>
            <div className="stat-plus">+</div>
            <p>Years Combined Expertise</p>
          </div>
          <div className="stat-box">
            <div className="stat-number" data-target="12">0</div>
            <div className="stat-plus">+</div>
            <p>Properties Managed</p>
          </div>
          <div className="stat-box">
            <div className="stat-number" data-target="85">0</div>
            <div className="stat-plus">%</div>
            <p>Rent Arrears Reduction</p>
          </div>
          <div className="stat-box">
            <div className="stat-number" data-target="3">0</div>
            <div className="stat-plus"></div>
            <p>Locations Served</p>
          </div>
        </div>
      </section>

      {/* ============ MISSION & VISION ============ */}
      <section className="mission-vision">
        <div className="about-container">
          <div className="section-heading">
            <span className="section-label">OUR PURPOSE</span>
            <h2>Mission &amp; Vision</h2>
          </div>

          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">◆</div>
              <h3>Our Mission</h3>
              <p>
                To provide exceptional property management
                and real estate services through expertise,
                data-driven insights and a commitment to
                client satisfaction, setting new standards
                in the Kenyan real estate market.
              </p>
            </div>

            <div className="vision-card">
              <div className="card-icon">◆</div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted leader in Kenya&apos;s real
                estate sector by delivering innovative,
                professional and client-focused property solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CORE VALUES ============ */}
      <section className="core-values">
        <div className="about-container">
          <div className="section-heading">
            <span className="section-label">WHAT GUIDES US</span>
            <h2>Our Core Values</h2>
            <p>
              The principles that guide how we work with
              property owners, investors, tenants and business partners.
            </p>
          </div>

          <div className="values-grid">
            {CORE_VALUES.map(({ number, title, text }) => (
              <div key={number} className="value-card">
                <span className="value-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="team-section" id="our-team">
        <div className="team-container">

          <div className="team-heading">
            <span className="team-subtitle">THE PEOPLE BEHIND OUR SUCCESS</span>
            <h2>Meet Our <span>Team</span></h2>
            <p>
              Our team brings together expertise, dedication and a shared
              commitment to delivering exceptional real estate services.
            </p>
          </div>

          {/* Director / CEO */}
          <div className="team-leader">
            <div className="team-card leader-card">
              <div className="team-image">
                <img
                  src="/images/eugine-orocho-director.webp"
                  alt="Eugine Orocho, Director and CEO of Great Lansba Realtors"
                  loading="lazy"
                />
                <span className="leader-badge">DIRECTOR / CEO</span>
              </div>
              <div className="team-info">
                <span className="team-role">Director / Chief Executive Officer</span>
                <h3>Eugene Orocho</h3>
                <p>
                  Provides strategic leadership and direction, guiding
                  the company&apos;s vision and commitment to professional,
                  reliable and results-driven real estate services.
                </p>
              </div>
            </div>
          </div>

          {/* Team members */}
          <div className="team-grid">
            {TEAM.map((m) => (
              <article key={m.name} className="team-card">
                <div className="team-image">
                  <img src={m.image} alt={m.name} loading="lazy" />
                </div>
                <div className="team-info">
                  <span className="team-role">{m.role}</span>
                  <h3>{m.name}</h3>
                  <p>{m.bio}</p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ============ WHY GREAT LANSBA ============ */}
      <section className="why-great-lansba">
        <div className="about-container">
          <div className="section-heading">
            <span className="section-label">WHY CHOOSE US</span>
            <h2>Why Great Lansba Realtors?</h2>
            <p>
              We combine experience, technology, data and
              professional real estate expertise to create
              better property outcomes.
            </p>
          </div>

          <div className="why-grid">
            {REASONS.map(({ number, title, text }) => (
              <div key={number} className="why-card">
                <div className="why-icon">{number}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OUR APPROACH ============ */}
      <section className="about-approach">
        <div className="about-container">
          <div className="approach-grid">

            <div className="approach-content">
              <span className="section-label">OUR APPROACH</span>
              <h2>Professional Property Solutions Built Around Your Goals</h2>
              <p>
                At Great Lansba Realtors, we believe that
                successful property management goes beyond
                collecting rent and maintaining buildings.
              </p>
              <p>
                We combine market knowledge, technology,
                professional management and strategic
                thinking to help clients protect their
                investments and unlock long-term value.
              </p>
              <Link href="/services" className="about-button">
                Explore Our Services
              </Link>
            </div>

            <div className="approach-points">
              {STEPS.map(({ number, title, text }) => (
                <div key={number} className="approach-point">
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ============ LET'S WORK TOGETHER CTA ============ */}
      <section className="work-cta">
        <div className="work-cta-container">
          <div className="work-cta-image">
            <img
              src="/images/work.webp"
              alt="Great Lansba Realtors - Let's Work Together"
            />
          </div>

          <div className="work-cta-content">
            <span className="work-cta-label">LET&apos;S WORK TOGETHER</span>
            <h2>
              Your Property Goals.<br />
              Our Expertise.
            </h2>
            <p>
              Whether you are looking to buy, sell, lease, acquire or
              professionally manage property, Great Lansba Realtors
              is ready to help you move forward with confidence.
            </p>

            <div className="work-cta-actions">
              <Link href="/contact" className="work-cta-btn">
                GET IN TOUCH
              </Link>
              <a href="tel:0708326799" className="work-cta-phone">
                <span className="phone-icon">☎</span>
                0708 326 799
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}