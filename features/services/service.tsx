import Link from 'next/link';

export default function ServicesPage() {
  return (
    <main>

      {/* ============ HERO ============ */}
      <section className="services-hero">
        <div className="services-hero-overlay">
          <div className="services-container services-hero-content">

            <span className="services-eyebrow">GREAT LANSBA REALTORS</span>

            <h1>
              Professional Real Estate Services
              Built Around Your Goals
            </h1>

            <p>
              From property consultancy and valuation to sales,
              acquisition and land transactions, we help clients
              make informed property decisions with confidence.
            </p>

            <div className="services-hero-buttons">
              <a href="#our-services" className="services-button">
                Explore Our Services
                <span aria-hidden="true">→</span>
              </a>

              <Link href="/contact" className="services-button services-button-outline">
                Talk to Our Team
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="services-intro">
        <div className="services-container services-intro-grid">

          <div className="services-intro-image">
            <img
              src="/images/consultancy.webp"
              alt="Real estate professionals discussing property opportunities"
              loading="lazy"
            />
            <div className="services-image-caption">
              <span>Experience</span>
              <strong>Insight. Strategy. Results.</strong>
            </div>
          </div>

          <div className="services-intro-content">
            <span className="services-eyebrow services-eyebrow-dark">WHAT WE DO</span>

            <h2>Real Estate Solutions You Can Rely On</h2>
            <div className="services-heading-line"></div>

            <p>
              At Great Lansba Realtors, we understand that property
              decisions involve more than buildings and land.
              They involve investment, financial security and
              long-term plans.
            </p>

            <p>
              Our approach combines practical real estate knowledge,
              market research and strategic guidance to help
              individuals, landlords, buyers and investors navigate
              the property market.
            </p>

            <p>
              Whether you are evaluating an investment, selling
              property, acquiring land or exploring new opportunities,
              we aim to provide clear guidance and professional support
              throughout the process.
            </p>

            <Link href="/contact" className="services-text-link">
              Discuss Your Property Needs
              <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ============ OUR SERVICES ============ */}
      <section className="services-offerings" id="our-services">
        <div className="services-container">

          <div className="services-section-heading">
            <span className="services-eyebrow services-eyebrow-dark">OUR EXPERTISE</span>
            <h2>Our Core Services</h2>
            <div className="services-heading-line"></div>
            <p>
              Professional support for property owners, buyers,
              sellers and investors at every important stage
              of their real estate journey.
            </p>
          </div>

          <div className="services-grid">

            {/* SERVICE 1 */}
            <article className="services-card">
              <div className="services-card-image">
                <img
                  src="/images/investmentplaning.webp"
                  alt="Property consultancy and investment planning"
                  loading="lazy"
                />
                <span className="services-card-number">01</span>
              </div>
              <div className="services-card-content">
                <span className="services-card-label">PROFESSIONAL GUIDANCE</span>
                <h3>Real Estate Consultancy</h3>
                <p>
                  We help clients evaluate property opportunities,
                  understand market conditions and make informed
                  real estate decisions aligned with their goals.
                </p>
                <ul>
                  <li>Property investment guidance</li>
                  <li>Market opportunity assessment</li>
                  <li>Property strategy and planning</li>
                  <li>Real estate advisory support</li>
                </ul>
                <Link href="/contact" className="services-card-link">
                  Enquire About Consultancy
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            {/* SERVICE 2 */}
            <article className="services-card">
              <div className="services-card-image">
                <img
                  src="/images/valuation.webp"
                  alt="Property valuation and real estate assessment"
                  loading="lazy"
                />
                <span className="services-card-number">02</span>
              </div>
              <div className="services-card-content">
                <span className="services-card-label">PROPERTY INSIGHT</span>
                <h3>Property Valuation</h3>
                <p>
                  We support clients seeking a clearer
                  understanding of property value to inform
                  sale, purchase and investment decisions.
                </p>
                <ul>
                  <li>Property market assessment</li>
                  <li>Comparable property research</li>
                  <li>Investment decision support</li>
                  <li>Guidance on valuation requirements</li>
                </ul>
                <Link href="/contact" className="services-card-link">
                  Enquire About Valuation
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            {/* SERVICE 3 */}
            <article className="services-card">
              <div className="services-card-image">
                <img
                  src="/images/sales-acquisition.webp"
                  alt="Residential property for sale or acquisition"
                  loading="lazy"
                />
                <span className="services-card-number">03</span>
              </div>
              <div className="services-card-content">
                <span className="services-card-label">PROPERTY TRANSACTIONS</span>
                <h3>Sales &amp; Acquisition</h3>
                <p>
                  We assist clients in exploring suitable
                  property opportunities, connecting with
                  relevant parties and navigating the buying
                  or selling process.
                </p>
                <ul>
                  <li>Property marketing support</li>
                  <li>Buyer and seller coordination</li>
                  <li>Property opportunity identification</li>
                  <li>Transaction process guidance</li>
                </ul>
                <Link href="/property-listings" className="services-card-link">
                  Explore Property Listings
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            {/* SERVICE 4 */}
            <article className="services-card">
              <div className="services-card-image">
                <img
                  src="/images/land-transactions.webp"
                  alt="Land available for property investment and development"
                  loading="lazy"
                />
                <span className="services-card-number">04</span>
              </div>
              <div className="services-card-content">
                <span className="services-card-label">LAND &amp; INVESTMENT</span>
                <h3>Land Transactions</h3>
                <p>
                  We guide clients exploring land acquisition
                  and disposal opportunities, with attention
                  to location, intended use and transaction
                  requirements.
                </p>
                <ul>
                  <li>Land opportunity identification</li>
                  <li>Location and market research</li>
                  <li>Buyer and seller coordination</li>
                  <li>Guidance on due diligence requirements</li>
                </ul>
                <Link href="/contact" className="services-card-link">
                  Enquire About Land
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

          </div>

          <p className="services-disclaimer">
            Formal valuation, legal conveyancing and other regulated
            services are subject to the appropriate qualified
            professionals and applicable requirements.
          </p>

        </div>
      </section>

      {/* ============ OUR PROCESS ============ */}
      <section className="services-process" id="our-process">
        <div className="services-container">

          <div className="services-section-heading">
            <span className="services-eyebrow">HOW WE WORK</span>
            <h2>Our Process</h2>
            <div className="services-heading-line"></div>
            <p>
              A structured approach helps us understand your needs,
              assess opportunities and guide the next steps.
            </p>
          </div>

          <div className="services-process-grid">

            {/* STEP 1 */}
            <article className="services-process-card">
              <span className="services-process-number">01</span>
              <div className="services-process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
                </svg>
              </div>
              <h3>Consultation</h3>
              <p>
                We begin by understanding your objectives,
                budget, property requirements and expectations.
              </p>
            </article>

            {/* STEP 2 */}
            <article className="services-process-card">
              <span className="services-process-number">02</span>
              <div className="services-process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                  <path d="M8 9h2M8 13h2M8 17h2M15 13h1M15 16h1" />
                </svg>
              </div>
              <h3>Property Assessment</h3>
              <p>
                We review the property requirements, location,
                condition and relevant information available
                for the assignment.
              </p>
            </article>

            {/* STEP 3 */}
            <article className="services-process-card">
              <span className="services-process-number">03</span>
              <div className="services-process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4M8 11h6M11 8v6" />
                </svg>
              </div>
              <h3>Market Research</h3>
              <p>
                We examine relevant market information,
                comparable opportunities, location factors
                and emerging trends.
              </p>
            </article>

            {/* STEP 4 */}
            <article className="services-process-card">
              <span className="services-process-number">04</span>
              <div className="services-process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3v18M3 12h18" />
                  <path d="m5 5 14 14M19 5 5 19" />
                </svg>
              </div>
              <h3>Strategy Development</h3>
              <p>
                We outline a practical way forward based
                on your goals, available information and
                identified opportunities.
              </p>
            </article>

            {/* STEP 5 */}
            <article className="services-process-card">
              <span className="services-process-number">05</span>
              <div className="services-process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m9 12 2 2 4-4" />
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v2M21 12h-2M12 21v-2M3 12h2" />
                </svg>
              </div>
              <h3>Execution</h3>
              <p>
                We coordinate agreed activities, communication
                and next steps to help move the property
                assignment forward.
              </p>
            </article>

            {/* STEP 6 */}
            <article className="services-process-card">
              <span className="services-process-number">06</span>
              <div className="services-process-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 19V5M4 19h17" />
                  <path d="m7 15 4-4 3 2 6-7" />
                  <path d="M15 6h5v5" />
                </svg>
              </div>
              <h3>Reporting &amp; Follow-Up</h3>
              <p>
                We provide updates on agreed activities,
                communicate progress and discuss appropriate
                follow-up actions.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="services-why">
        <div className="services-container services-why-grid">

          <div className="services-why-content">
            <span className="services-eyebrow services-eyebrow-dark">
              THE GREAT LANSBA DIFFERENCE
            </span>

            <h2>Why Choose Great Lansba Realtors?</h2>
            <div className="services-heading-line"></div>

            <p>
              Property decisions deserve careful consideration,
              reliable communication and a clear understanding
              of the market.
            </p>

            <p>
              Our team brings practical experience across real
              estate services and property management, with an
              emphasis on understanding client needs and
              developing appropriate solutions.
            </p>

            <Link href="/about" className="services-button">
              Learn About Our Company
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="services-benefits">

            <article className="services-benefit">
              <span className="services-benefit-icon" aria-hidden="true">✓</span>
              <div>
                <h3>Experience &amp; Professionalism</h3>
                <p>
                  A team with more than 17 years of combined
                  expertise in real estate and related services.
                </p>
              </div>
            </article>

            <article className="services-benefit">
              <span className="services-benefit-icon" aria-hidden="true">✓</span>
              <div>
                <h3>Research-Informed Decisions</h3>
                <p>
                  Market insights and relevant information
                  to support more informed property decisions.
                </p>
              </div>
            </article>

            <article className="services-benefit">
              <span className="services-benefit-icon" aria-hidden="true">✓</span>
              <div>
                <h3>Client-Focused Service</h3>
                <p>
                  Recommendations and communication shaped
                  around your property needs and objectives.
                </p>
              </div>
            </article>

            <article className="services-benefit">
              <span className="services-benefit-icon" aria-hidden="true">✓</span>
              <div>
                <h3>Integrated Property Support</h3>
                <p>
                  Access to related property services,
                  including management, letting and
                  transaction support.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="services-cta">
        <div className="services-cta-overlay">
          <div className="services-container services-cta-content">

            <span className="services-eyebrow">LET&apos;S DISCUSS YOUR NEXT MOVE</span>

            <h2>Ready to Make Your Next Property Decision?</h2>

            <p>
              Whether you are buying, selling, exploring land
              opportunities or seeking professional real estate
              guidance, our team is ready to hear from you.
            </p>

            <div className="services-cta-buttons">
              <Link href="/contact" className="services-button">
                Contact Our Team
                <span aria-hidden="true">→</span>
              </Link>

              <Link href="/property-listings" className="services-button services-button-outline">
                View Available Properties
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}