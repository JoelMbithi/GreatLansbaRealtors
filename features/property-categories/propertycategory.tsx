import Link from 'next/link';

export default function PropertyCategoryPage() {
  return (
    <main>

      {/* ============ CATEGORY HERO ============ */}
      <section className="category-hero">
        <div className="category-hero-overlay">
          <div className="category-container category-hero-content">

            <span className="category-eyebrow">GREAT LANSBA REALTORS</span>

            <h1>Explore Our Property Categories</h1>

            <p>
              Discover property opportunities for living,
              business, investment and development.
              We help connect people and businesses with
              property solutions suited to their needs.
            </p>

            <a href="#property-categories" className="category-button">
              Explore Categories <span>→</span>
            </a>

          </div>
        </div>
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="category-intro">
        <div className="category-container category-intro-inner">

          <div className="category-section-heading">
            <span className="category-eyebrow category-eyebrow-dark">
              FIND YOUR PROPERTY SOLUTION
            </span>
            <h2>Property Solutions for Every Need</h2>
            <div className="category-heading-line"></div>
          </div>

          <p>
            At Great Lansba Realtors, we understand that every
            property journey is different. Whether you are looking
            for a home, a business location, land for development
            or an industrial facility, we offer real estate guidance
            and property solutions designed around your objectives.
          </p>

          <p>
            Explore our main property categories below and contact
            our team for assistance with your property requirements.
          </p>

        </div>
      </section>

      {/* ============ PROPERTY CATEGORIES ============ */}
      <section className="category-cards-section" id="property-categories">
        <div className="category-container">

          <div className="category-section-heading">
            <span className="category-eyebrow category-eyebrow-dark">
              EXPLORE OUR PORTFOLIO
            </span>
            <h2>Our Property Categories</h2>
            <p>Explore the property sectors we serve.</p>
            <div className="category-heading-line"></div>
          </div>

          <div className="category-cards-grid">

            {/* RESIDENTIAL */}
            <article className="category-card">
              <div className="category-card-image">
                <img
                  src="/images/residential.webp"
                  alt="Residential homes and apartments"
                  loading="lazy"
                />
                <span className="category-number">01</span>
              </div>

              <div className="category-card-content">
                <span className="category-card-label">HOMES &amp; LIVING</span>
                <h3>Residential Properties</h3>
                <p>
                  Explore residential property opportunities,
                  including apartments, houses and homes for
                  individuals, families and property investors.
                </p>
                <Link href="/property-listings" className="category-card-link">
                  Explore Properties <span>→</span>
                </Link>
              </div>
            </article>

            {/* COMMERCIAL */}
            <article className="category-card">
              <div className="category-card-image">
                <img
                  src="/images/commercial.webp"
                  alt="Commercial office and retail buildings"
                  loading="lazy"
                />
                <span className="category-number">02</span>
              </div>

              <div className="category-card-content">
                <span className="category-card-label">BUSINESS &amp; RETAIL</span>
                <h3>Commercial Properties</h3>
                <p>
                  Discover office spaces, shops, retail
                  premises and other commercial spaces
                  for businesses and enterprises.
                </p>
                <Link href="/property-listings" className="category-card-link">
                  Explore Properties <span>→</span>
                </Link>
              </div>
            </article>

            {/* LAND */}
            <article className="category-card">
              <div className="category-card-image">
                <img
                  src="/images/land.webp"
                  alt="Land available for property development"
                  loading="lazy"
                />
                <span className="category-number">03</span>
              </div>

              <div className="category-card-content">
                <span className="category-card-label">LAND &amp; DEVELOPMENT</span>
                <h3>Land &amp; Plots</h3>
                <p>
                  Explore land opportunities for development,
                  investment and future projects, subject to
                  availability and verification.
                </p>
                <Link href="/property-listings" className="category-card-link">
                  Explore Properties <span>→</span>
                </Link>
              </div>
            </article>

            {/* INDUSTRIAL */}
            <article className="category-card">
              <div className="category-card-image">
                <img
                  src="/images/industrial.webp"
                  alt="Industrial warehouse and logistics facility"
                  loading="lazy"
                />
                <span className="category-number">04</span>
              </div>

              <div className="category-card-content">
                <span className="category-card-label">INDUSTRY &amp; LOGISTICS</span>
                <h3>Industrial Properties</h3>
                <p>
                  Find industrial property solutions,
                  including warehouses, storage facilities
                  and premises for operational activities.
                </p>
                <Link href="/property-listings" className="category-card-link">
                  Explore Properties <span>→</span>
                </Link>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* ============ HOW WE HELP ============ */}
      <section className="category-support-section">
        <div className="category-container category-support-grid">

          <div className="category-support-content">
            <span className="category-eyebrow">YOUR PROPERTY PARTNER</span>
            <h2>More Than Finding a Property</h2>
            <p>
              Choosing the right property involves understanding
              your needs, assessing suitable opportunities and
              making informed decisions.
            </p>
            <p>
              Great Lansba Realtors supports clients through
              property searches, real estate consultancy,
              sales and acquisition assistance, land transactions
              and property management services.
            </p>
            <Link href="/services" className="category-button">
              Discover Our Services <span>→</span>
            </Link>
          </div>

          <div className="category-support-image">
            <img
              src="/images/work.webp"
              alt="Great Lansba Realtors property consultation"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* ============ FEATURED OPPORTUNITIES ============ */}
      <section className="category-opportunities">
        <div className="category-container category-opportunities-inner">

          <div>
            <span className="category-eyebrow category-eyebrow-dark">
              YOUR NEXT OPPORTUNITY
            </span>
            <h2>Looking for an Available Property?</h2>
            <p>
              Visit our property listings to explore current
              rental opportunities and other properties available
              for enquiry.
            </p>
          </div>

          <Link href="/property-listings" className="category-button">
            View Property Listings <span>→</span>
          </Link>

        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="category-cta">
        <div className="category-cta-overlay">
          <div className="category-container category-cta-content">

            <span className="category-eyebrow">LET&apos;S WORK TOGETHER</span>
            <h2>Let&apos;s Find the Right Property Solution for You</h2>
            <p>
              Speak to our team about your property needs
              and let us help you explore the next steps.
            </p>

            <div className="category-cta-buttons">
              <Link href="/contact" className="category-button">
                Contact Our Team <span>→</span>
              </Link>
              <Link href="/property-management" className="category-button category-button-outline">
                Property Management
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}