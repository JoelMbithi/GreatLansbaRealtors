import Link from 'next/link';

export default function PropertyManagementPage() {
  return (
    <main>

      {/* ============ HERO ============ */}
      <section className="management-hero">
        <div className="management-container">
          <div className="management-hero-content">

            <span className="management-eyebrow">
              PROFESSIONAL PROPERTY MANAGEMENT
            </span>

            <h1>
              Protect Your Property.
              <span>Maximise Its Potential.</span>
            </h1>

            <p>
              Reliable property management solutions designed to
              support landlords, improve occupancy and maintain
              the long-term value of their investments.
            </p>

            <div className="management-hero-buttons">
              <Link href="/contact" className="management-btn management-btn-gold">
                Discuss Your Property
              </Link>

              <a href="#management-services" className="management-btn management-btn-outline">
                Explore Our Services
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="management-intro section-padding">
        <div className="management-container management-intro-grid">

          <div className="management-intro-text">
            <span className="management-section-label">
              PROPERTY MANAGEMENT
            </span>

            <h2>
              Your Property Deserves
              <span>Professional Attention</span>
            </h2>

            <p>
              Managing property involves more than collecting rent.
              It requires effective tenant coordination, timely
              maintenance, accurate financial records and regular
              monitoring of property performance.
            </p>

            <p>
              At Great Lansba Realtors, we help property owners
              manage their investments through organised processes,
              responsive communication and data-informed decisions.
            </p>

            <Link href="/contact" className="management-text-link">
              Talk to Our Team →
            </Link>
          </div>

          <div className="management-highlight">
            <span className="management-highlight-number">01</span>
            <h3>A Structured Approach</h3>
            <p>
              From occupancy monitoring to maintenance coordination,
              we focus on keeping property operations organised,
              transparent and responsive to owners&apos; needs.
            </p>
          </div>

        </div>
      </section>

      {/* ============ MANAGEMENT SERVICES ============ */}
      <section
        className="management-services section-padding"
        id="management-services"
      >
        <div className="management-container">

          <div className="management-section-heading">
            <span className="management-section-label">WHAT WE DO</span>
            <h2>Our Property Management Services</h2>
            <p>
              Practical management solutions for residential
              and commercial property owners.
            </p>
          </div>

          <div className="management-services-grid">

            <article className="management-service-card">
              <div className="management-service-icon">01</div>
              <h3>Tenant &amp; Occupancy Management</h3>
              <p>
                Support with tenant communication, occupancy
                monitoring, tenancy coordination and tenant-related
                administration.
              </p>
            </article>

            <article className="management-service-card">
              <div className="management-service-icon">02</div>
              <h3>Rent &amp; Arrears Monitoring</h3>
              <p>
                Organised rent tracking, arrears follow-up and
                reporting to help owners monitor collections
                and outstanding balances.
              </p>
            </article>

            <article className="management-service-card">
              <div className="management-service-icon">03</div>
              <h3>Repairs &amp; Maintenance</h3>
              <p>
                Coordination of maintenance requests, repair
                follow-ups and property upkeep to help preserve
                asset condition.
              </p>
            </article>

            <article className="management-service-card">
              <div className="management-service-icon">04</div>
              <h3>Property Inspections</h3>
              <p>
                Planned inspections and condition monitoring
                to help identify issues and support timely
                maintenance decisions.
              </p>
            </article>

            <article className="management-service-card">
              <div className="management-service-icon">05</div>
              <h3>Financial Administration</h3>
              <p>
                Organised rental records, expense tracking and
                management summaries that help owners understand
                property performance.
              </p>
            </article>

            <article className="management-service-card">
              <div className="management-service-icon">06</div>
              <h3>Owner Reporting &amp; Communication</h3>
              <p>
                Clear updates on occupancy, rental performance,
                maintenance matters and issues requiring the
                owner&apos;s attention.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* ============ OUR PROCESS ============ */}
      <section className="management-process section-padding">
        <div className="management-container">

          <div className="management-section-heading">
            <span className="management-section-label">HOW WE WORK</span>
            <h2>A Clearer Way to Manage Property</h2>
            <p>
              A structured process helps keep property owners
              informed and management activities coordinated.
            </p>
          </div>

          <div className="management-process-grid">

            <article className="management-process-step">
              <span>01</span>
              <h3>Assess</h3>
              <p>
                Understand the property, its current condition,
                occupancy and management requirements.
              </p>
            </article>

            <article className="management-process-step">
              <span>02</span>
              <h3>Plan</h3>
              <p>
                Agree on management priorities, communication
                arrangements and reporting expectations.
              </p>
            </article>

            <article className="management-process-step">
              <span>03</span>
              <h3>Manage</h3>
              <p>
                Coordinate tenant matters, rental monitoring,
                inspections and maintenance activities.
              </p>
            </article>

            <article className="management-process-step">
              <span>04</span>
              <h3>Report</h3>
              <p>
                Review property performance, communicate issues
                and identify areas requiring attention.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* ============ VALUE PROPOSITION ============ */}
      <section className="management-value section-padding">
        <div className="management-container management-value-grid">

          <div className="management-value-content">
            <span className="management-section-label">
              VALUE FOR PROPERTY OWNERS
            </span>

            <h2>
              Better Oversight.
              <span>More Informed Decisions.</span>
            </h2>

            <p>
              Effective property management depends on consistent
              follow-up, organised information and clear communication.
              Our approach focuses on helping property owners identify
              challenges and make informed management decisions.
            </p>

            <ul className="management-benefits">
              <li>Improved visibility of rent arrears and collections</li>
              <li>Better coordination of maintenance matters</li>
              <li>More organised occupancy and tenant records</li>
              <li>Clearer communication and management reporting</li>
              <li>Greater attention to property condition and upkeep</li>
            </ul>
          </div>

          <div className="management-value-panel">
            <span className="management-value-mark">GL</span>
            <h3>Managing Property With Purpose</h3>
            <p>
              We believe that organised management and consistent
              monitoring are important to protecting property value
              and supporting long-term investment objectives.
            </p>
            <Link href="/contact" className="management-btn management-btn-gold">
              Let&apos;s Discuss Your Needs
            </Link>
          </div>

        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="management-cta">
        <div className="management-container management-cta-inner">

          <div>
            <span className="management-section-label">LET&apos;S WORK TOGETHER</span>
            <h2>Looking for a Property Management Partner?</h2>
            <p>
              Tell us about your property and management needs.
              Let&apos;s discuss how Great Lansba Realtors can support you.
            </p>
          </div>

          <Link href="/contact" className="management-btn management-btn-gold">
            Contact Great Lansba
          </Link>

        </div>
      </section>

    </main>
  );
}